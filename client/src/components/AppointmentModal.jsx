import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Clock, Type, Save } from 'lucide-react';

const AppointmentModal = ({ isOpen, onClose, onSave, patients, appointment = null }) => {
    const [formData, setFormData] = useState({
        patient: '',
        dateTime: '',
        type: 'Initial Consultation',
        notes: ''
    });

    useEffect(() => {
        if (appointment) {
            const date = new Date(appointment.dateTime);
            const formattedDate = date.toISOString().slice(0, 16);

            setFormData({
                patient: appointment.patient._id || appointment.patient,
                dateTime: formattedDate,
                type: appointment.type,
                notes: appointment.notes || ''
            });
        } else {
            setFormData({
                patient: '',
                dateTime: '',
                type: 'Initial Consultation',
                notes: ''
            });
        }
    }, [appointment, isOpen]);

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
            <div className="glass-card w-full max-w-lg rounded-[3rem] overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                    <div>
                        <h3 className="text-3xl font-black text-white">{appointment ? 'Reschedule' : 'New Session'}</h3>
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1">Calendar Integration</p>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-slate-800 rounded-2xl transition-all">
                        <X className="w-6 h-6 text-slate-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-10 space-y-8">
                    <div className="space-y-1">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Subject</label>
                        <select
                            required
                            name="patient"
                            value={formData.patient}
                            onChange={handleChange}
                            className="input-field appearance-none cursor-pointer"
                        >
                            <option value="">Select subject case...</option>
                            {patients.map(p => (
                                <option key={p._id} value={p._id}>{p.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-1">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Chrono-Point</label>
                            <div className="relative group">
                                <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-forest transition-colors" />
                                <input
                                    required
                                    type="datetime-local"
                                    name="dateTime"
                                    value={formData.dateTime}
                                    onChange={handleChange}
                                    className="input-field pl-12"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Session Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="input-field appearance-none cursor-pointer text-sm"
                            >
                                <option value="Initial Consultation">Initial Consultation</option>
                                <option value="Follow-up">Follow-up</option>
                                <option value="Prakriti Analysis">Prakriti Analysis</option>
                                <option value="Diet Review">Diet Review</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-4">Clinical Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="input-field min-h-[100px] resize-none"
                            placeholder="Reason for scheduling or specific observation tokens..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary w-full py-5 flex items-center justify-center gap-3 mt-4"
                    >
                        <Save className="w-6 h-6" />
                        <span className="text-xl font-black">{appointment ? 'Update Schedule' : 'Confirm Session'}</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AppointmentModal;
