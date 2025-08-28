const db = require('./db');

exports.createTest = async (name, user_id) => { 
    const [result] = await db.query(
        `INSERT INTO tests (name, user_id) VALUES (?, ?)`,
        [name, user_id]
    );
    return result;
}   

exports.getAllTests = async () => {
    const [rows] = await db.query(
        `SELECT * FROM tests`
    );
    return rows;
}

exports.getTestById = async (id) => {
    const [rows] = await db.query(
        `SELECT * FROM tests WHERE id = ?`,
        [id]
    );
    return rows;
}

exports.getTestsByUserId = async (userId) => {
    const [rows] = await db.query(
        `SELECT * FROM tests WHERE user_id = ? ORDER BY created_at DESC`,
        [userId]
    );
    return rows;
}