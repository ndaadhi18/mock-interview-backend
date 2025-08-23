const { PerformanceMetric, InterviewSession, User } = require('../models');

// Internal function to save a performance metric
async function saveMetricInternal(interviewSessionId, userId, metricType, value) {
    if (!interviewSessionId || !userId || !metricType || value === undefined) {
        throw new Error('interviewSessionId, userId, metricType, and value are required.');
    }

    let metricValueToSave = value;
    if (typeof value === 'object' && value !== null &&
        (metricType.includes('strength') || metricType.includes('weakness') || metricType.includes('feedback'))) {
        metricValueToSave = JSON.stringify(value);
    }

    const newMetric = await PerformanceMetric.create({
        interviewSessionId,
        userId,
        metricType,
        value: metricValueToSave,
    });
    return newMetric;
}

// Save performance metric
async function savePerformanceMetric(req, res) {
    try {
        const { interviewSessionId, userId, metricType, value } = req.body;

        const sessionExists = await InterviewSession.findByPk(interviewSessionId);
        if (!sessionExists) return res.status(404).json({ error: 'Interview Session not found.' });

        const userExists = await User.findByPk(userId);
        if (!userExists) return res.status(404).json({ error: 'User not found.' });

        const newMetric = await saveMetricInternal(interviewSessionId, userId, metricType, value);
        res.status(201).json({ message: 'Performance metric saved successfully', metric: newMetric });
    } catch (error) {
        console.error('Error saving performance metric:', error);
        res.status(500).json({ error: error.message });
    }
}

// Get performance metrics
async function getPerformanceMetrics(req, res) {
    try {
        const { interviewSessionId, userId } = req.query;
        let whereClause = {};

        if (interviewSessionId) whereClause.interviewSessionId = interviewSessionId;
        if (userId) whereClause.userId = userId;

        const metrics = await PerformanceMetric.findAll({
            where: whereClause,
            include: [InterviewSession, User]
        });

        res.status(200).json(metrics);
    } catch (error) {
        console.error('Error fetching performance metrics:', error);
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    savePerformanceMetric,
    getPerformanceMetrics,
    saveMetricInternal
};
