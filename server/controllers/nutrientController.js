const NutrientLog = require('../models/NutrientLog');

// @desc    Get nutrient logs for a patient
// @route   GET /api/nutrients/:patientId
// @access  Private
exports.getPatientLogs = async (req, res) => {
    try {
        const logs = await NutrientLog.find({
            patient: req.params.patientId,
            dietitian: req.user.id
        }).sort({ date: 1 });
        res.json(logs);
    } catch (error) {
        console.error('getPatientLogs Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a nutrient log entry
// @route   POST /api/nutrients
// @access  Private
exports.addLog = async (req, res) => {
    try {
        const { patient, calories, protein, carbs, fat, fiber, ayurvedicScore, date, notes } = req.body;

        const log = await NutrientLog.create({
            patient,
            dietitian: req.user.id,
            calories,
            protein,
            carbs,
            fat,
            fiber,
            ayurvedicScore,
            date: date || Date.now(),
            notes
        });

        res.status(201).json(log);
    } catch (error) {
        console.error('addNutrientLog Error:', error);
        res.status(400).json({ message: error.message });
    }
};
