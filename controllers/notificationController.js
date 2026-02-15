const Notification = require('../models/Notification');

exports.getNotifications = async (req, res) => {
    try {
        const { deviceId, limit } = req.query;
        let query = {};
        if (deviceId) query.deviceId = deviceId;

        const count = parseInt(limit) || 20;
        const notifications = await Notification.find(query).sort({ timestamp: -1 }).limit(count);
        res.json(notifications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.markAsRead = async (req, res) => {
    try {
        const { deviceId } = req.body;
        await Notification.updateMany({ deviceId, isRead: false }, { isRead: true });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
