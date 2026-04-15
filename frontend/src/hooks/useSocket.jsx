import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [sensorData, setSensorData] = useState({});
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.on('sensorUpdate', (data) => {
            setSensorData(prev => ({ ...prev, [data.assetId]: data }));
        });

        newSocket.on('newAlert', (alert) => {
            setAlerts(prev => [alert, ...prev].slice(0, 50));
        });

        return () => newSocket.close();
    }, []);

    return (
        <SocketContext.Provider value={{ socket, sensorData, alerts }}>
            {children}
        </SocketContext.Provider>
    );
};
