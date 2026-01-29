// Analysis routes
const express = require('express');
const router = express.Router();
const codeController = require('../controllers/codeController');
const { verifyToken } = require('../middleware/auth');

// Get analysis results
router.get('/results/:submissionId', verifyToken, codeController.getAnalysisResults);

// Analyze code
router.post('/analyze/:submissionId', verifyToken, codeController.analyzeCode);

// Get all results for user
router.get('/', verifyToken, codeController.getUserAnalysisResults);

module.exports = router;
