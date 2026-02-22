const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Define the absolute path
const dbDir = path.join(__dirname, '../data');
const dbPath = path.join(dbDir, 'database.sqlite');

// Explicitly check if the directory exists
if (!fs.existsSync(dbDir)) {
    console.error(`ERROR: The directory ${dbDir} does not exist!`);
    process.exit(1); // Stop the app
}

console.log(`Connecting to database at: ${dbPath}`);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('Connection error:', err.message);
    else console.log('Connected to the SQLite database.');
});

module.exports = db;