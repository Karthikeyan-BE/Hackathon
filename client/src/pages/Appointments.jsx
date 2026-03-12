import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Calendar,
    Plus,
    ChevronLeft,
    MoreVertical,
    CheckCircle,
    XCircle,
    Clock,
    User,
    Calendar as CalendarIcon,
    Sparkles,
    Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import AppointmentModal from '../components/AppointmentModal';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const { user } = useAuthStore();
    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const [apptRes, patientRes] = await Promise.all([
                axios.get('http://localhost:5000/api/appointments', config),
                axios.get('http://localhost:5000/api/patients', config)
            ]);
            setAppointments(apptRes.data);
            setPatients(patientRes.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to access scheduler');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSave = async (formData) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            if (selectedAppointment) {
                await axios.put(`http://localhost:5000/api/appointments/${selectedAppointment._id}`, formData, config);
                toast.success('Session rescheduled');
            } else {
                await axios.post('http://localhost:5000/api/appointments', formData, config);
                toast.success('Session locked in');
            }
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error('Scheduling protocol failed');
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/appointments/${id}`, { status }, config);
            toast.success(`Session status: ${status}`);
            fetchData();
        } catch (error) {
            toast.error('Status sync failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this session record?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/appointments/${id}`, config);
                toast.success('Session purged');
                fetchData();
            } catch (error) {
                toast.error('System failure during deletion');
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-4xl font-black tracking-tight mb-2">Scheduling Console</h1>
                            <p className="text-slate-500 font-medium uppercase font-mono text-xs tracking-[0.3em]">Temporal Management Systems</p>
                        </div>
                    </div>

                    <button
                        onClick={() => { setSelectedAppointment(null); setIsModalOpen(true); }}
                        className="btn-primary flex items-center justify-center gap-3 px-10 py-4"
                    >
                        <Plus className="w-6 h-6" />
                        <span className="text-lg font-black tracking-tight">Sync New Session</span>
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Insights Hub */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="glass-card p-10 rounded-[3rem] bg-gradient-to-br from-saffron/10 to-transparent border-saffron/20">
                            <Sparkles className="w-10 h-10 text-saffron mb-6" />
                            <h3 className="text-2xl font-black mb-2 text-white">Live Calendar</h3>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">Currently tracking <span className="text-saffron font-black">{appointments.filter(a => a.status === 'Scheduled').length}</span> active sessions in your clinical workflow.</p>
                        </div>

                        <div className="glass-card p-10 rounded-[3rem]">
                            <h3 className="text-xl font-black mb-8">Performance</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Efficiency</span>
                                    <span className="font-mono text-forest">94%</span>
                                </div>
                                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-forest w-[94%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Grid */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-32 glass-card rounded-[3rem]">
                                <div className="w-16 h-16 border-4 border-saffron border-t-transparent rounded-full animate-spin mb-6"></div>
                                <p className="font-black text-slate-500 uppercase tracking-widest">Syncing Chrono-Database...</p>
                            </div>
                        ) : appointments.length === 0 ? (
                            <div className="p-40 text-center glass-card rounded-[3rem] border-dashed border-2 border-slate-800">
                                <CalendarIcon className="w-20 h-20 text-slate-800 mx-auto mb-8" />
                                <h3 className="text-3xl font-black text-slate-500 mb-2">Chrono-Map Empty</h3>
                                <p className="text-slate-700 text-lg font-medium">All sessions completed. Practice optimized.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
                                {appointments.map((appt, i) => (
                                    <div
                                        key={appt._id}
                                        className="glass-card p-8 rounded-[2.5rem] border-white/5 relative group animate-fade-in"
                                        style={{ animationDelay: `${i * 50}ms` }}
                                    >
                                        <div className="flex justify-between items-start mb-8">
                                            <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] animate-pulse ${appt.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                                                    appt.status === 'Cancelled' ? 'bg-red-500/10 text-red-400' :
                                                        'bg-saffron/10 text-saffron'
                                                }`}>
                                                {appt.status}
                                            </div>
                                            <div className="text-xs font-black font-mono text-slate-500">
                                                {new Date(appt.dateTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-black mb-1">{appt.patient?.name}</h3>
                                        <div className="flex items-center gap-3 text-slate-400 font-bold mb-8">
                                            <Clock className="w-4 h-4 text-forest" />
                                            <span>{new Date(appt.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>

                                        <div className="bg-slate-900 border border-slate-800/50 rounded-3xl p-6 mb-8 group-hover:border-forest/20 transition-all">
                                            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Session Protocol</p>
                                            <p className="text-sm font-bold text-white leading-relaxed">{appt.type}</p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {appt.status === 'Scheduled' && (
                                                <>
                                                    <button
                                                        onClick={() => handleUpdateStatus(appt._id, 'Completed')}
                                                        className="flex-1 bg-forest/10 hover:bg-forest text-forest hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <CheckCircle className="w-4 h-4" /> Confirm Complete
                                                    </button>
                                                    <button
                                                        onClick={() => handleUpdateStatus(appt._id, 'Cancelled')}
                                                        className="flex-1 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <XCircle className="w-4 h-4" /> Terminate
                                                    </button>
                                                </>
                                            )}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => { setSelectedAppointment(appt); setIsModalOpen(true); }}
                                                    className="p-4 bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all text-slate-500 border border-slate-800"
                                                >
                                                    <MoreVertical className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(appt._id)}
                                                    className="p-4 bg-slate-900 rounded-2xl hover:bg-red-500 text-slate-500 hover:text-white transition-all border border-slate-800"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <AppointmentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                patients={patients}
                appointment={selectedAppointment}
            />
        </div>
    );
};

export default Appointments;
