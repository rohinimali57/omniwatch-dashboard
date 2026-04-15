import React from 'react';
import './FireHydrantsPage.css';

const FireHydrantsPage = () => {
    const tableData = [
        { attribute: 'Line Pressure', warning: '< 3 bar', critical: '< 2 bar', action: 'Push + Email' },
        { attribute: 'Diesel Level', warning: '< 40%', critical: '< 20%', action: 'Push + Email' },
        { attribute: 'Water Tank Level', warning: '< 50%', critical: '< 30%', action: 'Push + Email' },
        { attribute: 'Battery Voltage', warning: '< 11.5V', critical: '< 10.5V', action: 'Push + Email' },
        { attribute: 'Jockey Pump Trips', warning: '> 5/day', critical: '> 10/day', action: 'Email + Log' },
    ];

    return (
        <div className="firehydrants-page">
            <div className="firehydrants-banner">
                <div className="firehydrants-banner-icon"></div>
                <span><strong>Fire Hydrant — All 5 sensors are new installations.</strong> Once sensors are installed and connected, configure alarm rules in OmniWatch Dashboard's <strong>Rules page</strong> (When-Then rules) to push notifications on critical readings. Uses <strong>Attribute widget</strong> for live status and <strong>Gauge</strong> for visual thresholds.</span>
            </div>

            <div className="firehydrants-top-row">
                <div className="firehydrants-card">
                    <div className="firehydrants-card-header">
                        <span className="firehydrants-card-title">Fire System — All Attributes</span>
                        <span className="badge-tag attr-tag">ATTRIBUTE</span>
                    </div>
                    <div className="firehydrants-card-body">
                        <div className="attr-list">
                            <div className="attr-row">
                                <span className="attr-label">Line Pressure</span>
                                <span className="attr-value">— <span className="attr-unit">bar</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Diesel Level (Pump)</span>
                                <span className="attr-value">— <span className="attr-unit">%</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Water Tank Level</span>
                                <span className="attr-value">— <span className="attr-unit">%</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Engine Battery</span>
                                <span className="attr-value">— <span className="attr-unit">V</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Jockey Pump Trips</span>
                                <span className="attr-value">— <span className="attr-unit">count/day</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="firehydrants-card">
                    <div className="firehydrants-card-header">
                        <span className="firehydrants-card-title">Alert Thresholds — configure in OmniWatch Dashboard Rules</span>
                        <span className="badge-tag table-tag">TABLE</span>
                    </div>
                    <div className="firehydrants-card-body" style={{ padding: 0 }}>
                        <table className="firehydrants-table">
                            <thead>
                                <tr>
                                    <th>ATTRIBUTE</th>
                                    <th>WARNING</th>
                                    <th>CRITICAL</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((row, idx) => (
                                    <tr key={idx}>
                                        <td>{row.attribute}</td>
                                        <td>{row.warning}</td>
                                        <td>{row.critical}</td>
                                        <td>{row.action}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="firehydrants-card-footer">
                        Configured via OmniWatch Dashboard <strong>Rules page</strong> — When-Then rules → Notification action (push/email/webhook).
                    </div>
                </div>
            </div>

            <div className="firehydrants-gauges-grid">
                <div className="firehydrants-card">
                    <div className="firehydrants-card-header">
                        <span className="firehydrants-card-title">Line Pressure</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="firehydrants-card-body">
                        <div className="firehydrants-gauge-visual">
                            <div className="firehydrants-gauge-arc-wrapper">
                                <div className="firehydrants-gauge-arc-background"></div>
                                <div className="firehydrants-gauge-percentage">Pending</div>
                            </div>
                            <div className="firehydrants-gauge-labels">
                                <span className="firehydrants-gauge-threshold-text">Critical &lt;2 bar</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="firehydrants-card">
                    <div className="firehydrants-card-header">
                        <span className="firehydrants-card-title">Water Tank Level</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="firehydrants-card-body">
                        <div className="firehydrants-gauge-visual">
                            <div className="firehydrants-gauge-arc-wrapper">
                                <div className="firehydrants-gauge-arc-background"></div>
                                <div className="firehydrants-gauge-percentage">Pending</div>
                            </div>
                            <div className="firehydrants-gauge-labels">
                                <span className="firehydrants-gauge-threshold-text">Critical &lt;30%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="firehydrants-card">
                    <div className="firehydrants-card-header">
                        <span className="firehydrants-card-title">Pump Diesel Level</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="firehydrants-card-body">
                        <div className="firehydrants-gauge-visual">
                            <div className="firehydrants-gauge-arc-wrapper">
                                <div className="firehydrants-gauge-arc-background"></div>
                                <div className="firehydrants-gauge-percentage">Pending</div>
                            </div>
                            <div className="firehydrants-gauge-labels">
                                <span className="firehydrants-gauge-threshold-text">Critical &lt;20%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FireHydrantsPage;
