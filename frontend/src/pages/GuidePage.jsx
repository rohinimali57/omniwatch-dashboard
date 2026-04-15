import React from 'react';
import './GuidePage.css';

const GuidePage = () => {
    const assignments = [
        { system: 'Energy', monitor: 'Current kW per meter', widgets: [{ label: 'KPI', type: 'kpi-tag' }], hardware: { label: '29 existing', type: 'status-green' }, notes: 'One KPI widget per key meter, or use Table for all 29' },
        { system: 'Energy', monitor: 'kWh historical trend', widgets: [{ label: 'LINE CHART', type: 'line-tag' }], hardware: { label: '29 existing', type: 'status-green' }, notes: 'Enable Store data points on each energy attribute' },
        { system: 'Energy', monitor: 'Daily kWh comparison', widgets: [{ label: 'BAR CHART', type: 'bar-tag' }], hardware: { label: '29 existing', type: 'status-green' }, notes: 'Needs a Rules rollup to aggregate daily kWh' },
        { system: 'Energy', monitor: 'All meters at a glance', widgets: [{ label: 'TABLE', type: 'table-tag' }], hardware: { label: '29 existing', type: 'status-green' }, notes: 'Single Table widget — select kW + kWh attributes' },
        { system: 'Energy', monitor: '21 new meter points', widgets: [{ label: 'KPI', type: 'kpi-tag' }, { label: 'TABLE', type: 'table-tag' }], hardware: { label: '21 new needed', type: 'status-yellow' }, notes: 'Auto-populate Table once assets created in OmniWatch Dashboard' },
        { system: 'Energy', monitor: 'Single-line diagram', widgets: [{ label: 'IMAGE', type: 'image-tag' }], hardware: { label: '29 existing', type: 'status-green' }, notes: 'Upload SLD as image background, pin live kW labels' },
        { system: 'Water', monitor: 'Flow totals (kL)', widgets: [{ label: 'KPI', type: 'kpi-tag' }], hardware: { label: '16 existing', type: 'status-green' }, notes: 'Key meters: borewells, STP, ETP, hydro test' },
        { system: 'Water', monitor: 'All flow meters', widgets: [{ label: 'TABLE', type: 'table-tag' }], hardware: { label: '16 existing', type: 'status-green' }, notes: 'Table with flow rate + daily total columns' },
        { system: 'Water', monitor: 'Flow trend', widgets: [{ label: 'LINE CHART', type: 'line-tag' }], hardware: { label: '16 existing', type: 'status-green' }, notes: 'Needs Store data points on flow attributes' },
        { system: 'Water', monitor: 'Tank level %', widgets: [{ label: 'GAUGE', type: 'gauge-tag' }], hardware: { label: '1 new sensor', type: 'status-yellow' }, notes: 'Main tank level sensor — new installation' },
        { system: 'DG Set', monitor: 'Fuel, temp, output (DG-1&2)', widgets: [{ label: 'ATTRIBUTE', type: 'attribute-tag' }], hardware: { label: 'All 9 new', type: 'status-red' }, notes: 'Attribute widget groups all DG readings in one panel' },
        { system: 'DG Set', monitor: 'Fuel level % visual', widgets: [{ label: 'GAUGE', type: 'gauge-tag' }], hardware: { label: 'All 9 new', type: 'status-red' }, notes: 'Gauge with warn <30%, critical <15% thresholds' },
        { system: 'DG Set', monitor: 'Engine temp trend', widgets: [{ label: 'LINE CHART', type: 'line-tag' }], hardware: { label: 'All 9 new', type: 'status-red' }, notes: 'Line chart after temp sensor installed + data points stored' },
        { system: 'Compressor', monitor: 'Air consumption', widgets: [{ label: 'KPI', type: 'kpi-tag' }, { label: 'LINE CHART', type: 'line-tag' }], hardware: { label: 'Existing', type: 'status-green' }, notes: 'Ready now — existing air consumption meter' },
        { system: 'Compressor', monitor: 'Temperature Comp-1&2', widgets: [{ label: 'GAUGE', type: 'gauge-tag' }], hardware: { label: '2 new sensors', type: 'status-yellow' }, notes: 'High-temp alert when exceeds threshold' },
        { system: 'Fire Hydrant', monitor: 'Pressure, tank, diesel, battery', widgets: [{ label: 'ATTRIBUTE', type: 'attribute-tag' }], hardware: { label: 'All 5 new', type: 'status-red' }, notes: 'Attribute widget for all fire system values together' },
        { system: 'Fire Hydrant', monitor: 'Pressure & level visual', widgets: [{ label: 'GAUGE', type: 'gauge-tag' }], hardware: { label: 'All 5 new', type: 'status-red' }, notes: '3 gauges: pressure, water tank %, diesel %' },
        { system: 'All Systems', monitor: 'Asset locations', widgets: [{ label: 'MAP', type: 'map-tag' }], hardware: { label: 'All assets', type: 'status-green' }, notes: 'Add location attribute to each asset; color by status' },
    ];

    return (
        <div className="guide-page">
            <div className="guide-banner">
                This table maps every monitoring point in your scope to the correct official OmniWatch Dashboard widget. No custom widgets required — all 9 built-in widgets cover your full scope.
            </div>

            <div className="guide-card">
                <div className="guide-card-header">
                    <span className="guide-card-title">Widget Assignment — Full Scope</span>
                    <span className="badge-tag table-tag">TABLE</span>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table className="guide-table">
                        <thead>
                            <tr>
                                <th>SYSTEM</th>
                                <th>WHAT TO MONITOR</th>
                                <th>WIDGET</th>
                                <th>HARDWARE STATUS</th>
                                <th>NOTES</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assignments.map((row, idx) => (
                                <tr key={idx}>
                                    <td><strong className="system-text">{row.system}</strong></td>
                                    <td>{row.monitor}</td>
                                    <td>
                                        <div className="badge-group">
                                            {row.widgets.map((w, index) => (
                                                <React.Fragment key={index}>
                                                    {index > 0 && <span className="badge-plus">+</span>}
                                                    <span className={`badge-tag ${w.type}`}>{w.label}</span>
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge-tag ${row.hardware.type}`}>{row.hardware.label}</span>
                                    </td>
                                    <td>{row.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="status-divider">
                <span>WHAT'S AVAILABLE IMMEDIATELY VS. AFTER SENSOR INSTALLATION</span>
            </div>

            <div className="status-comparison-grid">
                <div className="status-card ready">
                    <h4>✅ Can build on OmniWatch Dashboard right now</h4>
                    <ul className="status-list ready-list">
                        <li><strong>⚡ 29 energy meters</strong> — KPI • Line Chart • Bar Chart • Table • Image widgets</li>
                        <li><strong>💧 16 water flow meters</strong> — KPI + Table + Line Chart widgets</li>
                        <li><strong>🌀 Air consumption</strong> (Comp 1&2 combined) — KPI + Line Chart</li>
                        <li><strong>🗺️ Map widget</strong> — all assets with location attribute pinned</li>
                        <li><strong>🖼️ Image widget</strong> — factory SLD / floor plan with live kW labels</li>
                    </ul>
                </div>

                <div className="status-card pending">
                    <h4>⚠️ Needs new sensor installation first</h4>
                    <ul className="status-list pending-list">
                        <li><strong>🔋 DG Set-1 & 2</strong> — 9 sensors → Attribute • Gauge • Line Chart</li>
                        <li><strong>🌡️ Compressor temp</strong> — 2 sensors → Gauge widget (warn/critical thresholds)
                        </li>
                        <li><strong>🔥 Fire Hydrant</strong> — 5 sensors → Attribute + Gauge (safety-critical, prioritise)</li>
                        <li><strong>💧 Main tank level</strong> — 1 sensor → Gauge widget</li>
                        <li><strong>⚡ 21 new energy meter points</strong> — KPI + Table widgets</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default GuidePage;
