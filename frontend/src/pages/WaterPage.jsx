import React from 'react';
import './WaterPage.css';

const WaterPage = () => {
    const tableData = [
        { meter: 'DG Borewell', flow: '12.4', rate: '1.55', status: 'OK' },
        { meter: 'Parankuti Borewell', flow: '9.8', rate: '1.22', status: 'OK' },
        { meter: 'Factory Building', flow: '7.2', rate: '0.90', status: 'OK' },
        { meter: 'Mixer Hydro Testing', flow: '9.4', rate: '1.18', status: 'High' },
        { meter: 'STP Outlet', flow: '9.6', rate: '1.20', status: 'OK' },
        { meter: 'ETP Outlet', flow: '6.4', rate: '0.80', status: 'OK' },
        { meter: 'Kitchen + Canteen', flow: '1.8', rate: '0.22', status: 'OK' },
    ];

    return (
        <div className="water-page">
            <div className="water-banner">
                <strong>Water Dashboard</strong> — Uses KPI (flow totals), Line Chart (trend), Gauge (tank level — needs new sensor), Table (all flow meters). 16 existing flow meters ready now.
            </div>

            <div className="section-divider">
                <span>KPI — EXISTING FLOW METERS</span>
            </div>

            <div className="water-kpi-grid">
                <div className="water-kpi-card">
                    <div className="water-kpi-header">
                        <span className="water-kpi-title">DG Borewell</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="water-kpi-value">12.4 <span>kL</span></div>
                    <div className="water-kpi-subtitle">Today total</div>
                    <div className="water-kpi-trend water-trend-yellow">— Normal</div>
                </div>

                <div className="water-kpi-card">
                    <div className="water-kpi-header">
                        <span className="water-kpi-title">Mixer Hydro Testing</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="water-kpi-value">9.4 <span>kL</span></div>
                    <div className="water-kpi-subtitle">Today total</div>
                    <div className="water-kpi-trend water-trend-red">↑ 8% vs avg</div>
                </div>

                <div className="water-kpi-card">
                    <div className="water-kpi-header">
                        <span className="water-kpi-title">STP Outlet</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="water-kpi-value">1.2 <span>kL/h</span></div>
                    <div className="water-kpi-subtitle">Current flow rate</div>
                    <div className="water-kpi-trend water-trend-green">↓ Normal</div>
                </div>

                <div className="water-kpi-card">
                    <div className="water-kpi-header">
                        <span className="water-kpi-title">ETP Outlet</span>
                        <span className="badge-tag kpi-tag">KPI</span>
                    </div>
                    <div className="water-kpi-value">0.8 <span>kL/h</span></div>
                    <div className="water-kpi-subtitle">Current flow rate</div>
                    <div className="water-kpi-trend water-trend-green">↓ Compliant</div>
                </div>
            </div>

            <div className="section-divider">
                <span>GAUGE (NEW SENSOR) + TABLE (EXISTING)</span>
            </div>

            <div className="water-content-row">
                <div className="water-gauge-container">
                    <div className="water-widget-header">
                        <span className="water-widget-title">Main Tank Level</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="water-widget-body">
                        <div className="gauge-visual">
                            <div className="gauge-arc-wrapper">
                                <div className="gauge-arc-background"></div>
                                <div className="gauge-arc-value at-82"></div>
                                <div className="gauge-percentage">82%</div>
                            </div>
                            <div className="gauge-labels">
                                <span className="gauge-threshold-text">Warn &lt;30% · Critical &lt;15%</span>
                                <span className="gauge-warning-text">⚠️ Needs new level sensor</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="water-table-container">
                    <div className="water-widget-header">
                        <span className="water-widget-title">All Water Meters — Today's Readings</span>
                        <span className="badge-tag table-tag">TABLE</span>
                    </div>
                    <div className="water-widget-body" style={{ padding: 0 }}>
                        <table className="water-table">
                            <thead>
                                <tr>
                                    <th>METER</th>
                                    <th>FLOW TODAY (KL)</th>
                                    <th>RATE (KL/H)</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((row, idx) => (
                                    <tr key={idx}>
                                        <td>{row.meter}</td>
                                        <td>{row.flow}</td>
                                        <td>{row.rate}</td>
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
                </div>
            </div>
        </div>
    );
};

export default WaterPage;
