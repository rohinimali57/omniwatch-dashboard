import React from 'react';
import KPIWidget from '../components/dashboard/KPIWidget';
import ChartWidget from '../components/dashboard/ChartWidget';
import { useSocket } from '../hooks/useSocket';
import { Zap, Droplet, Wind, Battery, Info } from 'lucide-react';
import './OverviewPage.css';

const OverviewPage = () => {
    const { sensorData } = useSocket();

    // Sample data for charts with specific labels
    const chartData = [
        { time: '12AM', value: 240 },
        { time: '4AM', value: 300 },
        { time: '8AM', value: 450 },
        { time: '12PM', value: 380 },
        { time: '4PM', value: 520 },
        { time: '8PM', value: 410 },
    ];

    const getVal = (id, field, def) => sensorData[id]?.[field] || def;

    return (
        <div className="overview-page">
            <div className="summary-banner">
                 <div className="banner-content">
                    <strong>OmniWatch Dashboard — Insights</strong> — Built using only the <strong>9 official built-in widgets</strong>: KPI · Gauge · Line Chart · Bar Chart · Table · Attribute · Image · Map · Gateway. Every widget shown here maps directly to your scope sheet.
                 </div>
            </div>

            <div className="widget-guide-badges">
                <div className="guide-badge">
                    <span className="badge-tag kpi-tag">KPI</span>
                    <span className="badge-text">Current value + mini trend</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag gauge-tag">GAUGE</span>
                    <span className="badge-text">Value vs threshold</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag line-tag">LINE CHART</span>
                    <span className="badge-text">History / trends</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag bar-tag">BAR CHART</span>
                    <span className="badge-text">Daily comparisons</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag table-tag">TABLE</span>
                    <span className="badge-text">Multi-asset tabular view</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag attribute-tag">ATTRIBUTE</span>
                    <span className="badge-text">Live value + optional control</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag image-tag">IMAGE</span>
                    <span className="badge-text">Floor plan + live labels</span>
                </div>
                <div className="guide-badge">
                    <span className="badge-tag map-tag">MAP</span>
                    <span className="badge-text">Asset location map</span>
                </div>
            </div>

            <div className="kpi-grid">
                <KPIWidget 
                    title="Main Incomer MSBDCL" 
                    value={getVal('E001', 'energy', '285')} 
                    unit="kW" 
                    trend={3.2} 
                    icon={Zap} 
                    color="#2f81f7"
                />
                <KPIWidget 
                    title="Water Flow Today" 
                    value={getVal('W001', 'water', '38.4')} 
                    unit="kL" 
                    trend={-1.8} 
                    icon={Droplet} 
                    color="#238636"
                />
                <KPIWidget 
                    title="Air Consumption (Comp 1&2)" 
                    value={getVal('C001', 'pressure', '420')} 
                    unit="cfm" 
                    trend={1.2} 
                    icon={Wind} 
                    color="#d29922"
                    status="offline"
                />
                <KPIWidget 
                    title="Unit-3 Production Shop" 
                    value={getVal('D001', 'energy', '186')} 
                    unit="kW" 
                    trend={5.4} 
                    icon={Battery} 
                    color="#f85149"
                />
            </div>

            <div className="main-trend-row">
                <div className="chart-container-70">
                    <ChartWidget 
                        title="Main Incomer MSEDCL — Power Trend Today (kW)" 
                        data={chartData} 
                        dataKey="value" 
                        color="#2f81f7"
                        badge="LINE CHART"
                        footer={<>Requires <em>Store data points</em> configuration item enabled on the <strong>power</strong> attribute of Main Incomer asset.</>}
                    />
                </div>
                <div className="card gauge-container-30">
                    <div className="widget-header">
                        <h3 className="chart-title">Compressor System Pressure</h3>
                        <span className="badge-tag gauge-tag">GAUGE</span>
                    </div>
                    <div className="gauge-body">
                        <div className="gauge-mock">
                             <div className="gauge-arc"></div>
                             <div className="gauge-meta">
                                 <div className="gauge-value">{getVal('C001', 'pressure', '7.2')}</div>
                                 <div className="gauge-unit">bar</div>
                             </div>
                             <div className="gauge-limits">
                                 <span>0 bar</span>
                                 <span>10 bar</span>
                             </div>
                        </div>
                        <div className="gauge-thresholds">
                             <span>Warn: &lt;6.5 | Critical: &lt;5.0</span>
                        </div>
                        <div className="gauge-status positive">
                             <span>✓ Within threshold</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="section-divider">
                <span>IMAGE WIDGET + MAP WIDGET</span>
            </div>

            <div className="advanced-widgets-grid">
                <div className="card advanced-widget">
                    <div className="widget-header">
                        <h3 className="widget-title">Energy Single-Line Diagram — Live kW Labels</h3>
                        <span className="badge-tag image-tag">IMAGE</span>
                    </div>
                    <div className="diagram-container">
                        <div className="diagram-node node-main">
                             <div className="node-box blue-border">
                                 <strong>MSEDCL</strong>
                                 <span>Main Incomer</span>
                             </div>
                             <div className="live-label main-label">
                                 <span className="dot blue-dot"></span>
                                 <strong>{getVal('E001', 'energy', '285')} kW</strong>
                             </div>
                        </div>
                        <div className="diagram-line horizontal"></div>
                        <div className="diagram-branches">
                            <div className="branch">
                                <div className="branch-line"></div>
                                <div className="node-box green-border">
                                    <strong>Unit-3</strong>
                                    <span>Prod Shop</span>
                                </div>
                                <div className="live-label">
                                    <span className="dot green-dot"></span>
                                    <strong>{getVal('D001', 'energy', '186')} kW</strong>
                                </div>
                            </div>
                            <div className="branch">
                                <div className="branch-line"></div>
                                <div className="node-box orange-border">
                                    <strong>Unit-3</strong>
                                    <span>Prod Shop</span>
                                </div>
                                <div className="live-label">
                                    <span className="dot orange-dot"></span>
                                    <strong>91 kW</strong>
                                </div>
                            </div>
                            <div className="branch">
                                <div className="branch-line"></div>
                                <div className="node-box purple-border">
                                    <strong>TC-5000</strong>
                                    <span>R1–R6</span>
                                </div>
                                <div className="live-label">
                                    <span className="dot purple-dot"></span>
                                    <strong>198 kW</strong>
                                </div>
                            </div>
                        </div>
                        <div className="diagram-node node-standby">
                             <div className="node-box gold-border">
                                 <span>DG Set</span>
                             </div>
                             <div className="live-label standby-label">
                                 <span className="dot gold-dot"></span>
                                 <strong>Standby</strong>
                             </div>
                        </div>
                    </div>
                    <div className="widget-footer">
                        Upload your factory single-line diagram as background image → pin live attribute values (kW, status) at any position using Image widget.
                    </div>
                </div>

                <div className="card advanced-widget">
                    <div className="widget-header">
                        <h3 className="widget-title">Factory Asset Locations</h3>
                        <span className="badge-tag map-tag">MAP</span>
                    </div>
                    <div className="factory-map-container">
                         <div className="factory-grid">
                             <div className="factory-zone zone-active">
                                 <div className="zone-label">
                                     <span className="dot blue-dot"></span>
                                     <strong>⚡ {getVal('D001', 'energy', '186')}kW</strong>
                                 </div>
                                 <p>Unit-3 Prod Shop</p>
                             </div>
                             <div className="factory-zone zone-active">
                                 <div className="zone-label">
                                     <span className="dot green-dot"></span>
                                     <strong>💧 Flow OK</strong>
                                 </div>
                                 <p>Main Office + Compressors</p>
                             </div>
                             <div className="factory-zone zone-active">
                                 <div className="zone-label">
                                     <span className="dot orange-dot"></span>
                                     <strong>🌀 {getVal('C001', 'pressure', '420')}cfm</strong>
                                 </div>
                                 <p>Unit-1 Mixer Shop</p>
                             </div>
                             <div className="factory-zone zone-muted">
                                 <div className="zone-label">
                                     <span className="dot gray-dot"></span>
                                     <strong>🔋 No data</strong>
                                 </div>
                                 <p>Unit-2 Raw Material</p>
                             </div>
                         </div>
                    </div>
                    <div className="widget-footer">
                        Map widget — assets shown with location attribute. Color coding by attribute value (e.g. green=OK, red=alert) configurable via Manager UI Appearance settings.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OverviewPage;
