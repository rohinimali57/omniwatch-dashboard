import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ChartWidget.css';

const ChartWidget = ({ title, data, dataKey, color = '#2f81f7', badge, footer }) => {
    return (
        <div className="chart-widget card">
            <div className="widget-header">
                <h3 className="chart-title">{title}</h3>
                {badge && <span className="badge-tag line-tag">{badge}</span>}
            </div>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                                <stop offset="95%" stopColor={color} stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis 
                            dataKey="time" 
                            stroke="#8b949e" 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                        />
                        <YAxis 
                            stroke="#8b949e" 
                            fontSize={10} 
                            tickLine={false} 
                            axisLine={false} 
                            tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e0', borderRadius: '4px' }}
                            itemStyle={{ color: '#1a202c' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey={dataKey} 
                            stroke={color} 
                            fillOpacity={1} 
                            fill={`url(#color${dataKey})`} 
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            {footer && <div className="widget-footer">{footer}</div>}
        </div>
    );
};

export default ChartWidget;
