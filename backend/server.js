const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const { Asset, Rule, Alert, SensorData } = require('./models/Schema');
const { simulateData } = require('./utils/simulator');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sulzer_iot';
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// API Routes
app.get('/api/assets', async (req, res) => {
    const assets = await Asset.find();
    res.json(assets);
});

app.get('/api/alerts', async (req, res) => {
    const alerts = await Alert.find().sort({ timestamp: -1 }).limit(10);
    res.json(alerts);
});

app.get('/api/rules', async (req, res) => {
    const rules = await Rule.find();
    res.json(rules);
});

app.post('/api/rules', async (req, res) => {
    const rule = new Rule(req.body);
    await rule.save();
    res.status(201).json(rule);
});

// Socket.io
io.on('connection', (socket) => {
    console.log('New client connected', socket.id);
    socket.on('disconnect', () => console.log('Client disconnected'));
});

// Start Simulator
simulateData(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
