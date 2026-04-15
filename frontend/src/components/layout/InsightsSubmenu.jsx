import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Zap, Droplet, Battery, Wind, Shield, HelpCircle } from 'lucide-react';
import './InsightsSubmenu.css';

const InsightsSubmenu = () => {
    return (
        <div className="insights-submenu">
            <div className="submenu-links">
                <NavLink to="/insights/overview" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <LayoutDashboard size={16} color="#4f46e5" /> Overview
                </NavLink>
                <NavLink to="/insights/energy" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <Zap size={16} color="#eab308" /> Energy
                </NavLink>
                <NavLink to="/insights/water" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <Droplet size={16} color="#3b82f6" /> Water
                </NavLink>
                <NavLink to="/insights/dgsets" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <Battery size={16} color="#22c55e" /> DG Sets
                </NavLink>
                <NavLink to="/insights/compressors" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <Wind size={16} color="#06b6d4" /> Compressors
                </NavLink>
                <NavLink to="/insights/firehydrants" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <Shield size={16} color="#ef4444" /> Fire Hydrants
                </NavLink>
                <NavLink to="/insights/guide" className={({ isActive }) => isActive ? 'sub-item active' : 'sub-item'}>
                    <HelpCircle size={16} color="#f59e0b" /> Widget Guide
                </NavLink>
            </div>
        </div>
    );
};

export default InsightsSubmenu;
