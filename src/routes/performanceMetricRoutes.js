const express = require('express');
const router = express.Router();
const performanceMetricController = require('../controllers/performanceMetricController');
const { auth } = require('../middleware/auth');

// Route to save a performance metric
router.post('/save', auth, performanceMetricController.savePerformanceMetric);

// Route to get performance metrics
router.get('/', auth, performanceMetricController.getPerformanceMetrics);

module.exports = router;
