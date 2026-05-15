import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';

// Layouts & Pages (To be created)
import Navbar from './components/layout/Navbar';
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import Dashboard from './pages/Dashboard';
import JobListing from './pages/seeker/JobListing';
import PostJob from './pages/recruiter/PostJob';

const PrivateRoute = ({ children, roles }) => {
    const { user, isLoading } = useAuthStore();
    
    if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
    
    if (!user) return <Navigate to="/login" />;
    
    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/" />; // Or unauthorized page
    }
    
    return children;
};

function App() {
    const { checkAuth } = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    return (
        <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/jobs" element={<JobListing />} />
                        
                        <Route path="/dashboard" element={
                            <PrivateRoute>
                                <Dashboard />
                            </PrivateRoute>
                        } />

                        <Route path="/post-job" element={
                            <PrivateRoute roles={['recruiter']}>
                                <PostJob />
                            </PrivateRoute>
                        } />
                        
                        <Route path="*" element={<div className="p-10 text-center text-2xl">Coming Soon!</div>} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
