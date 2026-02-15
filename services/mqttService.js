const Telemetry = require('../models/Telemetry');
const Notification = require('../models/Notification');

const createNotification = async (deviceId, title, message, type) => {
    try {
        const lastNotif = await Notification.findOne({ deviceId, title }).sort({ timestamp: -1 });
        const now = new Date();
        if (lastNotif && (now - lastNotif.timestamp < 60000)) return;

        const notif = new Notification({ deviceId, title, message, type });
        await notif.save();
        console.log(`🔔 Notification créée [${deviceId}]: ${title}`);
    } catch (err) {
        console.error('❌ Erreur création notification:', err.message);
    }
};

const initMQTTService = (client, topic) => {
    client.subscribe(topic, (err) => {
        if (err) {
            console.error(`❌ Erreur souscription au topic ${topic}:`, err);
        } else {
            console.log(`✅ Abonné avec succès au topic: ${topic}`);
        }
    });

    client.on('message', async (topic, message) => {
        try {
            const data = JSON.parse(message.toString());
            const deviceId = data.deviceId || data.mac || 'default_truck';

            console.log(`\n📡 [${new Date().toLocaleTimeString()}] Message MQTT reçu sur ${topic}:`);

            // Only log detailed sensor data if it exists (Telemetry)
            if (data.temp !== undefined) {
                const gearStr = data.gear === 1 ? 'AV' : (data.gear === -1 ? 'AR' : 'N');
                console.log(`   🌡️ Temp: ${data.temp}°C | 🛢️ Huile: ${data.oil_pressure} Bar | ⛽ Fuel: ${data.fuel_percent}% | ⚙️ Gear: ${gearStr}`);
            } else if (data.alert) {
                console.log(`   🚨 ALERTE: ${data.alert} - ${data.message}`);
            } else {
                console.log(`   📦 Data:`, data);
            }

            const newTelemetry = new Telemetry({ ...data, deviceId });
            await newTelemetry.save();

            if (data.engine_on && data.oil_pressure < 0.5) {
                await createNotification(deviceId, '🚨 Pression Huile Basse', `${data.oil_pressure.toFixed(1)} Bar`, 'danger');
            }
            if (data.temp > 95) {
                await createNotification(deviceId, '⚠️ Surchauffe', `${data.temp.toFixed(1)} °C`, 'warning');
            }
            if (data.fuel_percent < 15) {
                await createNotification(deviceId, '⛽ Réserve Carburant', `${Math.round(data.fuel_percent)}%`, 'warning');
            }
        } catch (err) {
            console.error('❌ Erreur MQTT Message:', err.message);
        }
    });
};

module.exports = { initMQTTService };
