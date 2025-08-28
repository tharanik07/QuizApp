const express = require('express');
const router = express.Router();   
const testController = require('../controller/testcontroller');

router.post('/addtest',testController.addTest);
router.get('/user/:userId', testController.getTestsByUserId);
router.get('/:testId/results', testController.getTestResults);

module.exports = router;
