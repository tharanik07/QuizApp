const express = require('express');
const router = express.Router();
const participantController = require('../controller/participantcontroller');

router.post('/addparticipant', participantController.createParticipant);

module.exports = router;