const express = require('express');
const router = express.Router();
const interviewSessionController = require('../controllers/interviewSessionController');

// Create a new interview session
router.post('/', interviewSessionController.createInterviewSession);

// Get all interview sessions
router.get('/', interviewSessionController.getAllInterviewSessions);

// Get a single interview session by ID
router.get('/:id', interviewSessionController.getInterviewSessionById);

// Update an interview session by ID
router.put('/:id', interviewSessionController.updateInterviewSession);

// Delete an interview session by ID
router.delete('/:id', interviewSessionController.deleteInterviewSession);

// Complete an interview session and save performance metrics
router.post('/:id/complete', interviewSessionController.completeInterviewSession);

module.exports = router;
