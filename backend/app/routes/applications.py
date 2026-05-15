from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Application, Job, User

applications_bp = Blueprint('applications', __name__)

@applications_bp.route('/job/<int:job_id>', methods=['POST'])
@jwt_required()
def apply_to_job(job_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    if user.role != 'seeker':
        return jsonify({"msg": "Only seekers can apply for jobs"}), 403
        
    job = Job.query.get_or_404(job_id)
    if not job.is_active:
        return jsonify({"msg": "This job is no longer active"}), 400
        
    existing_app = Application.query.filter_by(job_id=job_id, seeker_id=current_user_id).first()
    if existing_app:
        return jsonify({"msg": "You have already applied for this job"}), 400
        
    data = request.get_json() or {}
    cover_letter = data.get('cover_letter', '')
    
    application = Application(job_id=job_id, seeker_id=current_user_id, cover_letter=cover_letter)
    db.session.add(application)
    db.session.commit()
    
    return jsonify(application.to_dict()), 201

@applications_bp.route('/me', methods=['GET'])
@jwt_required()
def get_my_applications():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    if user.role != 'seeker':
        return jsonify({"msg": "Unauthorized"}), 403
        
    applications = Application.query.filter_by(seeker_id=current_user_id).order_by(Application.applied_at.desc()).all()
    return jsonify([app.to_dict() for app in applications]), 200

@applications_bp.route('/job/<int:job_id>', methods=['GET'])
@jwt_required()
def get_job_applications(job_id):
    current_user_id = get_jwt_identity()
    job = Job.query.get_or_404(job_id)
    
    if job.recruiter_id != current_user_id:
        return jsonify({"msg": "Unauthorized"}), 403
        
    applications = Application.query.filter_by(job_id=job_id).all()
    return jsonify([app.to_dict() for app in applications]), 200

@applications_bp.route('/<int:app_id>/status', methods=['PUT'])
@jwt_required()
def update_application_status(app_id):
    current_user_id = get_jwt_identity()
    application = Application.query.get_or_404(app_id)
    job = Job.query.get(application.job_id)
    
    if job.recruiter_id != current_user_id:
        return jsonify({"msg": "Unauthorized"}), 403
        
    data = request.get_json()
    new_status = data.get('status')
    if new_status not in ['pending', 'shortlisted', 'rejected']:
        return jsonify({"msg": "Invalid status"}), 400
        
    application.status = new_status
    db.session.commit()
    
    return jsonify(application.to_dict()), 200
