import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import './EnergyPage.css';

const EnergyPage = () => {
    // Sample bar chart data based on screenshot
    const barData = [
        { day: 'Mon', value: 4800 },
        { day: 'Tue', value: 5000 },
        { day: 'Wed', value: 4900 },
        { day: 'Thu', value: 5000 },
        { day: 'Fri', value: 4900 },
        { day: 'Sat', value: 2500 },
        { day: 'Sun', value: 1500 },
    ];

    const tableData = [
        { meter: 'Main Incomer MSEDCL', kw: '285', kwh: '2,289', status: 'OK' },
        { meter: 'Unit-3 Production Shop', kw: '186', kwh: '1,488', status: 'OK' },
        { meter: 'Compressor-1', kw: '47', kwh: '376', status: 'OK' },
        { meter: 'Compressor-2', kw: '44', kwh: '352', status: 'OK' },
        { meter: 'Bystronic-320', kw: '52', kwh: '416', status: 'OK' },
        { meter: 'Laser 3030', kw: '68', kwh: '544', status: 'High' },
        { meter: 'TC-5000 R1', kw: '38', kwh: '304', status: 'OK' },
        { meter: 'Unit-1 Mixer Shop', kw: '63', kwh: '504', status: 'OK' },
    ];

    return (
        <div className="energy-page">
            <div className="energy-banner">
                <strong>Energy Dashboard</strong> — Uses KPI (live kW), Line Chart (hourly trend), Bar Chart (daily comparison by unit), and Table (all meters). 29 existing meters are ready now. 21 new meter points will automatically appear in Table once assets are created in OmniWatch Dashboard.
            </div>

            <div className="section-divider">
                <span>KPI — EXISTING METER HIGHLIGHTS</span>
            </div>

            <div className="energy-kpi-grid">
                <div className="energy-kpi-card">
                    <div className="energy-kpi-header">
                        <span className="energy-kpi-title">Main Incomer MSEDCL</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="energy-kpi-value">285 <span>kW</span></div>
                    <div className="energy-kpi-subtitle">Live</div>
                    <div className="energy-kpi-trend energy-trend-up">↑ 3.2%</div>
                </div>

                <div className="energy-kpi-card">
                    <div className="energy-kpi-header">
                        <span className="energy-kpi-title">Unit-3 Production Shop</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="energy-kpi-value">186 <span>kW</span></div>
                    <div className="energy-kpi-subtitle">Live</div>
                    <div className="energy-kpi-trend energy-trend-down">↓ 5.1%</div>
                </div>

                <div className="energy-kpi-card">
                    <div className="energy-kpi-header">
                        <span className="energy-kpi-title">TC-5000 R1-R6 (Total)</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="energy-kpi-value">198 <span>kW</span></div>
                    <div className="energy-kpi-subtitle">6 furnaces</div>
                    <div className="energy-kpi-trend energy-trend-neutral">— Stable</div>
                </div>

                <div className="energy-kpi-card">
                    <div className="energy-kpi-header">
                        <span className="energy-kpi-title">Bystronic + LVD (Total)</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="energy-kpi-value">118 <span>kW</span></div>
                    <div className="energy-kpi-subtitle">5 machines</div>
                    <div className="energy-kpi-trend energy-trend-down">↓ 2.4%</div>
                </div>
            </div>

            <div className="section-divider">
                <span>BAR CHART — DAILY KWH COMPARISON</span>
            </div>

            <div className="energy-content-row">
                <div className="energy-chart-container">
                    <div className="energy-widget-header">
                        <span className="energy-widget-title">Total Plant kWh — Last 7 Days</span>
                        <span className="badge-tag bar-tag">BAR CHART</span>
                    </div>
                    <div className="energy-widget-body">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis 
                                    dataKey="day" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fontSize: 10, fill: '#718096' }} 
                                />
                                <YAxis 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fontSize: 10, fill: '#718096' }} 
                                    domain={[0, 'dataMax']}
                                />
                                <Bar dataKey="value" fill="#bfdbfe" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="energy-widget-footer">
                        Needs Store data points + a When-Then rule to sum daily kWh for bar chart display.
                    </div>
                </div>

                <div className="energy-table-container">
                    <div className="energy-widget-header">
                        <span className="energy-widget-title">All Energy Meters — Live Readings</span>
                        <span className="badge-tag table-tag">TABLE</span>
                    </div>
                    <div className="energy-widget-body" style={{ padding: 0 }}>
                        <table className="energy-table">
                            <thead>
                                <tr>
                                    <th>METER</th>
                                    <th>KW LIVE</th>
                                    <th>KWH TODAY</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((row, idx) => (
                                    <tr key={idx}>
                                        <td>{row.meter}</td>
                                        <td>{row.kw}</td>
                                        <td>{row.kwh}</td>
                                        <td>
                                            <span className={row.status === 'OK' ? 'status-ok' : 'status-high'}>
                                                {row.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="energy-widget-footer">
                        Table widget — add all energy assets, select kW + kWh attributes as columns. Status via threshold rule.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnergyPage;
