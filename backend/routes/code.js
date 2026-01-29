// Code submission routes
const express = require('express');
const router = express.Router();
const codeController = require('../controllers/codeController');
const { verifyToken } = require('../middleware/auth');

// Submit code for analysis
router.post('/submit', verifyToken, codeController.submitCode);

// Get code submissions
router.get('/', verifyToken, codeController.getSubmissions);

// Get specific submission
router.get('/:id', verifyToken, codeController.getSubmissionById);

// Update submission
router.put('/:id', verifyToken, codeController.updateSubmission);

// Delete submission
router.delete('/:id', verifyToken, codeController.deleteSubmission);

module.exports = router;
