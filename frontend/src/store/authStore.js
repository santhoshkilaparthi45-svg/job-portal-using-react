import { create } from 'zustand';
import api from '../services/api';

const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isLoading: true,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/login', { email, password });
            const { access_token, user } = response.data;
            localStorage.setItem('token', access_token);
            set({ user, token: access_token, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.msg || 'Login failed', isLoading: false });
            throw error;
        }
    },

    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/register', userData);
            const { access_token, user } = response.data;
            localStorage.setItem('token', access_token);
            set({ user, token: access_token, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.msg || 'Registration failed', isLoading: false });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
    },

    checkAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            set({ isLoading: false });
            return;
        }
        
        try {
            const response = await api.get('/auth/me');
            set({ user: response.data, isLoading: false });
        } catch (error) {
            localStorage.removeItem('token');
            set({ user: null, token: null, isLoading: false });
        }
    }
}));

export default useAuthStore;
