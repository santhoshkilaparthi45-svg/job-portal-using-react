# Modern Job Portal Web Application

A full-stack, production-ready Job Portal designed to connect candidates with top employers. Built with a modern tech stack focusing on clean architecture, beautiful UI, and scalability. Perfect for a portfolio or internship project.

![Job Portal Banner](https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

## 🚀 Features

### For Candidates (Job Seekers)
- **User Authentication**: Secure JWT-based signup and login.
- **Job Discovery**: Browse, search, and filter thousands of job listings by category, location, and keywords.
- **Application Tracking**: Apply to jobs and track the status of applications (Pending, Shortlisted, Rejected).
- **Bookmarks**: Save jobs to review or apply later.
- **Candidate Dashboard**: A dedicated space to manage profile details and view metrics.

### For Employers (Recruiters)
- **Employer Accounts**: Register as a company/recruiter.
- **Job Management**: Create, edit, and delete job postings with detailed descriptions, salary ranges, and required skills.
- **Applicant Tracking**: View candidates who applied to your postings and manage their statuses.
- **Recruiter Dashboard**: Analytics on active job posts and total applications received.

### Technical Highlights
- **Responsive UI**: Built with Tailwind CSS, ensuring a flawless experience on desktop, tablet, and mobile.
- **RESTful API**: Clean, well-documented backend architecture using Flask and Flask-RESTful.
- **Database ORM**: Uses SQLAlchemy for secure, injection-free database interactions.
- **State Management**: Utilizes Zustand in React for lightweight, globally accessible state (e.g., Auth state).

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS v4
- React Router v6
- Zustand (State Management)
- Axios & Lucide React (Icons)

**Backend:**
- Python 3
- Flask & Flask-RESTful
- Flask-SQLAlchemy & SQLite (Easily swappable to MySQL/PostgreSQL)
- Flask-JWT-Extended & Flask-Bcrypt (Auth & Security)
- Flask-CORS

## ⚙️ Local Setup Instructions

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/santhoshkilaparthi45-svg/job-portal-using-react.git
cd job-portal-using-react
```

### 2. Backend Setup
Open a terminal and navigate to the backend directory:
```bash
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask API Server
python run.py
```
The backend will run on `http://localhost:5000`. The SQLite database (`app.db`) will be automatically created.

### 3. Frontend Setup
Open a **new** terminal window and navigate to the frontend directory:
```bash
cd frontend

# Install Node modules
npm install

# Start the Vite Development Server
npm run dev
```
The React frontend will be available at `http://localhost:5173`.

## 📁 Project Architecture

The project enforces a strict separation of concerns:
- `backend/app/routes/`: Contains modular API endpoints grouped by feature (Auth, Jobs, Users).
- `backend/app/models.py`: Database schemas defined using SQLAlchemy.
- `frontend/src/pages/`: Page-level React components.
- `frontend/src/components/`: Reusable UI components.
- `frontend/src/services/api.js`: Axios instance configured with JWT interceptors.
- `frontend/src/store/`: Zustand stores for global state management.

## 🤝 Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request if you'd like to improve the platform.

## 📝 License
This project is licensed under the MIT License.
