import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, Sparkles } from 'lucide-react';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, loading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register({ name, email, password });
        if (success) {
            toast.success('Registration successful. Welcome aboard!');
            navigate('/dashboard');
        } else {
            toast.error('Registration failed. Email might be in use.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950 relative overflow-hidden">
            <div className="absolute top-0 -left-20 w-96 h-96 bg-forest/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-saffron/10 rounded-full blur-[100px] animate-pulse delay-700"></div>

            <div className="glass-card w-full max-w-md p-10 rounded-[2.5rem] relative z-10 animate-fade-in">
                <div className="text-center mb-10">
                    <div className="bg-forest/20 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-6 border border-forest/30">
                        <Sparkles className="w-10 h-10 text-forest" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight mb-2 text-white">AyurFlow</h1>
                    <p className="text-slate-400 font-medium">Create Practitioner Account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-500 ml-4">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-forest transition-colors" />
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input-field pl-12"
                                placeholder="Dr. Sarah Johnson"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-500 ml-4">Professional Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-forest transition-colors" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field pl-12"
                                placeholder="sarah@clinic.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-500 ml-4">Secure Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-forest transition-colors" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field pl-12"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span className="text-lg">Create Account</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-slate-800 text-center">
                    <p className="text-slate-400">
                        Already registered?{' '}
                        <Link to="/login" className="text-forest font-bold hover:text-forest-light transition-colors">
                            Portal Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
