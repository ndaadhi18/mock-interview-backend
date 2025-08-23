const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');
const { auth } = require('../middleware/auth');

// Route to generate and save questions
router.post('/generate', questionController.generateAndSaveQuestions);

module.exports = router;
