from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app.models import db, User, SeekerProfile, CompanyProfile
from datetime import timedelta

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'seeker') # default to seeker

    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "Email already registered"}), 400

    user = User(name=name, email=email, role=role)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    # Create empty profile based on role
    if role == 'seeker':
        profile = SeekerProfile(user_id=user.id)
        db.session.add(profile)
    elif role == 'recruiter':
        company_name = data.get('company_name', f"{name}'s Company")
        profile = CompanyProfile(user_id=user.id, company_name=company_name)
        db.session.add(profile)
    
    db.session.commit()

    # Generate token
    access_token = create_access_token(identity=user.id, expires_delta=timedelta(days=1))
    return jsonify({
        "msg": "User created successfully",
        "access_token": access_token,
        "user": user.to_dict()
    }), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"msg": "Bad email or password"}), 401

    access_token = create_access_token(identity=user.id, expires_delta=timedelta(days=1))
    return jsonify({
        "access_token": access_token,
        "user": user.to_dict()
    }), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404
        
    user_data = user.to_dict()
    if user.role == 'seeker' and user.seeker_profile:
        user_data['profile'] = user.seeker_profile.to_dict()
    elif user.role == 'recruiter' and user.company_profile:
        user_data['profile'] = user.company_profile.to_dict()
        
    return jsonify(user_data), 200
