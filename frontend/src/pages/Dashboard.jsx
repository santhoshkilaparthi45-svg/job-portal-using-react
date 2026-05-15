import React, { useEffect, useState } from 'react';
import useAuthStore from '../store/authStore';
import api from '../services/api';
import { Briefcase, FileText, Bookmark, Users, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuthStore();
    const [applications, setApplications] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [myJobs, setMyJobs] = useState([]);

    useEffect(() => {
        if (user?.role === 'seeker') {
            fetchSeekerData();
        } else if (user?.role === 'recruiter') {
            fetchRecruiterData();
        }
    }, [user]);

    const fetchSeekerData = async () => {
        try {
            const [appsRes, savedRes] = await Promise.all([
                api.get('/applications/me'),
                api.get('/jobs/saved')
            ]);
            setApplications(appsRes.data);
            setSavedJobs(savedRes.data);
        } catch (error) {
            console.error("Error fetching seeker data", error);
        }
    };

    const fetchRecruiterData = async () => {
        try {
            // Get all jobs and filter by this recruiter (simplification for now)
            const res = await api.get('/jobs');
            const filtered = res.data.filter(j => j.recruiter_id === user.id);
            setMyJobs(filtered);
        } catch (error) {
            console.error("Error fetching recruiter data", error);
        }
    };

    if (!user) return null;

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
                    <p className="text-gray-600 mt-1">Here is what's happening with your account today.</p>
                </div>

                {user.role === 'seeker' ? (
                    // Seeker Dashboard
                    <div className="space-y-8">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="h-14 w-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                    <FileText size={28} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-gray-900">{applications.length}</h3>
                                    <p className="text-gray-500 font-medium">Applied Jobs</p>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="h-14 w-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                                    <Bookmark size={28} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-gray-900">{savedJobs.length}</h3>
                                    <p className="text-gray-500 font-medium">Saved Jobs</p>
                                </div>
                            </div>
                        </div>

                        {/* Recent Applications */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
                            </div>
                            <div className="p-0">
                                {applications.length === 0 ? (
                                    <div className="p-8 text-center text-gray-500">You haven't applied to any jobs yet.</div>
                                ) : (
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-gray-50 text-gray-500 text-sm">
                                                <th className="p-4 font-medium">Job Title</th>
                                                <th className="p-4 font-medium">Date Applied</th>
                                                <th className="p-4 font-medium">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applications.slice(0, 5).map(app => (
                                                <tr key={app.id} className="border-b border-gray-50 hover:bg-gray-50">
                                                    <td className="p-4 font-medium text-gray-900">{app.job_title}</td>
                                                    <td className="p-4 text-gray-500">{new Date(app.applied_at).toLocaleDateString()}</td>
                                                    <td className="p-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                                            ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                                            app.status === 'shortlisted' ? 'bg-emerald-100 text-emerald-800' : 
                                                            'bg-red-100 text-red-800'}`}
                                                        >
                                                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    // Recruiter Dashboard
                    <div className="space-y-8">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                        <Briefcase size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-bold text-gray-900">{myJobs.length}</h3>
                                        <p className="text-gray-500 font-medium">Active Jobs</p>
                                    </div>
                                </div>
                                <Link to="/post-job" className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors shadow-sm">
                                    <PlusCircle size={24} />
                                </Link>
                            </div>
                        </div>

                        {/* Posted Jobs */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-900">Your Job Postings</h2>
                            </div>
                            <div className="p-0">
                                {myJobs.length === 0 ? (
                                    <div className="p-8 text-center text-gray-500">You haven't posted any jobs yet.</div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-4 p-6">
                                        {myJobs.map(job => (
                                            <div key={job.id} className="border border-gray-200 p-4 rounded-xl flex justify-between items-center hover:border-blue-300 transition-colors">
                                                <div>
                                                    <h3 className="font-bold text-lg text-gray-900">{job.title}</h3>
                                                    <p className="text-gray-500 text-sm">{job.location} • {job.category}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button className="text-blue-600 font-medium px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors">
                                                        View Applicants
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
