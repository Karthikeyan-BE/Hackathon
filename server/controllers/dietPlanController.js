const DietPlan = require('../models/DietPlan');

// @desc    Get all diet plans for a dietitian
// @route   GET /api/dietplans
// @access  Private
exports.getDietPlans = async (req, res) => {
    try {
        const dietPlans = await DietPlan.find({ dietitian: req.user.id })
            .populate('patient', 'name prakriti')
            .sort({ createdAt: -1 });
        res.json(dietPlans);
    } catch (error) {
        console.error('getDietPlans Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get diet plan for a specific patient
// @route   GET /api/dietplans/patient/:patientId
// @access  Private
exports.getPatientDietPlan = async (req, res) => {
    try {
        const dietPlan = await DietPlan.findOne({
            patient: req.params.patientId,
            dietitian: req.user.id
        }).populate('patient', 'name prakriti');

        if (!dietPlan) {
            return res.status(404).json({ message: 'No diet plan found for this patient' });
        }
        res.json(dietPlan);
    } catch (error) {
        console.error('getPatientDietPlan Error:', error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create or Update diet plan for a patient
// @route   POST /api/dietplans
// @access  Private
exports.saveDietPlan = async (req, res) => {
    try {
        const { patient, meals, name, prakritiTarget, generalInstructions } = req.body;

        let dietPlan = await DietPlan.findOne({ patient, dietitian: req.user.id });

        if (dietPlan) {
            // Update
            dietPlan = await DietPlan.findOneAndUpdate(
                { patient, dietitian: req.user.id },
                { meals, name, prakritiTarget, generalInstructions },
                { new: true }
            );
            res.json(dietPlan);
        } else {
            // Create
            dietPlan = await DietPlan.create({
                patient,
                dietitian: req.user.id,
                name,
                prakritiTarget,
                meals,
                generalInstructions
            });
            res.status(201).json(dietPlan);
        }
    } catch (error) {
        console.error('saveDietPlan Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete diet plan
// @route   DELETE /api/dietplans/:id
// @access  Private
exports.deleteDietPlan = async (req, res) => {
    try {
        const dietPlan = await DietPlan.findById(req.params.id);

        if (!dietPlan) {
            return res.status(404).json({ message: 'Diet plan not found' });
        }

        if (dietPlan.dietitian.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await dietPlan.deleteOne();
        res.json({ message: 'Diet plan removed' });
    } catch (error) {
        console.error('deleteDietPlan Error:', error);
        res.status(500).json({ message: error.message });
    }
};
