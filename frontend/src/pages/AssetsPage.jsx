import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSocket } from '../hooks/useSocket';
import { Search, Filter, ArrowUpRight } from 'lucide-react';
import './AssetsPage.css';

const AssetsPage = () => {
    const [assets, setAssets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const { sensorData } = useSocket();

    useEffect(() => {
        const fetchAssets = async () => {
            const res = await axios.get('http://localhost:5000/api/assets');
            setAssets(res.data);
        };
        fetchAssets();
    }, []);

    const filteredAssets = assets.filter(asset => 
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.assetId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="assets-page">
            <div className="assets-header glass">
                <div className="search-box">
                    <Search size={18} color="#8b949e" />
                    <input 
                        type="text" 
                        placeholder="Search assets by name or ID..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="filter-btn">
                    <Filter size={18} /> Filter
                </button>
            </div>

            <div className="assets-grid">
                {filteredAssets.map(asset => {
                    const data = sensorData[asset.assetId] || {};
                    return (
                        <div key={asset._id} className="asset-card card">
                            <div className="asset-card-header">
                                <span className="asset-id">{asset.assetId}</span>
                                <div className={`status-badge ${data.status === 'Online' ? 'online' : 'offline'}`}>
                                    {data.status || 'Offline'}
                                </div>
                            </div>
                            <div className="asset-card-body">
                                <h3>{asset.name}</h3>
                                <p className="asset-type">{asset.type}</p>
                                <div className="asset-params">
                                    <div className="param">
                                        <span className="param-label">TEMP</span>
                                        <span className="param-value">{data.temperature || '--'} °C</span>
                                    </div>
                                    <div className="param">
                                        <span className="param-label">PRESSURE</span>
                                        <span className="param-value">{data.pressure || '--'} bar</span>
                                    </div>
                                    <div className="param">
                                        <span className="param-label">ENERGY</span>
                                        <span className="param-value">{data.energy || '--'} kW</span>
                                    </div>
                                </div>
                            </div>
                            <div className="asset-card-footer">
                                <button className="view-details-btn">
                                    View Details <ArrowUpRight size={14} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AssetsPage;
