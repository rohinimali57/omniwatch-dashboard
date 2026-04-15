import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useSocket } from '../hooks/useSocket';
import axios from 'axios';
import L from 'leaflet';
import './MapPage.css';

// Fix Leaflet marker icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const MapPage = () => {
    const { sensorData } = useSocket();
    const [assets, setAssets] = useState([]);

    useEffect(() => {
        const fetchAssets = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/assets');
                setAssets(res.data);
            } catch (err) {
                console.error('Error fetching assets:', err);
            }
        };
        fetchAssets();
    }, []);

    const center = [18.5204, 73.8567]; // Default to Pune

    return (
        <div className="map-page">
            <div className="map-header glass">
                <h2>Asset Locations</h2>
                <div className="map-stats">
                    <span>Active Markers: {assets.length}</span>
                </div>
            </div>
            <div className="map-container-wrapper card">
                <MapContainer center={center} zoom={15} style={{ height: 'calc(100vh - 250px)', width: '100%', borderRadius: '8px' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {assets.map(asset => {
                        const liveData = sensorData[asset.assetId] || {};
                        return (
                            <Marker key={asset._id} position={[asset.location.lat, asset.location.lng]}>
                                <Popup>
                                    <div className="map-popup">
                                        <h3>{asset.name}</h3>
                                        <p><strong>ID:</strong> {asset.assetId}</p>
                                        <p><strong>Status:</strong> 
                                            <span className={`status-text ${liveData.status === 'Online' ? 'online' : 'offline'}`}>
                                                {liveData.status || 'Offline'}
                                            </span>
                                        </p>
                                        <hr />
                                        <div className="popup-data">
                                            {liveData.energy && <div>Energy: {liveData.energy} kW</div>}
                                            {liveData.water && <div>Water: {liveData.water} kL</div>}
                                            {liveData.pressure && <div>Pressure: {liveData.pressure} bar</div>}
                                            {liveData.temperature && <div>Temp: {liveData.temperature}°C</div>}
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        );
                    })}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapPage;
