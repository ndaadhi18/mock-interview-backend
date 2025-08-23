const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');

// Register a new user
router.post('/register', userController.register);

// User login
router.post('/login', userController.login);

// Get all users (Admin or Professor only)
router.get('/', auth, authorize(['admin', 'professor']), userController.getAllUsers);

// Get a single user by ID
router.get('/:id', auth, userController.getUserById);

// Update a user by ID
router.put('/:id', auth, userController.updateUser);

// Delete a user by ID (Admin only)
router.delete('/:id', auth, authorize(['admin']), userController.deleteUser);

module.exports = router;
