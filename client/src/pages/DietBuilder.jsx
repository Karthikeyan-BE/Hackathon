import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    FileText,
    Save,
    User,
    Plus,
    Trash2,
    ChevronLeft,
    ChefHat,
    Utensils,
    Coffee,
    Sunrise,
    Moon,
    Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const DietBuilder = () => {
    const [patients, setPatients] = useState([]);
    const [selectedPatientId, setSelectedPatientId] = useState('');
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [dietPlanName, setDietPlanName] = useState('');
    const [meals, setMeals] = useState([
        { type: 'Early Morning', items: '', time: '06:00 AM' },
        { type: 'Breakfast', items: '', time: '08:00 AM' },
        { type: 'Mid-Morning', items: '', time: '11:00 AM' },
        { type: 'Lunch', items: '', time: '01:30 PM' },
        { type: 'Evening Snack', items: '', time: '05:00 PM' },
        { type: 'Dinner', items: '', time: '08:00 PM' }
    ]);
    const [generalInstructions, setGeneralInstructions] = useState('');
    const [loading, setLoading] = useState(false);

    const { user } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get('http://localhost:5000/api/patients', config);
                setPatients(res.data);
            } catch (error) {
                toast.error('Failed to load patient database');
            }
        };
        fetchPatients();
    }, [user.token]);

    const handlePatientChange = (e) => {
        const id = e.target.value;
        setSelectedPatientId(id);
        const patient = patients.find(p => p._id === id);
        setSelectedPatient(patient);
        if (patient) {
            setDietPlanName(`${patient.name}'s ${patient.prakriti} Balance Plan`);
        }
    };

    const handleMealChange = (index, value) => {
        const updatedMeals = [...meals];
        updatedMeals[index].items = value;
        setMeals(updatedMeals);
    };

    const handleSave = async () => {
        if (!selectedPatientId || !dietPlanName) {
            return toast.error('Selection required: Patient and Plan Name');
        }

        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const payload = {
                patient: selectedPatientId,
                name: dietPlanName,
                prakritiTarget: selectedPatient.prakriti,
                meals,
                generalInstructions
            };

            await axios.post('http://localhost:5000/api/dietplans', payload, config);
            toast.success('Ayurvedic Diet Protocol Initialized');
            setLoading(false);
            navigate('/dashboard');
        } catch (error) {
            toast.error('System failure: Plan encryption failed');
            setLoading(false);
        }
    };

    const mealIcons = {
        'Early Morning': Sunrise,
        'Breakfast': Coffee,
        'Mid-Morning': Utensils,
        'Lunch': ChefHat,
        'Evening Snack': Utensils,
        'Dinner': Moon
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-4xl font-black tracking-tight mb-2">Diet Protocol Builder</h1>
                            <p className="text-slate-500 font-medium font-mono uppercase text-xs tracking-[0.3em]">Precision Nutritional Engineering</p>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="btn-primary flex items-center justify-center gap-3 px-10 py-4"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <Save className="w-6 h-6" />
                                <span className="text-lg font-black tracking-tight">Sync Protocol</span>
                            </>
                        )}
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Control Panel */}
                    <div className="lg:col-span-1 space-y-8">
                        <section className="glass-card p-10 rounded-[3rem] space-y-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Subject Selection</label>
                                <div className="relative group">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                    <select
                                        className="input-field pl-14 appearance-none cursor-pointer"
                                        value={selectedPatientId}
                                        onChange={handlePatientChange}
                                    >
                                        <option value="">Search Subject...</option>
                                        {patients.map(p => (
                                            <option key={p._id} value={p._id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {selectedPatient && (
                                <div className="p-6 bg-forest/5 rounded-3xl border border-forest/20 animate-fade-in">
                                    <p className="text-[10px] font-black text-forest uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Sparkles className="w-3 h-3" /> Digital Constitution found
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-forest/20 flex items-center justify-center text-forest font-black">
                                            {selectedPatient.prakriti.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-black text-lg">{selectedPatient.prakriti}</p>
                                            <p className="text-xs font-medium text-slate-500">Alignment required</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4">Protocol Identity</label>
                                <div className="relative group">
                                    <FileText className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                    <input
                                        type="text"
                                        className="input-field pl-14"
                                        placeholder="e.g. Vata Pacifying Plan"
                                        value={dietPlanName}
                                        onChange={(e) => setDietPlanName(e.target.value)}
                                    />
                                </div>
                            </div>
                        </section>

                        <div className="glass-card p-10 rounded-[3rem] bg-slate-900/50">
                            <h3 className="text-xl font-black mb-6">General Directive</h3>
                            <textarea
                                className="input-field min-h-[150px] resize-none"
                                placeholder="Universal lifestyle adjustments..."
                                value={generalInstructions}
                                onChange={(e) => setGeneralInstructions(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Meal Engineering Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between px-4">
                            <h3 className="text-2xl font-black">Chrono-Nutrition Map</h3>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Temporal Sequence</span>
                        </div>

                        <div className="space-y-6">
                            {meals.map((meal, index) => {
                                const Icon = mealIcons[meal.type] || Utensils;
                                return (
                                    <div
                                        key={meal.type}
                                        className="glass-card p-8 rounded-[2.5rem] border-white/5 flex gap-8 items-start group hover:border-forest/30 transition-all"
                                    >
                                        <div className="shrink-0 flex flex-col items-center gap-3 pt-1">
                                            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-slate-600 group-hover:text-forest transition-colors border border-slate-800">
                                                <Icon className="w-8 h-8" />
                                            </div>
                                            <span className="text-[10px] font-black text-slate-700 font-mono tracking-tighter uppercase">{meal.time}</span>
                                        </div>

                                        <div className="flex-1 space-y-4">
                                            <h4 className="text-xl font-black text-white tracking-tight">{meal.type}</h4>
                                            <textarea
                                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl p-6 text-sm text-slate-300 focus:outline-none focus:border-forest/50 transition-all min-h-[100px] resize-none"
                                                placeholder={`Prescribe nutritional intake for ${meal.type.toLowerCase()}...`}
                                                value={meal.items}
                                                onChange={(e) => handleMealChange(index, e.target.value)}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DietBuilder;
