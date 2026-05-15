import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Briefcase, DollarSign, Clock, BookmarkPlus } from 'lucide-react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

const JobListing = () => {
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchParams, setSearchParams] = useState({
        search: '',
        location: '',
        category: ''
    });
    
    const { user } = useAuthStore();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        setIsLoading(true);
        try {
            const query = new URLSearchParams(searchParams).toString();
            const response = await api.get(`/jobs?${query}`);
            setJobs(response.data);
        } catch (error) {
            console.error("Failed to fetch jobs", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const handleSaveJob = async (jobId) => {
        if (!user) {
            alert('Please login to save jobs');
            return;
        }
        try {
            await api.post(`/jobs/${jobId}/save`);
            alert('Job saved successfully!');
        } catch (error) {
            console.error(error);
        }
    };

    const handleApply = async (jobId) => {
        if (!user) {
            alert('Please login to apply');
            return;
        }
        try {
            await api.post(`/applications/job/${jobId}`, { cover_letter: 'Standard application' });
            alert('Applied successfully!');
        } catch (error) {
            alert(error.response?.data?.msg || 'Failed to apply');
        }
    };

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-64px)] py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Search and Filter Section */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 mb-8">
                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-xl border border-transparent focus-within:border-blue-300 transition-all">
                            <Search className="text-gray-400 shrink-0" size={20} />
                            <input 
                                type="text" 
                                placeholder="Job title or keyword" 
                                className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 outline-none"
                                value={searchParams.search}
                                onChange={(e) => setSearchParams({...searchParams, search: e.target.value})}
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-xl border border-transparent focus-within:border-blue-300 transition-all">
                            <MapPin className="text-gray-400 shrink-0" size={20} />
                            <input 
                                type="text" 
                                placeholder="Location" 
                                className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 outline-none"
                                value={searchParams.location}
                                onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-xl border border-transparent focus-within:border-blue-300 transition-all">
                            <Briefcase className="text-gray-400 shrink-0" size={20} />
                            <select 
                                className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 outline-none text-gray-700"
                                value={searchParams.category}
                                onChange={(e) => setSearchParams({...searchParams, category: e.target.value})}
                            >
                                <option value="">All Categories</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Design">Design</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                            </select>
                        </div>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                            Search
                        </button>
                    </form>
                </div>

                {/* Job Listings Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Sidebar Filters (Optional/Dummy for UI) */}
                    <div className="hidden lg:block col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 sticky top-24">
                            <div className="flex items-center gap-2 mb-6">
                                <Filter size={20} className="text-blue-600" />
                                <h3 className="font-bold text-lg text-gray-900">Filters</h3>
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-3">Job Type</h4>
                                    <div className="space-y-2">
                                        {['Full Time', 'Part Time', 'Contract', 'Internship'].map((type) => (
                                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                                                <span className="text-gray-600">{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-3">Experience Level</h4>
                                    <div className="space-y-2">
                                        {['Entry Level', 'Mid Level', 'Senior Level', 'Executive'].map((level) => (
                                            <label key={level} className="flex items-center gap-2 cursor-pointer">
                                                <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                                                <span className="text-gray-600">{level}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Jobs List */}
                    <div className="col-span-1 lg:col-span-2 space-y-4">
                        <div className="mb-4">
                            <h2 className="text-2xl font-bold text-gray-900">Recommended Jobs</h2>
                            <p className="text-gray-500">Showing {jobs.length} results</p>
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center py-20">
                                <div className="spinner"></div>
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="bg-white p-10 rounded-2xl text-center border border-gray-200">
                                <Briefcase className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
                                <p className="text-gray-500">Try adjusting your search criteria.</p>
                            </div>
                        ) : (
                            jobs.map((job) => (
                                <div key={job.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex flex-col sm:flex-row gap-6">
                                    <div className="h-16 w-16 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                                        <span className="text-blue-600 font-bold text-xl">{job.company_name.charAt(0)}</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                                <p className="text-blue-600 font-medium">{job.company_name}</p>
                                            </div>
                                            <button 
                                                onClick={() => handleSaveJob(job.id)}
                                                className="text-gray-400 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50 transition-colors"
                                            >
                                                <BookmarkPlus size={20} />
                                            </button>
                                        </div>
                                        
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                                            <div className="flex items-center gap-1">
                                                <MapPin size={16} /> {job.location}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <DollarSign size={16} /> {job.salary_range}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Briefcase size={16} /> {job.experience_level}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock size={16} /> {new Date(job.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                        
                                        <p className="text-gray-600 line-clamp-2 mb-4">{job.description}</p>
                                        
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {job.skills_required?.split(',').map((skill, i) => (
                                                <span key={i} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                                                    {skill.trim()}
                                                </span>
                                            ))}
                                        </div>

                                        <button 
                                            onClick={() => handleApply(job.id)}
                                            className="bg-blue-50 text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                                        >
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default JobListing;
