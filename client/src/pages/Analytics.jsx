import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    BarChart3,
    ChevronLeft,
    Users,
    Calendar,
    FileText,
    PieChart,
    TrendingUp,
    Activity,
    Target,
    Zap
} from 'lucide-react';
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart as RePie, Pie
} from 'recharts';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';

const Analytics = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const { user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const response = await axios.get('http://localhost:5000/api/analytics', config);
                setStats(response.data);
                setLoading(false);
            } catch (error) {
                toast.error('Analytics synchronization failed');
                setLoading(false);
            }
        };
        fetchStats();
    }, [user.token]);

    if (loading) return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-20">
            <div className="w-20 h-20 border-4 border-forest border-t-transparent rounded-full animate-spin mb-8"></div>
            <p className="font-black text-slate-500 uppercase tracking-[0.5em] animate-pulse">Processing Practice Data...</p>
        </div>
    );

    const prakritiColors = {
        'Vata': '#60a5fa',
        'Pitta': '#f87171',
        'Kapha': '#4ade80',
        'Vata-Pitta': '#c084fc',
        'Pitta-Kapha': '#fb923c',
        'Vata-Kapha': '#2dd4bf',
        'Tridoshic': '#F4A261'
    };

    const pieData = Object.entries(stats?.prakritiDistribution || {}).map(([name, value]) => ({
        name, value
    }));

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 pb-32">
            <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
                <header className="flex items-center space-x-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-4xl font-black tracking-tight mb-2 flex items-center gap-4">
                            Practice Analytics Hub
                        </h1>
                        <p className="text-slate-500 font-medium font-mono uppercase text-xs tracking-[0.3em]">Quantitative Practice Insights</p>
                    </div>
                </header>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card p-10 rounded-[3rem] flex items-center gap-8 group">
                        <div className="bg-forest/10 p-5 rounded-3xl border border-forest/20 group-hover:bg-forest transition-all">
                            <Users className="w-10 h-10 text-forest group-hover:text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Total Subject Cases</p>
                            <p className="text-4xl font-black">{stats?.counts.patients}</p>
                        </div>
                    </div>
                    <div className="glass-card p-10 rounded-[3rem] flex items-center gap-8 group">
                        <div className="bg-saffron/10 p-5 rounded-3xl border border-saffron/20 group-hover:bg-saffron transition-all">
                            <Calendar className="w-10 h-10 text-saffron group-hover:text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Lifetime Sessions</p>
                            <p className="text-4xl font-black">{stats?.counts.appointments}</p>
                        </div>
                    </div>
                    <div className="glass-card p-10 rounded-[3rem] flex items-center gap-8 group">
                        <div className="bg-blue-500/10 p-5 rounded-3xl border border-blue-500/20 group-hover:bg-blue-500 transition-all">
                            <FileText className="w-10 h-10 text-blue-500 group-hover:text-white" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Active Diet Protocols</p>
                            <p className="text-4xl font-black">{stats?.counts.plans}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Distribution Map */}
                    <div className="glass-card p-10 rounded-[3rem]">
                        <div className="flex items-center justify-between mb-12">
                            <h3 className="text-2xl font-black flex items-center gap-4">
                                <PieChart className="w-6 h-6 text-forest" />
                                Prakriti Distribution
                            </h3>
                            <Target className="w-6 h-6 text-slate-800" />
                        </div>

                        <div className="h-[400px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePie>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={140}
                                        paddingAngle={8}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={prakritiColors[entry.name] || '#334155'} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                                    />
                                </RePie>
                            </ResponsiveContainer>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Primary Mix</p>
                                <p className="text-3xl font-black text-white">{stats?.counts.patients}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            {pieData.map(d => (
                                <div key={d.name} className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: prakritiColors[d.name] }}></div>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight">{d.name}</span>
                                    <span className="text-lg font-black">{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Session Dynamics */}
                    <div className="glass-card p-10 rounded-[3rem] space-y-12">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-black flex items-center gap-4">
                                <TrendingUp className="w-6 h-6 text-saffron" />
                                Session Lifecycle
                            </h3>
                            <Zap className="w-6 h-6 text-slate-800" />
                        </div>

                        <div className="space-y-8">
                            {[
                                { label: 'Scheduled', value: stats?.appointments.scheduled, color: 'bg-saffron', text: 'text-saffron' },
                                { label: 'Completed', value: stats?.appointments.completed, color: 'bg-forest', text: 'text-forest' },
                                { label: 'Cancelled', value: stats?.appointments.cancelled, color: 'bg-red-500', text: 'text-red-500' }
                            ].map(item => {
                                const percentage = stats.counts.appointments > 0 ? (item.value / stats.counts.appointments * 100) : 0;
                                return (
                                    <div key={item.label} className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1">
                                                <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{item.label}</p>
                                                <p className={`text-3xl font-black ${item.text}`}>{item.value}</p>
                                            </div>
                                            <span className="text-xs font-mono font-bold text-slate-700">{percentage.toFixed(1)}%</span>
                                        </div>
                                        <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${item.color} transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pt-8 border-t border-slate-800 flex justify-between items-center">
                            <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency Rating</p>
                                <p className="text-xl font-black text-forest">98.2% Optimal</p>
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-forest/20 flex items-center justify-center text-forest animate-pulse border border-forest/30">
                                <Activity className="w-6 h-6" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
