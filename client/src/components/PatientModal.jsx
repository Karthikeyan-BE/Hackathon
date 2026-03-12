import React, { useState, useEffect } from 'react';
import { X, User, Hash, Phone, Thermometer, UserPlus, Save } from 'lucide-react';

const PatientModal = ({ isOpen, onClose, onSave, patient = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Male',
        contact: '',
        prakriti: 'Vata'
    });

    useEffect(() => {
        if (patient) {
            setFormData({
                name: patient.name,
                age: patient.age,
                gender: patient.gender,
                contact: patient.contact,
                prakriti: patient.prakriti
            });
        } else {
            setFormData({
                name: '',
                age: '',
                gender: 'Male',
                contact: '',
                prakriti: 'Vata'
            });
        }
    }, [patient, isOpen]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fade-in">
            <div className="glass-card w-full max-w-2xl rounded-[3rem] overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                    <div>
                        <h3 className="text-3xl font-black text-white">{patient ? 'Update Case' : 'New Patient Intake'}</h3>
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1">Clinical Profile Creation</p>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-slate-800 rounded-2xl transition-all">
                        <X className="w-6 h-6 text-slate-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-10 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Full Patient Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <input
                                    required
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="input-field pl-12"
                                    placeholder="Patient Name"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Primary Contact</label>
                            <div className="relative group">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <input
                                    required
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    className="input-field pl-12"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Age Profile</label>
                            <div className="relative group">
                                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <input
                                    required
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className="input-field pl-12"
                                    placeholder="28"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Biological Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className="input-field appearance-none cursor-pointer"
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other Centric</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Ayurvedic Constitution (Prakriti)</label>
                        <div className="grid grid-cols-4 gap-4">
                            {['Vata', 'Pitta', 'Kapha', 'Tridoshic'].map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, prakriti: p })}
                                    className={`py-4 rounded-2xl font-black text-sm tracking-tighter transition-all flex flex-col items-center gap-2 border ${formData.prakriti === p
                                            ? 'bg-forest border-forest text-white shadow-xl shadow-forest/20 scale-105'
                                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-600'
                                        }`}
                                >
                                    <Thermometer className={`w-4 h-4 ${formData.prakriti === p ? 'text-white' : 'text-slate-700'}`} />
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6">
                        <button
                            type="submit"
                            className="btn-primary w-full py-5 flex items-center justify-center gap-3"
                        >
                            {patient ? <Save className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
                            <span className="text-xl font-black">{patient ? 'Update Clinical Record' : 'Initialize Patient Case'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PatientModal;
