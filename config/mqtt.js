const mqtt = require('mqtt');

const connectMQTT = (url, options) => {
    const client = mqtt.connect(url, options);

    client.on('connect', () => {
        console.log('✅ Connecté au Broker MQTT');
    });

    client.on('error', (err) => {
        console.error('❌ Erreur MQTT:', err.message);
    });

    return client;
};

module.exports = connectMQTT;
