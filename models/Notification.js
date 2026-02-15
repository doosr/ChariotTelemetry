const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, index: true },
    timestamp: { type: Date, default: Date.now },
    title: String,
    message: String,
    type: { type: String, enum: ['info', 'warning', 'danger', 'success'], default: 'info' },
    isRead: { type: Boolean, default: false }
});

module.exports = mongoose.model('Notification', notificationSchema);
