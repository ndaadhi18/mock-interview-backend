const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { auth } = require('../middleware/auth');

// Route to get AI feedback on code
router.post('/code', auth, feedbackController.getCodeFeedback);

module.exports = router;
