const db = require('./db');

exports.createUser = async (name,email,password) => {
    const [result] = await db.query(
        `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
        [name,email,password]
    );
    return result;
}

exports.getUserByEmail = async (email) => {
    const [rows] = await db.query(
        `SELECT * FROM users WHERE email = ?`,
        [email]
    );
    return rows;
}




