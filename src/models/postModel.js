// src/models/userModel.js
const createUserTable = () => {
    return new Promise((resolve, reject) => {
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT UNIQUE
        )`, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
};