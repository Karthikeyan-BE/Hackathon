import { create } from 'zustand';
import axios from 'axios';

const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    loading: false,
    error: null,

    register: async (userData) => {
        set({ loading: true, error: null });
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', userData);
            const user = response.data;
            localStorage.setItem('user', JSON.stringify(user));
            set({ user, loading: false });
            return true;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Registration failed', loading: false });
            return false;
        }
    },

    login: async (credentials) => {
        set({ loading: true, error: null });
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', credentials);
            const user = response.data;
            localStorage.setItem('user', JSON.stringify(user));
            set({ user, loading: false });
            return true;
        } catch (error) {
            set({ error: error.response?.data?.message || 'Login failed', loading: false });
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem('user');
        set({ user: null });
    }
}));

export default useAuthStore;
