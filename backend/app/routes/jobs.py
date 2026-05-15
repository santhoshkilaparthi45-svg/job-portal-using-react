from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Job, User, SavedJob
from datetime import datetime

jobs_bp = Blueprint('jobs', __name__)

@jobs_bp.route('', methods=['GET'])
def get_jobs():
    search = request.args.get('search', '')
    category = request.args.get('category', '')
    location = request.args.get('location', '')
    
    query = Job.query.filter_by(is_active=True)
    
    if search:
        query = query.filter(Job.title.ilike(f'%{search}%') | Job.description.ilike(f'%{search}%'))
    if category:
        query = query.filter(Job.category.ilike(f'%{category}%'))
    if location:
        query = query.filter(Job.location.ilike(f'%{location}%'))
        
    jobs = query.order_by(Job.created_at.desc()).all()
    return jsonify([job.to_dict() for job in jobs]), 200

@jobs_bp.route('/<int:job_id>', methods=['GET'])
def get_job(job_id):
    job = Job.query.get_or_404(job_id)
    return jsonify(job.to_dict()), 200

@jobs_bp.route('', methods=['POST'])
@jwt_required()
def create_job():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    if user.role != 'recruiter':
        return jsonify({"msg": "Only recruiters can post jobs"}), 403
        
    data = request.get_json()
    new_job = Job(
        recruiter_id=current_user_id,
        title=data.get('title'),
        description=data.get('description'),
        category=data.get('category'),
        location=data.get('location'),
        salary_range=data.get('salary_range'),
        experience_level=data.get('experience_level'),
        skills_required=data.get('skills_required')
    )
    
    db.session.add(new_job)
    db.session.commit()
    
    return jsonify(new_job.to_dict()), 201

@jobs_bp.route('/<int:job_id>', methods=['PUT'])
@jwt_required()
def update_job(job_id):
    current_user_id = get_jwt_identity()
    job = Job.query.get_or_404(job_id)
    
    if job.recruiter_id != current_user_id:
        return jsonify({"msg": "Unauthorized"}), 403
        
    data = request.get_json()
    job.title = data.get('title', job.title)
    job.description = data.get('description', job.description)
    job.category = data.get('category', job.category)
    job.location = data.get('location', job.location)
    job.salary_range = data.get('salary_range', job.salary_range)
    job.experience_level = data.get('experience_level', job.experience_level)
    job.skills_required = data.get('skills_required', job.skills_required)
    job.is_active = data.get('is_active', job.is_active)
    
    db.session.commit()
    return jsonify(job.to_dict()), 200

@jobs_bp.route('/<int:job_id>', methods=['DELETE'])
@jwt_required()
def delete_job(job_id):
    current_user_id = get_jwt_identity()
    job = Job.query.get_or_404(job_id)
    
    if job.recruiter_id != current_user_id:
        # Check if admin
        user = User.query.get(current_user_id)
        if user.role != 'admin':
            return jsonify({"msg": "Unauthorized"}), 403
            
    db.session.delete(job)
    db.session.commit()
    return jsonify({"msg": "Job deleted"}), 200

# Saved Jobs routes
@jobs_bp.route('/saved', methods=['GET'])
@jwt_required()
def get_saved_jobs():
    current_user_id = get_jwt_identity()
    saved = SavedJob.query.filter_by(seeker_id=current_user_id).all()
    return jsonify([s.to_dict() for s in saved]), 200

@jobs_bp.route('/<int:job_id>/save', methods=['POST'])
@jwt_required()
def save_job(job_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if user.role != 'seeker':
        return jsonify({"msg": "Only seekers can save jobs"}), 403
        
    existing = SavedJob.query.filter_by(seeker_id=current_user_id, job_id=job_id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({"msg": "Job unsaved"}), 200
        
    saved_job = SavedJob(seeker_id=current_user_id, job_id=job_id)
    db.session.add(saved_job)
    db.session.commit()
    return jsonify({"msg": "Job saved"}), 201
