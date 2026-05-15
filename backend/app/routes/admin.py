from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, User, Job, Application

admin_bp = Blueprint('admin', __name__)

def is_admin():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    return user and user.role == 'admin'

@admin_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def dashboard_stats():
    if not is_admin():
        return jsonify({"msg": "Admin access required"}), 403
        
    stats = {
        "total_users": User.query.count(),
        "total_seekers": User.query.filter_by(role='seeker').count(),
        "total_recruiters": User.query.filter_by(role='recruiter').count(),
        "total_jobs": Job.query.count(),
        "active_jobs": Job.query.filter_by(is_active=True).count(),
        "total_applications": Application.query.count()
    }
    return jsonify(stats), 200

@admin_bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    if not is_admin():
        return jsonify({"msg": "Admin access required"}), 403
        
    users = User.query.all()
    return jsonify([user.to_dict() for user in users]), 200

@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    if not is_admin():
        return jsonify({"msg": "Admin access required"}), 403
        
    user = User.query.get_or_404(user_id)
    if user.role == 'admin':
        return jsonify({"msg": "Cannot delete admin user"}), 400
        
    db.session.delete(user)
    db.session.commit()
    return jsonify({"msg": "User deleted"}), 200
