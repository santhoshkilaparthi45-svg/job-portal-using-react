from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    role = db.Column(db.String(20), nullable=False, default='seeker') # 'seeker', 'recruiter', 'admin'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    seeker_profile = db.relationship('SeekerProfile', backref='user', uselist=False, cascade='all, delete-orphan')
    company_profile = db.relationship('CompanyProfile', backref='user', uselist=False, cascade='all, delete-orphan')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'role': self.role,
            'created_at': self.created_at.isoformat()
        }

class SeekerProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    phone = db.Column(db.String(20))
    location = db.Column(db.String(100))
    skills = db.Column(db.Text) # comma separated
    education = db.Column(db.Text)
    experience = db.Column(db.Text)
    resume_path = db.Column(db.String(255))
    
    def to_dict(self):
        return {
            'phone': self.phone,
            'location': self.location,
            'skills': self.skills,
            'education': self.education,
            'experience': self.experience,
            'resume_path': self.resume_path
        }

class CompanyProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    company_name = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text)
    website = db.Column(db.String(255))
    location = db.Column(db.String(100))
    
    def to_dict(self):
        return {
            'company_name': self.company_name,
            'description': self.description,
            'website': self.website,
            'location': self.location
        }

class Job(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    recruiter_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    title = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(100))
    location = db.Column(db.String(100))
    salary_range = db.Column(db.String(100))
    experience_level = db.Column(db.String(50))
    skills_required = db.Column(db.Text)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    recruiter = db.relationship('User', backref=db.backref('jobs', lazy=True))
    applications = db.relationship('Application', backref='job', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'recruiter_id': self.recruiter_id,
            'company_name': self.recruiter.company_profile.company_name if self.recruiter.company_profile else self.recruiter.name,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'location': self.location,
            'salary_range': self.salary_range,
            'experience_level': self.experience_level,
            'skills_required': self.skills_required,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat()
        }

class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    job_id = db.Column(db.Integer, db.ForeignKey('job.id'), nullable=False)
    seeker_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    status = db.Column(db.String(20), default='pending') # pending, shortlisted, rejected
    applied_at = db.Column(db.DateTime, default=datetime.utcnow)
    cover_letter = db.Column(db.Text)
    
    seeker = db.relationship('User', backref=db.backref('applications', lazy=True))
    
    def to_dict(self):
        return {
            'id': self.id,
            'job_id': self.job_id,
            'seeker_id': self.seeker_id,
            'seeker_name': self.seeker.name,
            'status': self.status,
            'applied_at': self.applied_at.isoformat(),
            'cover_letter': self.cover_letter,
            'job_title': self.job.title
        }

class SavedJob(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    seeker_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    job_id = db.Column(db.Integer, db.ForeignKey('job.id'), nullable=False)
    saved_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    job = db.relationship('Job')
    
    def to_dict(self):
        return {
            'id': self.id,
            'seeker_id': self.seeker_id,
            'job_id': self.job_id,
            'saved_at': self.saved_at.isoformat(),
            'job': self.job.to_dict()
        }
