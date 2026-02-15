const Telemetry = require('../models/Telemetry');

exports.getRealTime = async (req, res) => {
    try {
        const { deviceId } = req.query;
        let query = {};
        if (deviceId) query.deviceId = deviceId;

        const latest = await Telemetry.findOne(query).sort({ timestamp: -1 });
        if (!latest) return res.json({ status: 'waiting', message: 'En attente de données...' });
        res.json(latest);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const { deviceId, limit } = req.query;
        let query = {};
        if (deviceId) query.deviceId = deviceId;

        const count = parseInt(limit) || 100;
        const history = await Telemetry.find(query).sort({ timestamp: -1 }).limit(count);
        res.json(history.reverse());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.saveTelemetry = async (req, res) => {
    try {
        const data = req.body;
        const deviceId = data.deviceId || 'truck_01';

        console.log(`\n📥 [${new Date().toLocaleTimeString()}] Télémétrie reçue de ${deviceId}:`);
        console.log(`   🌡️ Temp: ${data.temp}°C | 🛢️ Huile: ${data.oil_pressure} Bar | ⛽ Fuel: ${data.fuel_percent}%`);

        const newTelemetry = new Telemetry({ ...data, deviceId });
        await newTelemetry.save();

        res.status(201).json({ status: 'success' });
    } catch (err) {
        console.error('❌ Erreur sauvegarde télémétrie:', err.message);
        res.status(500).json({ error: err.message });
    }
};
