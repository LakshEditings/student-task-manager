const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Routes
// USE MEMORY ROUTES instead of Mongo
const memoryRoutes = require('./routes/memoryRoutes');
app.use('/api/tasks', memoryRoutes);

app.get('/', (req, res) => {
    res.send('Student Task Manager API (Offline Mode) is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (Offline Memory Mode)`);
    console.log(`WARNING: Data will be lost when server restarts.`);
});
