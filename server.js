const express = require('express');
const userModel = require('./models/userModel');
const app = express();
const PORT = 3000;

app.use(express.json());

// This route allows you to see users in your browser
app.get('/users', async (req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});