const mongoose = require('mongoose');

// Asset Schema
const assetSchema = new mongoose.Schema({
    assetId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String, enum: ['Energy', 'Water', 'DG Set', 'Compressor', 'Fire Hydrant'], required: true },
    location: {
        lat: Number,
        lng: Number
    },
    status: { type: String, enum: ['Online', 'Offline'], default: 'Offline' },
    lastSeen: { type: Date, default: Date.now }
});

// Sensor Data Schema
const sensorDataSchema = new mongoose.Schema({
    assetId: { type: String, required: true, index: true },
    timestamp: { type: Date, default: Date.now },
    temperature: Number,
    pressure: Number,
    energy: Number,
    water: Number,
    status: String
});

// Rule Schema
const ruleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    assetId: { type: String, required: true },
    parameter: { type: String, required: true }, // e.g., 'temperature'
    operator: { type: String, enum: ['>', '<', '==', '>=' , '<='], required: true },
    threshold: { type: Number, required: true },
    active: { type: Boolean, default: true }
});

// Alert Schema
const alertSchema = new mongoose.Schema({
    assetId: { type: String, required: true },
    ruleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Rule' },
    message: String,
    severity: { type: String, enum: ['Critical', 'Warning', 'Info'], default: 'Info' },
    timestamp: { type: Date, default: Date.now },
    resolved: { type: Boolean, default: false }
});

const Asset = mongoose.model('Asset', assetSchema);
const SensorData = mongoose.model('SensorData', sensorDataSchema);
const Rule = mongoose.model('Rule', ruleSchema);
const Alert = mongoose.model('Alert', alertSchema);

module.exports = { Asset, SensorData, Rule, Alert };
