import React from 'react';
import { NavLink } from 'react-router-dom';
import { Map, Box, Settings, BarChart2, Bell } from 'lucide-react';
import './MainNavbar.css';

const MainNavbar = () => {
    return (
        <nav className="main-navbar">
            <div className="nav-logo">
                <Box size={24} color="#ffffff" />
                <span>OmniWatch Dashboard</span>
            </div>
            <div className="nav-links">
                <NavLink to="/map" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Map size={18} color="#4ade80" /> Map
                </NavLink>
                <NavLink to="/assets" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Box size={18} color="#fb923c" /> Assets
                </NavLink>
                <NavLink to="/rules" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Settings size={18} color="#c084fc" /> Rules
                </NavLink>
                <NavLink to="/insights" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <BarChart2 size={18} color="#38bdf8" /> Insights
                </NavLink>
            </div>
            <div className="nav-actions">
                <Bell size={20} className="nav-icon" />
                <div className="user-profile">
                    <span>Admin</span>
                </div>
            </div>
        </nav>
    );
};

export default MainNavbar;
