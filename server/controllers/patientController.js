const Patient = require('../models/Patient');

// @desc    Get all patients for a dietitian
// @route   GET /api/patients
// @access  Private
exports.getPatients = async (req, res) => {
    try {
        const patients = await Patient.find({ dietitian: req.user.id }).sort({ createdAt: -1 });
        res.json(patients);
    } catch (error) {
        console.error('getPatients Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new patient
// @route   POST /api/patients
// @access  Private
exports.addPatient = async (req, res) => {
    try {
        const { name, age, gender, contact, prakriti } = req.body;

        const patient = await Patient.create({
            name,
            age,
            gender,
            contact,
            prakriti,
            dietitian: req.user.id
        });

        res.status(201).json(patient);
    } catch (error) {
        console.error('addPatient Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a patient
// @route   PUT /api/patients/:id
// @access  Private
exports.updatePatient = async (req, res) => {
    try {
        let patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        // Make sure user owns patient record
        if (patient.dietitian.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.json(patient);
    } catch (error) {
        console.error('updatePatient Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a patient
// @route   DELETE /api/patients/:id
// @access  Private
exports.deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        // Make sure user owns patient record
        if (patient.dietitian.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await patient.deleteOne();
        res.json({ message: 'Patient removed' });
    } catch (error) {
        console.error('deletePatient Error:', error);
        res.status(500).json({ message: error.message });
    }
};
