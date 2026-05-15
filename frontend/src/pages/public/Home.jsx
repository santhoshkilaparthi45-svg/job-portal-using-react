import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Briefcase, Building2, Users, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)]">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white pt-20 pb-32 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')] opacity-10 bg-cover bg-center"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center max-w-3xl mx-auto space-y-8">
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                            Find your next <span className="text-blue-400">dream job</span> today.
                        </h1>
                        <p className="text-xl text-blue-100 md:px-10">
                            Connect with top employers and discover opportunities that match your skills, experience, and passions.
                        </p>
                        
                        {/* Search Bar */}
                        <div className="bg-white p-2 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-4xl mx-auto mt-10">
                            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-lg border border-transparent focus-within:border-blue-300 focus-within:bg-white transition-all">
                                <Search className="text-gray-400 shrink-0" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="Job title, keywords, or company" 
                                    className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-gray-900 placeholder-gray-500 outline-none"
                                />
                            </div>
                            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-lg border border-transparent focus-within:border-blue-300 focus-within:bg-white transition-all hidden md:flex">
                                <Building2 className="text-gray-400 shrink-0" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="City, state, or remote" 
                                    className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-gray-900 placeholder-gray-500 outline-none"
                                />
                            </div>
                            <Link to="/jobs" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                                Search Jobs
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats/Features */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-6">
                                <Briefcase size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">10,000+</h3>
                            <p className="text-gray-600">Active job listings updated daily across all industries.</p>
                        </div>
                        <div className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                                <Building2 size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">500+</h3>
                            <p className="text-gray-600">Top companies hiring right now for various roles.</p>
                        </div>
                        <div className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
                                <Users size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">2M+</h3>
                            <p className="text-gray-600">Candidates hired through our platform successfully.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gray-50 py-20 border-t border-gray-200">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to take the next step?</h2>
                    <p className="text-lg text-gray-600 mb-10">
                        Create an account to save jobs, track applications, and get discovered by top recruiters.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register?role=seeker" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center gap-2">
                            I'm looking for a job <ArrowRight size={20} />
                        </Link>
                        <Link to="/register?role=recruiter" className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-sm flex items-center justify-center gap-2">
                            I'm looking to hire
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
