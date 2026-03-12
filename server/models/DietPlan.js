const mongoose = require('mongoose');

const dietPlanSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    dietitian: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true,
        default: 'Standard Ayurvedic Diet'
    },
    prakritiTarget: {
        type: String,
        required: true
    },
    meals: {
        breakfast: { type: String },
        midMorning: { type: String },
        lunch: { type: String },
        afternoonSnack: { type: String },
        dinner: { type: String },
        herbalTea: { type: String }
    },
    generalInstructions: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('DietPlan', dietPlanSchema);
