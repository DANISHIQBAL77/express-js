const db = require('../db');

module.exports = {
    createUserTable: () => {
        return new Promise((resolve, reject) => {
            // Note: Use 'db.run' for schema changes
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL,
                email TEXT UNIQUE
            )`, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    },
    addUser: (username, email) => {
        return new Promise((resolve, reject) => {
            db.run(`INSERT INTO users (username, email) VALUES (?, ?)`, [username, email], function(err) {
                if (err) reject(err);
                else resolve(this.lastID);
            });
        });
    }
};