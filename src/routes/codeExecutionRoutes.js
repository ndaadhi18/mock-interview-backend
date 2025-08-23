const express = require('express');
const router = express.Router();
const codeExecutionController = require('../controllers/codeExecutionController');
const { auth } = require('../middleware/auth');

// Route to execute code
router.post('/execute', codeExecutionController.runCode);

module.exports = router;
