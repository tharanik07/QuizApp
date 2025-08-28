const express = require('express');
const router = express.Router();
const leaderboardcontroller = require('../controller/leaderboardcontroller');

router.post('/addleaderboard', leaderboardcontroller.addleaderBoard);

module.exports = router;