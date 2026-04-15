const { Asset, SensorData, Rule, Alert } = require('../models/Schema');

const simulateData = (io) => {
    setInterval(async () => {
        try {
            const assets = await Asset.find();
            if (assets.length === 0) {
                // Seed initial assets if none exist
                const initialAssets = [
                    { assetId: 'E001', name: 'Main Incomer MSBDCL', type: 'Energy', location: { lat: 18.5204, lng: 73.8567 } },
                    { assetId: 'W001', name: 'Water Flow Today', type: 'Water', location: { lat: 18.5205, lng: 73.8568 } },
                    { assetId: 'C001', name: 'Air Compressor 1&2', type: 'Compressor', location: { lat: 18.5206, lng: 73.8569 } },
                    { assetId: 'D001', name: 'Unit-3 Production Shop', type: 'DG Set', location: { lat: 18.5207, lng: 73.8570 } },
                    { assetId: 'F001', name: 'Fire Hydrant Level', type: 'Fire Hydrant', location: { lat: 18.5208, lng: 73.8571 } }
                ];
                await Asset.insertMany(initialAssets);
                console.log('Seeded initial assets');
                return;
            }

            for (const asset of assets) {
                const newData = {
                    assetId: asset.assetId,
                    timestamp: new Date(),
                    temperature: (Math.random() * 20 + 20).toFixed(2), // 20-40 C
                    pressure: (Math.random() * 5 + 5).toFixed(2), // 5-10 bar
                    energy: (Math.random() * 100 + 200).toFixed(2), // 200-300 kW
                    water: (Math.random() * 10 + 30).toFixed(2), // 30-40 kL
                    status: Math.random() > 0.1 ? 'Online' : 'Offline'
                };

                // Emit via socket.io
                io.emit('sensorUpdate', newData);

                // Save to DB periodically if needed, but for now just emit
                // Rules check
                const rules = await Rule.find({ assetId: asset.assetId, active: true });
                for (const rule of rules) {
                    const value = newData[rule.parameter];
                    let triggered = false;
                    switch (rule.operator) {
                        case '>': triggered = value > rule.threshold; break;
                        case '<': triggered = value < rule.threshold; break;
                        case '==': triggered = value == rule.threshold; break;
                    }

                    if (triggered) {
                        const alert = new Alert({
                            assetId: asset.assetId,
                            ruleId: rule._id,
                            message: `${asset.name} ${rule.parameter} is ${value}, threshold is ${rule.threshold}`,
                            severity: 'Warning'
                        });
                        await alert.save();
                        io.emit('newAlert', alert);
                    }
                }
            }
        } catch (err) {
            console.error('Simulation error:', err);
        }
    }, 1000);
};

module.exports = { simulateData };
