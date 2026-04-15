import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import './KPIWidget.css';

const KPIWidget = ({ title, value, unit, trend, icon: Icon, color = '#2f81f7', status = 'online' }) => {
    const isPositive = trend > 0;

    return (
        <div className="kpi-widget card">
            <div className="kpi-header">
                <div className="kpi-icon-container" style={{ backgroundColor: `${color}20`, color }}>
                    {Icon ? <Icon size={20} /> : <Activity size={20} />}
                </div>
                <div className="kpi-status">
                    <span className={`status-dot status-${status}`}></span>
                    {status.toUpperCase()}
                </div>
            </div>
            <div className="kpi-body">
                <span className="kpi-title">{title}</span>
                <div className="kpi-value-container">
                    <h2 className="kpi-value">{value} <span className="kpi-unit">{unit}</span></h2>
                </div>
                <div className={`kpi-trend ${isPositive ? 'trend-up' : 'trend-down'}`}>
                    {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    <span>{Math.abs(trend)}% vs yesterday</span>
                </div>
            </div>
            <div className="kpi-mini-chart">
                 {/* Mini trend line would go here */}
                 <div className="mini-bar-container">
                    {[0.4, 0.6, 0.8, 0.5, 0.9, 0.7, 1.0].map((h, i) => (
                        <div key={i} className="mini-bar" style={{ height: `${h * 20}px`, backgroundColor: color }}></div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default KPIWidget;
