const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const initDB = require('./models/initDB');
const db = require('./models/db'); 

const userRoute = require('./routes/userRoute');
const testRoute = require('./routes/testroute');
const participantRoute = require('./routes/participantroute');
const participationRoute = require('./routes/participationroute');
const leaderboardRoute = require('./routes/leaderboardroute');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/user', userRoute);
app.use('/api/tests',testRoute);
app.use('/api/participation',participationRoute);
app.use('/api/participant',participantRoute);
app.use('/api/leaderboard',leaderboardRoute);

initDB();

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});