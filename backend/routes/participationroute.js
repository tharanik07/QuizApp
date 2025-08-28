const express = require('express');
const router = express.Router();
const participationController = require('../controller/participationcontroller');

router.post('/addparticipation', participationController.createParticipation);

module.exports = router;

