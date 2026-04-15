import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import './CompressorsPage.css';

const CompressorsPage = () => {
    // Mimicking the area chart slope from the image
    const chartData = [
        { time: '12AM', value: 390 },
        { time: '4AM', value: 410 },
        { time: '8AM', value: 430 },
        { time: '12PM', value: 400 },
        { time: '4PM', value: 370 },
        { time: '8PM', value: 350 },
    ];

    return (
        <div className="compressors-page">
            <div className="compressors-banner">
                <strong>Compressor Dashboard</strong> — Air consumption monitoring (existing, ready now). Two temperature sensors are new. KPI + Line Chart for air flow, Gauge for temperature.
            </div>

            <div className="compressors-top-grid">
                {/* KPI Card */}
                <div className="compressors-card">
                    <div className="compressors-card-header">
                        <span className="compressors-card-title">Air Consumption (Comp 1&2)</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="compressors-kpi-value">420 <span>cfm</span></div>
                    <div className="compressors-kpi-subtitle">Existing air meter — live now</div>
                    <div className="compressors-kpi-trend compressors-trend-yellow">— Stable</div>
                </div>

                {/* Gauge 1 */}
                <div className="compressors-card">
                    <div className="compressors-card-header">
                        <span className="compressors-card-title">Comp-1 Temperature</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="compressors-gauge-visual">
                        <div className="compressors-gauge-arc-wrapper">
                            <div className="compressors-gauge-arc-background"></div>
                            <div className="compressors-gauge-percentage">Pending</div>
                        </div>
                        <div className="compressors-gauge-labels">
                            <span className="compressors-gauge-warning-text">⚠️ New temp sensor required</span>
                        </div>
                    </div>
                </div>

                {/* Gauge 2 */}
                <div className="compressors-card">
                    <div className="compressors-card-header">
                        <span className="compressors-card-title">Comp-2 Temperature</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="compressors-gauge-visual">
                        <div className="compressors-gauge-arc-wrapper">
                            <div className="compressors-gauge-arc-background"></div>
                            <div className="compressors-gauge-percentage">Pending</div>
                        </div>
                        <div className="compressors-gauge-labels">
                            <span className="compressors-gauge-warning-text">⚠️ New temp sensor required</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Line Chart Section */}
            <div className="compressors-chart-card">
                <div className="compressors-chart-header">
                    <span className="compressors-chart-title">Air Consumption Trend — Last 24h (cfm)</span>
                    <span className="badge-tag line-tag">LINE CHART</span>
                </div>
                <div className="compressors-chart-body">
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ed8936" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#ed8936" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis 
                                dataKey="time" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fontSize: 11, fill: '#a0aec0' }} 
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fontSize: 11, fill: '#a0aec0' }} 
                                domain={[0, 500]}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="value" 
                                stroke="#ed8936" 
                                strokeWidth={2}
                                fillOpacity={1} 
                                fill="url(#colorValue)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="compressors-chart-footer">
                    Existing air consumption attribute — enable <em>Store data points</em> → Line Chart auto-populates with historical data.
                </div>
            </div>
        </div>
    );
};

export default CompressorsPage;
