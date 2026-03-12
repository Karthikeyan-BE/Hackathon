const mongoose = require('mongoose');

const nutrientLogSchema = new mongoose.Schema({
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
    date: {
        type: Date,
        default: Date.now
    },
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fat: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 },
    ayurvedicScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 80
    },
    notes: { type: String }
});

module.exports = mongoose.model('NutrientLog', nutrientLogSchema);
