import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    ChevronLeft, User, Activity, Calendar, FileText, Plus, Save, TrendingUp, Sparkles, Thermometer, Info
} from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';

const PatientProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const [patient, setPatient] = useState(null);
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLogging, setIsLogging] = useState(false);
    const [newLog, setNewLog] = useState({
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        fiber: '',
        ayurvedicScore: 80,
        notes: ''
    });

    const fetchData = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const [pRes, lRes] = await Promise.all([
                axios.get(`http://localhost:5000/api/patients`, config),
                axios.get(`http://localhost:5000/api/nutrients/${id}`, config)
            ]);

            const foundPatient = pRes.data.find(p => p._id === id);
            setPatient(foundPatient);
            setLogs(lRes.data.map(l => ({
                ...l,
                formattedDate: new Date(l.date).toLocaleDateString([], { month: 'short', day: 'numeric' })
            })));
            setLoading(false);
        } catch (error) {
            toast.error('System synchronization failure');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    const handleLogSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/nutrients', {
                ...newLog,
                patient: id
            }, config);
            toast.success('Biometric log accepted');
            setIsLogging(false);
            setNewLog({
                calories: '', protein: '', carbs: '', fat: '', fiber: '', ayurvedicScore: 80, notes: ''
            });
            fetchData();
        } catch (error) {
            toast.error('Log encryption protocol failed');
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-forest border-t-transparent rounded-full animate-spin mb-6"></div>
            <p className="font-black text-slate-500 uppercase tracking-widest">Accessing Case Vault...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 pb-32">
            <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => navigate('/patients')}
                            className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-4xl font-black tracking-tight mb-2 flex items-center gap-4">
                                Case Study: {patient?.name}
                            </h1>
                            <p className="text-slate-500 font-medium font-mono uppercase text-xs tracking-[0.3em]">Individual Clinical Insight Map</p>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Subject Bio Section */}
                    <div className="lg:col-span-1 space-y-8">
                        <section className="glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden">
                            <div className="relative z-10 space-y-6">
                                <div className="w-24 h-24 rounded-[2rem] bg-forest/20 flex items-center justify-center text-forest text-4xl font-black border border-forest/30 shadow-lg shadow-forest/10 mb-8">
                                    {patient?.name.charAt(0)}
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-3xl font-black tracking-tight">{patient?.name}</h2>
                                    <div className="flex items-center gap-2 text-forest font-black uppercase text-[10px] tracking-widest">
                                        <Sparkles className="w-3 h-3" /> {patient?.prakriti} Prime
                                    </div>
                                </div>

                                <div className="space-y-5 pt-8 border-t border-slate-800">
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-slate-500 uppercase tracking-widest text-[10px]">Age Horizon</span>
                                        <span className="text-white">{patient?.age} Standard Years</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-slate-500 uppercase tracking-widest text-[10px]">Biological ID</span>
                                        <span className="text-white">{patient?.gender}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-slate-500 uppercase tracking-widest text-[10px]">Comm Channel</span>
                                        <span className="text-white">{patient?.contact}</span>
                                    </div>
                                </div>
                            </div>
                            {/* BG Motif */}
                            <Activity className="absolute -bottom-10 -right-10 w-40 h-40 text-forest/5" />
                        </section>

                        <button
                            onClick={() => setIsLogging(true)}
                            className="btn-primary w-full py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-2xl transition-all"
                        >
                            <Plus className="w-6 h-6" />
                            <span className="text-lg font-black tracking-tight uppercase">Update Biometrics</span>
                        </button>

                        <div className="glass-card p-10 rounded-[3rem] border-blue-500/20 bg-blue-500/5">
                            <h3 className="text-xl font-black mb-4 flex items-center gap-3">
                                <Info className="w-5 h-5 text-blue-400" />
                                Practitioner Notes
                            </h3>
                            <p className="text-sm text-slate-400 font-medium leading-relaxed italic">
                                "Subject exhibits significant {patient?.prakriti === 'Vata' ? 'kinetic' : patient?.prakriti === 'Pitta' ? 'metabolic' : 'structural'} energy patterns consistent with Ayurvedic constitutional principles. Monitor caloric thresholds."
                            </p>
                        </div>
                    </div>

                    {/* Temporal Data Grid */}
                    <div className="lg:col-span-3 space-y-12">
                        {/* Area Chart: Caloric Progression */}
                        <div className="glass-card p-10 rounded-[3rem] border-white/5 h-[450px]">
                            <div className="flex items-center justify-between mb-12">
                                <h3 className="text-2xl font-black flex items-center gap-4">
                                    <TrendingUp className="w-6 h-6 text-saffron" />
                                    Energy Expenditure Trend
                                </h3>
                                <span className="text-xs font-black text-slate-600 uppercase tracking-widest font-mono">Temporal (Daily)</span>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={logs}>
                                        <defs>
                                            <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.4} />
                                                <stop offset="95%" stopColor="#2D5A27" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="5 5" stroke="#1e293b" vertical={false} />
                                        <XAxis dataKey="formattedDate" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} unit=" kcal" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                                            itemStyle={{ color: '#E2E8F0', fontWeight: '900' }}
                                        />
                                        <Area type="monotone" dataKey="calories" stroke="#2D5A27" fillOpacity={1} fill="url(#colorCal)" strokeWidth={4} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Line Chart: Macros Balance */}
                            <div className="glass-card p-10 rounded-[3rem]">
                                <h4 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em] mb-10">Macronutrient Equilibrium</h4>
                                <div className="h-[250px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={logs}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="formattedDate" hide />
                                            <YAxis hide />
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px' }} />
                                            <Line type="step" dataKey="protein" stroke="#f87171" strokeWidth={3} dot={{ r: 4, fill: '#f87171' }} />
                                            <Line type="step" dataKey="carbs" stroke="#60a5fa" strokeWidth={3} dot={{ r: 4, fill: '#60a5fa' }} />
                                            <Line type="step" dataKey="fat" stroke="#fbbf24" strokeWidth={3} dot={{ r: 4, fill: '#fbbf24' }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="flex justify-center gap-8 mt-10">
                                    {[
                                        { label: 'Prot', color: 'bg-red-400' },
                                        { label: 'Carb', color: 'bg-blue-400' },
                                        { label: 'Lipid', color: 'bg-yellow-400' }
                                    ].map(m => (
                                        <div key={m.label} className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${m.color}`}></div>
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{m.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Compliance Gauge */}
                            <div className="glass-card p-10 rounded-[3rem] relative overflow-hidden">
                                <h4 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em] mb-10">Ayurvedic Coherence Score</h4>
                                <div className="flex flex-col items-center justify-center h-[250px] relative z-10">
                                    <div className="relative w-48 h-48 flex items-center justify-center">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-900" />
                                            <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={502.4} strokeDashoffset={502.4 * (1 - (logs[logs.length - 1]?.ayurvedicScore || 0) / 100)} className="text-forest transition-all duration-1000 ease-in-out shadow-[0_0_20px_rgba(45,90,39,0.5)]" />
                                        </svg>
                                        <div className="absolute text-center">
                                            <span className="text-5xl font-black tracking-tighter text-white">{logs[logs.length - 1]?.ayurvedicScore || 0}</span>
                                            <span className="block text-[8px] font-black text-forest uppercase tracking-widest mt-1">Coherence %</span>
                                        </div>
                                    </div>
                                    <p className="mt-8 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Prakriti Alignment Profile</p>
                                </div>
                                <Thermometer className="absolute -top-10 -right-10 w-40 h-40 text-forest/5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Log Modal */}
            {isLogging && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-3xl animate-fade-in">
                    <div className="glass-card w-full max-w-xl rounded-[3rem] overflow-hidden p-12">
                        <div className="mb-10 text-center">
                            <h3 className="text-3xl font-black text-white mb-2">Subject Biometric Update</h3>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Temporal Health Sync</p>
                        </div>
                        <form onSubmit={handleLogSubmit} className="space-y-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-500 uppercase ml-4">Energy (kcal)</label>
                                    <input placeholder="2400" type="number" required value={newLog.calories} onChange={e => setNewLog({ ...newLog, calories: e.target.value })} className="input-field" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-500 uppercase ml-4">Nitrogen (g)</label>
                                    <input placeholder="150" type="number" value={newLog.protein} onChange={e => setNewLog({ ...newLog, protein: e.target.value })} className="input-field" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-500 uppercase ml-4">Glucose (g)</label>
                                    <input placeholder="300" type="number" value={newLog.carbs} onChange={e => setNewLog({ ...newLog, carbs: e.target.value })} className="input-field" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-slate-500 uppercase ml-4">Lipids (g)</label>
                                    <input placeholder="80" type="number" value={newLog.fat} onChange={e => setNewLog({ ...newLog, fat: e.target.value })} className="input-field" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    <span>Ayurvedic Compliance</span>
                                    <span className="text-forest">{newLog.ayurvedicScore}% Alignment</span>
                                </div>
                                <input type="range" min="0" max="100" value={newLog.ayurvedicScore} onChange={e => setNewLog({ ...newLog, ayurvedicScore: e.target.value })} className="w-full accent-forest cursor-pointer" />
                            </div>
                            <textarea placeholder="Clinical observations / Subjective feedback..." value={newLog.notes} onChange={e => setNewLog({ ...newLog, notes: e.target.value })} className="w-full input-field min-h-[120px] resize-none" />
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsLogging(false)} className="flex-1 bg-slate-900 py-4 rounded-2xl font-black text-slate-400 hover:text-white transition-all text-xs uppercase tracking-widest">Abort</button>
                                <button type="submit" className="flex-1 btn-primary py-4 rounded-2xl text-xs uppercase tracking-widest">Commit Log</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientProfile;
