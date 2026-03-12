import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users,
    FileText,
    Calendar,
    BarChart3,
    LogOut,
    Plus,
    Clock,
    User,
    ChevronRight,
    Search,
    PlusCircle
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import NotificationsDropdown from '../components/NotificationsDropdown';
import axios from 'axios';

const Dashboard = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ patients: 0, appointments: 0, plans: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get('http://localhost:5000/api/analytics', config);
                setStats(res.data.counts);
            } catch (error) {
                console.error('Failed to fetch stats');
            }
        };
        fetchStats();
    }, [user.token]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const modules = [
        { name: 'Patient Records', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10', count: stats.patients, route: '/patients' },
        { name: 'Diet Builder', icon: FileText, color: 'text-forest', bg: 'bg-forest/10', count: stats.plans, route: '/diet-builder' },
        { name: 'Appointments', icon: Calendar, color: 'text-saffron', bg: 'bg-saffron/10', count: stats.appointments, route: '/appointments' },
        { name: 'Analytics', icon: BarChart3, color: 'text-purple-400', bg: 'bg-purple-400/10', count: 'Insights', route: '/analytics' },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white selection:bg-forest/30">
            {/* Navigation */}
            <nav className="p-8 flex items-center justify-between max-w-7xl mx-auto">
                <div className="flex items-center gap-4">
                    <div className="bg-forest/20 p-2 rounded-2xl border border-forest/30">
                        <PlusCircle className="w-8 h-8 text-forest" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white">AyurFlow</h2>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">PRACTITIONER HUB</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <NotificationsDropdown />

                    <div className="h-10 w-[1px] bg-slate-900 mx-2"></div>

                    <div className="flex items-center gap-4 pl-2">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-black text-white">{user?.name}</p>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{user?.role || 'Ayurvedic Specialist'}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl transition-all shadow-lg"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-8 space-y-12">
                {/* Welcome Hero */}
                <header className="animate-fade-in">
                    <h1 className="text-5xl font-black mb-4 tracking-tight">
                        Namaste, <span className="text-forest">Dr. {user?.name.split(' ')[0]}</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
                        Welcome back to your practice dashboard. Monitor patient wellness trends and plan personalized care protocols.
                    </p>
                </header>

                {/* Module Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {modules.map((m, i) => (
                        <div
                            key={m.name}
                            onClick={() => navigate(m.route)}
                            className="glass-card p-10 rounded-[2.5rem] cursor-pointer group animate-fade-in"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <div className={`${m.bg} ${m.color} w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 border border-white/5 shadow-lg group-hover:scale-110 transition-transform`}>
                                <m.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black mb-1 text-white">{m.name}</h3>
                            <div className="flex items-center justify-between mt-6">
                                <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                                    {m.count} {typeof m.count === 'number' ? 'Entities' : ''}
                                </span>
                                <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-forest transition-colors translate-x-0 group-hover:translate-x-2" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions & Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-black">Quick Actions</h3>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Efficiency Tools</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <button
                                onClick={() => navigate('/patients')}
                                className="p-6 bg-slate-900 border border-slate-800 rounded-3xl hover:border-forest/50 transition-all flex items-center gap-6 group"
                            >
                                <div className="p-4 bg-forest/10 rounded-2xl group-hover:bg-forest transition-colors">
                                    <Plus className="w-6 h-6 text-forest group-hover:text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="font-black text-lg">New Patient Case</p>
                                    <p className="text-sm text-slate-500 font-medium">Initialize prakriti profile</p>
                                </div>
                            </button>
                            <button
                                onClick={() => navigate('/appointments')}
                                className="p-6 bg-slate-900 border border-slate-800 rounded-3xl hover:border-saffron/50 transition-all flex items-center gap-6 group"
                            >
                                <div className="p-4 bg-saffron/10 rounded-2xl group-hover:bg-saffron transition-colors">
                                    <Clock className="w-6 h-6 text-saffron group-hover:text-white" />
                                </div>
                                <div className="text-left">
                                    <p className="font-black text-lg">Schedule Session</p>
                                    <p className="text-sm text-slate-500 font-medium">Book follow-up review</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-8">Daily Mantra</h3>
                            <blockquote className="text-xl font-medium text-slate-300 italic leading-relaxed mb-6">
                                "Health is not just the absence of disease, but a dynamic integration between our environment, body, mind, and spirit."
                            </blockquote>
                            <p className="text-sm font-bold text-forest uppercase tracking-widest">— Charaka Samhita</p>
                        </div>
                        {/* Motif */}
                        <PlusCircle className="absolute -bottom-10 -right-10 w-40 h-40 text-forest/5" />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
