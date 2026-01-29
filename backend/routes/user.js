// User management routes
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');

// Get user profile
router.get('/profile', verifyToken, userController.getProfile);

// Update user profile
router.put('/profile', verifyToken, userController.updateProfile);

// Get all users (admin only)
router.get('/', verifyToken, userController.getAllUsers);

// Delete user
router.delete('/:id', verifyToken, userController.deleteUser);

module.exports = router;
