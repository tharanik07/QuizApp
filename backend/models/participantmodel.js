const exp = require('constants');
const db = require('./db');

exports.createParticipant = async (name,hostname) => {
    const [result] = await db.query(
        `INSERT INTO participants (name, hostname) VALUES (?, ?)`,
        [name, hostname]
    );
    return result;
}

exports.getParticipantById = async (id) => {
    const [rows] = await db.query(
        `SELECT * FROM participants WHERE id = ?`,
        [id]
    );
    return rows[0];
}

