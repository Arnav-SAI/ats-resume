const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyzeController');

router.post('/upload', analyzeController.uploadMiddleware, analyzeController.analyzeResume);

module.exports = router;
