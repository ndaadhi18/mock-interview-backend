const express = require('express');
const router = express.Router();
const behavioralInterviewController = require('../controllers/behavioralInterviewController');
const { auth } = require('../middleware/auth');

// Route to get a behavioral interview prompt
router.post('/prompt', auth, behavioralInterviewController.getBehavioralPrompt);

// Route to evaluate a behavioral interview answer
router.post('/evaluate', auth, behavioralInterviewController.evaluateAnswer);

module.exports = router;
