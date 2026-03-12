const Appointment = require('../models/Appointment');
const Notification = require('../models/Notification');
const Patient = require('../models/Patient');

// @desc    Get all appointments for a dietitian
// @route   GET /api/appointments
// @access  Private
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ dietitian: req.user.id })
            .populate('patient', 'name contact')
            .sort({ dateTime: 1 });
        res.json(appointments);
    } catch (error) {
        console.error('getAppointments Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Schedule new appointment
// @route   POST /api/appointments
// @access  Private
exports.addAppointment = async (req, res) => {
    try {
        const { patient, dateTime, type, notes } = req.body;

        const appointment = await Appointment.create({
            patient,
            dietitian: req.user.id,
            dateTime,
            type,
            notes
        });

        // Auto-generate reminder notification
        const patientData = await Patient.findById(patient);
        if (patientData) {
            await Notification.create({
                user: req.user.id,
                message: `New appointment scheduled with ${patientData.name} on ${new Date(dateTime).toLocaleString()}`,
                type: 'Reminder',
                relatedId: appointment._id
            });
        }

        res.status(201).json(appointment);
    } catch (error) {
        console.error('addAppointment Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update appointment status/details
// @route   PUT /api/appointments/:id
// @access  Private
exports.updateAppointment = async (req, res) => {
    try {
        let appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.dietitian.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.json(appointment);
    } catch (error) {
        console.error('updateAppointment Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private
exports.deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        if (appointment.dietitian.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await appointment.deleteOne();
        res.json({ message: 'Appointment removed' });
    } catch (error) {
        console.error('deleteAppointment Error:', error);
        res.status(500).json({ message: error.message });
    }
};
