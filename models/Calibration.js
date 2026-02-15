const mongoose = require('mongoose');

const calibrationSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, unique: true, index: true },
    settings: {
        fuelTank: { type: Number, default: 60 },
        fuelEmpty: { type: Number, default: 33 },
        fuelFull: { type: Number, default: 166 },
        tempBeta: { type: Number, default: 3950 },
        tempR0: { type: Number, default: 3025 },
        tempOffset: { type: Number, default: 0 }
    },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Calibration', calibrationSchema);
