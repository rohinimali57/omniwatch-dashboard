import React from 'react';
import './DGSetsPage.css';

const DGSetsPage = () => {
    return (
        <div className="dgsets-page">
            <div className="dgsets-banner">
                <strong>⚠️ DG Set Dashboard</strong> — All 9 sensors are new installations. Widgets are pre-configured. Once sensors are installed and linked as OmniWatch Dashboard assets (via MQTT/HTTP/Modbus agent), values will appear live. Uses Attribute widget for grouped live readout and Gauge for visual fuel/temp monitoring.
            </div>

            <div className="section-divider">
                <span>ATTRIBUTE WIDGET — DG-1 & DG-2 LIVE STATUS</span>
            </div>

            <div className="dgsets-attributes-grid">
                <div className="dgsets-card">
                    <div className="dgsets-card-header">
                        <span className="dgsets-card-title">DG Set-1 — All Attributes</span>
                        <span className="badge-tag attr-tag">ATTRIBUTE</span>
                    </div>
                    <div className="dgsets-card-body">
                        <div className="attr-list">
                            <div className="attr-row">
                                <span className="attr-label">Fuel Level</span>
                                <span className="attr-value">— <span className="attr-unit">%</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Energy Output</span>
                                <span className="attr-value">— <span className="attr-unit">kW</span></span>
                                <div className="attr-status"><span className="status-pending">Meter pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Diesel Flow Rate</span>
                                <span className="attr-value">— <span className="attr-unit">L/hr</span></span>
                                <div className="attr-status"><span className="status-pending">Meter pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Engine Temperature</span>
                                <span className="attr-value">— <span className="attr-unit">°C</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="dgsets-card-footer">
                        Attribute widget supports optional write-control (e.g., start/stop) if attribute has write permission set. Read-only for sensors.
                    </div>
                </div>

                <div className="dgsets-card">
                    <div className="dgsets-card-header">
                        <span className="dgsets-card-title">DG Set-2 + Forklift — All Attributes</span>
                        <span className="badge-tag attr-tag">ATTRIBUTE</span>
                    </div>
                    <div className="dgsets-card-body">
                        <div className="attr-list">
                            <div className="attr-row">
                                <span className="attr-label">Fuel Level</span>
                                <span className="attr-value">— <span className="attr-unit">%</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Energy Output</span>
                                <span className="attr-value">— <span className="attr-unit">kW</span></span>
                                <div className="attr-status"><span className="status-pending">Meter pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Diesel Flow Rate</span>
                                <span className="attr-value">— <span className="attr-unit">L/hr</span></span>
                                <div className="attr-status"><span className="status-pending">Meter pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Engine Temperature</span>
                                <span className="attr-value">— <span className="attr-unit">°C</span></span>
                                <div className="attr-status"><span className="status-pending">Sensor pending</span></div>
                            </div>
                            <div className="attr-row">
                                <span className="attr-label">Forklift Diesel Used</span>
                                <span className="attr-value">— <span className="attr-unit">L</span></span>
                                <div className="attr-status"><span className="status-pending">Meter pending</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section-divider">
                <span>GAUGE — FUEL & TEMPERATURE (POST-INSTALLATION)</span>
            </div>

            <div className="dgsets-gauges-grid">
                <div className="dgsets-card">
                    <div className="dgsets-card-header">
                        <span className="dgsets-card-title">DG-1 Fuel Level</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="dgsets-card-body">
                        <div className="dgsets-gauge-visual">
                            <div className="dgsets-gauge-arc-wrapper">
                                <div className="dgsets-gauge-arc-background"></div>
                                <div className="dgsets-gauge-percentage">Pending</div>
                            </div>
                            <div className="dgsets-gauge-labels">
                                <span className="dgsets-gauge-threshold-text">Warn &lt;30% · Critical &lt;15%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dgsets-card">
                    <div className="dgsets-card-header">
                        <span className="dgsets-card-title">DG-1 Engine Temp</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="dgsets-card-body">
                        <div className="dgsets-gauge-visual">
                            <div className="dgsets-gauge-arc-wrapper">
                                <div className="dgsets-gauge-arc-background"></div>
                                <div className="dgsets-gauge-percentage">Pending</div>
                            </div>
                            <div className="dgsets-gauge-labels">
                                <span className="dgsets-gauge-threshold-text">Warn &gt;85°C · Critical &gt;100°C</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dgsets-card">
                    <div className="dgsets-card-header">
                        <span className="dgsets-card-title">DG-2 Fuel Level</span>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="dgsets-card-body">
                        <div className="dgsets-gauge-visual">
                            <div className="dgsets-gauge-arc-wrapper">
                                <div className="dgsets-gauge-arc-background"></div>
                                <div className="dgsets-gauge-percentage">Pending</div>
                            </div>
                            <div className="dgsets-gauge-labels">
                                <span className="dgsets-gauge-threshold-text">Warn &lt;30% · Critical &lt;15%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DGSetsPage;
