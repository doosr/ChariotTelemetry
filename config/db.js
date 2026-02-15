const mongoose = require('mongoose');

const connectDB = async (uri) => {
    try {
        await mongoose.connect(uri);
        console.log('✅ Connecté à MongoDB');
    } catch (err) {
        console.error('❌ Erreur MongoDB:', err.message);
        // On ne coupe pas le processus ici pour laisser le serveur web tourner même si DB hors ligne
    }
};

module.exports = connectDB;
