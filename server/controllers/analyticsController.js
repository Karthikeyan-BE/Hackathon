const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const DietPlan = require('../models/DietPlan');
const mongoose = require('mongoose');

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private
exports.getDashboardStats = async (req, res) => {
    try {
        const dietitianId = req.user.id;
        const dietitianObjectId = new mongoose.Types.ObjectId(dietitianId);

        // 1. Total Counts
        const totalPatients = await Patient.countDocuments({ dietitian: dietitianId });
        const totalAppointments = await Appointment.countDocuments({ dietitian: dietitianId });
        const totalDietPlans = await DietPlan.countDocuments({ dietitian: dietitianId });

        // 2. Prakriti Distribution
        const distribution = await Patient.aggregate([
            { $match: { dietitian: dietitianObjectId } },
            { $group: { _id: "$prakriti", count: { $sum: 1 } } }
        ]).then(results => results.reduce((acc, curr) => {
            acc[curr._id] = curr.count;
            return acc;
        }, {}));

        // 3. Appointment Stats
        const apptStats = await Appointment.aggregate([
            { $match: { dietitian: dietitianObjectId } },
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]).then(results => {
            const stats = { scheduled: 0, completed: 0, cancelled: 0 };
            results.forEach(r => {
                if (r._id === 'Scheduled') stats.scheduled = r.count;
                if (r._id === 'Completed') stats.completed = r.count;
                if (r._id === 'Cancelled') stats.cancelled = r.count;
            });
            return stats;
        });

        res.json({
            counts: {
                patients: totalPatients,
                appointments: totalAppointments,
                plans: totalDietPlans
            },
            prakritiDistribution: distribution,
            appointments: apptStats
        });
    } catch (error) {
        console.error('Analytics Error:', error);
        res.status(500).json({ message: error.message });
    }
};
