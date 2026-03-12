import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Users,
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    ChevronLeft,
    Eye,
    ChevronRight,
    Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import PatientModal from '../components/PatientModal';

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPrakriti, setFilterPrakriti] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);

    const { user } = useAuthStore();
    const navigate = useNavigate();

    const fetchPatients = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const response = await axios.get('http://localhost:5000/api/patients', config);
            setPatients(response.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load patient database');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    const handleSave = async (formData) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            if (selectedPatient) {
                await axios.put(`http://localhost:5000/api/patients/${selectedPatient._id}`, formData, config);
                toast.success('Clinical record updated');
            } else {
                await axios.post('http://localhost:5000/api/patients', formData, config);
                toast.success('New patient profile initialized');
            }
            setIsModalOpen(false);
            fetchPatients();
        } catch (error) {
            toast.error('System failure during data sync');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to terminate this clinical record?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/patients/${id}`, config);
                toast.success('Record terminated');
                fetchPatients();
            } catch (error) {
                toast.error('Deletion protocol failed');
            }
        }
    };

    const filteredPatients = patients.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterPrakriti === 'All' || p.prakriti === filterPrakriti;
        return matchesSearch && matchesFilter;
    });

    const prakritiStats = patients.reduce((acc, p) => {
        acc[p.prakriti] = (acc[p.prakriti] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-7xl mx-auto space-y-10">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 animate-fade-in">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-4xl font-black tracking-tight mb-2">Patient Records</h1>
                            <p className="text-slate-500 font-medium">Digital Practice Management System</p>
                        </div>
                    </div>

                    <button
                        onClick={() => { setSelectedPatient(null); setIsModalOpen(true); }}
                        className="btn-primary flex items-center justify-center gap-3 px-8 py-4"
                    >
                        <Plus className="w-6 h-6" />
                        <span className="text-lg font-black tracking-tight">Expand Practice</span>
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Insights Panel */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="glass-card p-8 rounded-[2.5rem] border-white/5">
                            <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                                <Sparkles className="w-5 h-5 text-forest" />
                                Stats Overview
                            </h3>
                            <div className="space-y-6">
                                {['Vata', 'Pitta', 'Kapha', 'Tridoshic'].map(type => (
                                    <div key={type} className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{type} Type</span>
                                        <span className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-xl text-sm font-black text-white">
                                            {prakritiStats[type] || 0}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-[2.5rem] bg-forest/20 border-forest/30">
                            <h3 className="text-xl font-black text-forest mb-2">Active Cases</h3>
                            <p className="text-4xl font-black mb-1">{patients.length}</p>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Total Profiles</p>
                        </div>
                    </div>

                    {/* Main Table View */}
                    <div className="lg:col-span-3 space-y-8">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1 relative group">
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search by patient name..."
                                    className="input-field pl-14"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="relative group min-w-[200px]">
                                <Filter className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <select
                                    className="input-field pl-14 appearance-none cursor-pointer"
                                    value={filterPrakriti}
                                    onChange={(e) => setFilterPrakriti(e.target.value)}
                                >
                                    <option value="All">All Constitutions</option>
                                    <option value="Vata">Vata</option>
                                    <option value="Pitta">Pitta</option>
                                    <option value="Kapha">Kapha</option>
                                    <option value="Tridoshic">Tridoshic</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-20 glass-card rounded-[3rem]">
                                <div className="w-16 h-16 border-4 border-forest border-t-transparent rounded-full animate-spin mb-6"></div>
                                <p className="font-black text-slate-500 uppercase tracking-widest">Accessing Records...</p>
                            </div>
                        ) : filteredPatients.length === 0 ? (
                            <div className="p-32 text-center glass-card rounded-[3rem] border-dashed border-2 border-slate-800">
                                <Users className="w-16 h-16 text-slate-800 mx-auto mb-6" />
                                <h3 className="text-2xl font-black text-slate-400 mb-2">No clinical data found</h3>
                                <p className="text-slate-600 font-medium">Try adjusting your search or filtering parameters.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                                {filteredPatients.map((p, i) => (
                                    <div
                                        key={p._id}
                                        className="glass-card p-8 rounded-[2.5rem] border-white/5 group animate-fade-in relative overflow-hidden"
                                        style={{ animationDelay: `${i * 50}ms` }}
                                    >
                                        <div className="flex items-start justify-between relative z-10">
                                            <div className="flex items-center gap-5">
                                                <div className="w-16 h-16 rounded-2xl bg-forest/20 flex items-center justify-center text-forest text-2xl font-black border border-forest/30">
                                                    {p.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 className="text-2xl font-black text-white">{p.name}</h3>
                                                    <p className="text-xs font-black text-forest uppercase tracking-widest">{p.prakriti} Constitution</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => navigate(`/patient/${p._id}`)}
                                                    className="p-3 bg-slate-900 rounded-xl hover:bg-forest hover:text-white transition-all text-slate-400 border border-slate-800"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => { setSelectedPatient(p); setIsModalOpen(true); }}
                                                    className="p-3 bg-slate-900 rounded-xl hover:bg-white hover:text-black transition-all text-slate-400 border border-slate-800"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(p._id)}
                                                    className="p-3 bg-slate-900 rounded-xl hover:bg-red-500 hover:text-white transition-all text-slate-400 border border-slate-800"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="mt-8 grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Age Profile</p>
                                                <p className="text-lg font-bold text-white tracking-tight">{p.age} Years</p>
                                            </div>
                                            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Biological Gender</p>
                                                <p className="text-lg font-bold text-white tracking-tight">{p.gender}</p>
                                            </div>
                                        </div>

                                        {/* BG Motif */}
                                        <Users className="absolute -bottom-8 -right-8 w-32 h-32 text-white/5 rotate-12" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <PatientModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                patient={selectedPatient}
            />
        </div>
    );
};

export default Patients;
