from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, User, SeekerProfile, CompanyProfile

users_bp = Blueprint('users', __name__)

@users_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    data = request.get_json()
    
    # Update basic user info
    if 'name' in data:
        user.name = data['name']
        
    if user.role == 'seeker':
        profile = user.seeker_profile
        if not profile:
            profile = SeekerProfile(user_id=user.id)
            db.session.add(profile)
            
        profile.phone = data.get('phone', profile.phone)
        profile.location = data.get('location', profile.location)
        profile.skills = data.get('skills', profile.skills)
        profile.education = data.get('education', profile.education)
        profile.experience = data.get('experience', profile.experience)
        
    elif user.role == 'recruiter':
        profile = user.company_profile
        if not profile:
            profile = CompanyProfile(user_id=user.id, company_name=user.name)
            db.session.add(profile)
            
        profile.company_name = data.get('company_name', profile.company_name)
        profile.description = data.get('description', profile.description)
        profile.website = data.get('website', profile.website)
        profile.location = data.get('location', profile.location)
        
    db.session.commit()
    
    user_data = user.to_dict()
    user_data['profile'] = profile.to_dict()
    
    return jsonify(user_data), 200

@users_bp.route('/<int:user_id>', methods=['GET'])
def get_user_profile(user_id):
    user = User.query.get_or_404(user_id)
    user_data = user.to_dict()
    
    if user.role == 'seeker' and user.seeker_profile:
        # Hide some details if necessary, but returning all for simplicity
        user_data['profile'] = user.seeker_profile.to_dict()
    elif user.role == 'recruiter' and user.company_profile:
        user_data['profile'] = user.company_profile.to_dict()
        
    return jsonify(user_data), 200
