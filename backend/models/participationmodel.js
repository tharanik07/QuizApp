const exp = require('constants');
const db = require('./db');

exports.createParticipation = async (participant_id,test_id,position) => {
    const [result] = await db.query(
        `INSERT INTO participations (participant_id,test_id,position) VALUES (?, ?, ?)`,
        [participant_id, test_id, position]     
    );
    return result;
}

exports.getParticipationById = async (id) => {
    const [rows] = await db.query(
        `SELECT * FROM participations WHERE id = ?`,
        [id]
    );
    return rows[0];
}

exports.getTestResults = async (testId) => {
    const [rows] = await db.query(
        `SELECT 
            p.id as participation_id,
            p.position,
            p.created_at,
            pt.name as participant_name,
            pt.hostname,
            ROW_NUMBER() OVER (ORDER BY p.position ASC) as rank
        FROM participations p
        JOIN participants pt ON p.participant_id = pt.id
        WHERE p.test_id = ?
        ORDER BY p.position ASC`,
        [testId]
    );
    return rows;
}

exports.getTestStats = async (testId) => {
    const [rows] = await db.query(
        `SELECT 
            COUNT(*) as total_participants,
            MIN(position) as best_position,
            MAX(position) as worst_position,
            AVG(position) as avg_position
        FROM participations 
        WHERE test_id = ?`,
        [testId]
    );
    return rows[0];
}

