const db = require('./db');

exports.addleaderBoard = async (test_id,participant_id,score,rank) => {
    const [result] = await db.query(
        `INSERT INTO leaderboard (test_id, participant_id, score, rank) VALUES (?, ?, ?, ?)`,
        [test_id, participant_id, score, rank]
    );
    return result;
}

exports.getLeaderboardByTestId = async (test_id) => {
    const [rows] = await db.query(
        `SELECT * FROM leaderboard WHERE test_id = ? ORDER BY rank`,
        [test_id]
    );
    return rows;
}   
