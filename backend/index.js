const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const pool = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const analyzeRoutes = require('./src/routes/analyzeRoutes');

// Routes
app.use('/auth', authRoutes);
app.use('/analyze', analyzeRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'ATS + Human Resume Lab Backend is running' });
});

app.get('/health', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ status: 'ok', db: 'connected', time: result.rows[0].now });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', db: 'disconnected', error: err.message });
    }
});

// Initialize DB
const initDb = async () => {
    try {
        const sqlPath = path.join(__dirname, 'src', 'db', 'init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        await pool.query(sql);
        console.log('Database initialized');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    console.log(`Backend running on port ${PORT}`);
    await initDb();
});
