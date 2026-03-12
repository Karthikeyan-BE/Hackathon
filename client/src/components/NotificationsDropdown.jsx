import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, Check, Trash2, Calendar, AlertCircle } from 'lucide-react';
import useAuthStore from '../store/authStore';

const NotificationsDropdown = () => {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuthStore();

    const fetchNotifications = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const res = await axios.get('http://localhost:5000/api/notifications', config);
            setNotifications(res.data);
        } catch (error) {
            console.error('Failed to fetch notifications');
        }
    };

    useEffect(() => {
        if (user) {
            fetchNotifications();
            const interval = setInterval(fetchNotifications, 30000);
            return () => clearInterval(interval);
        }
    }, [user]);

    const markAsRead = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/notifications/${id}`, {}, config);
            fetchNotifications();
        } catch (error) {
            console.error('Failed to mark read');
        }
    };

    const clearAll = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete('http://localhost:5000/api/notifications', config);
            setNotifications([]);
        } catch (error) {
            console.error('Failed to clear');
        }
    };

    const unreadCount = notifications.filter(n => n.status === 'Unread').length;

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all group shadow-lg"
            >
                <Bell className="w-5 h-5 text-slate-300 group-hover:text-forest" />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 border-2 border-slate-900 rounded-full animate-pulse"></span>
                )}
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-[80]" onClick={() => setIsOpen(false)}></div>
                    <div className="absolute right-0 mt-4 w-96 glass-card rounded-3xl z-[90] overflow-hidden animate-fade-in origin-top-right">
                        <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                            <h4 className="font-black text-white text-lg">Alert Center</h4>
                            <button onClick={clearAll} className="p-2 hover:bg-slate-800 rounded-xl transition-colors">
                                <Trash2 className="w-4 h-4 text-slate-500 hover:text-red-400" />
                            </button>
                        </div>

                        <div className="max-h-[450px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-16 text-center text-slate-600">
                                    <Bell className="w-12 h-12 mx-auto mb-4 opacity-10" />
                                    <p className="font-medium">No active alerts</p>
                                </div>
                            ) : (
                                notifications.map(n => (
                                    <div
                                        key={n._id}
                                        className={`p-5 border-b border-slate-800 hover:bg-white/5 transition-colors flex gap-5 ${n.status === 'Unread' ? 'bg-forest/5' : ''}`}
                                    >
                                        <div className={`mt-1 h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${n.type === 'Reminder' ? 'bg-forest/20 text-forest' : 'bg-red-500/10 text-red-400'}`}>
                                            {n.type === 'Reminder' ? <Calendar className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm leading-relaxed mb-2 ${n.status === 'Unread' ? 'text-white font-bold' : 'text-slate-400 font-medium'}`}>
                                                {n.message}
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] uppercase tracking-wider font-black text-slate-600">
                                                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                                {n.status === 'Unread' && (
                                                    <button
                                                        onClick={() => markAsRead(n._id)}
                                                        className="text-[10px] font-black uppercase tracking-widest text-forest hover:text-forest-light px-2 py-1 bg-forest/10 rounded-lg"
                                                    >
                                                        Dismiss
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default NotificationsDropdown;
