import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import MainNavbar from './components/layout/MainNavbar';
import InsightsSubmenu from './components/layout/InsightsSubmenu';
import { SocketProvider } from './hooks/useSocket';
import OverviewPage from './pages/OverviewPage';
import MapPage from './pages/MapPage';
import AssetsPage from './pages/AssetsPage';
import RulesPage from './pages/RulesPage';
import EnergyPage from './pages/EnergyPage';
import WaterPage from './pages/WaterPage';
import DGSetsPage from './pages/DGSetsPage';
import CompressorsPage from './pages/CompressorsPage';
import FireHydrantsPage from './pages/FireHydrantsPage';
import GuidePage from './pages/GuidePage';
import './App.css';

// Placeholder Pages
const placeholder = (name) => <div style={{ padding: '2rem' }}><h1>{name} Page</h1><p>Work in progress...</p></div>;

const AppContent = () => {
    const location = useLocation();
    const showSubmenu = location.pathname.startsWith('/insights');

    return (
        <div className="app-container">
            <MainNavbar />
            {showSubmenu && <InsightsSubmenu />}
            <main className="main-content">
                <Routes>
                    <Route path="/map" element={<MapPage />} />
                    <Route path="/assets" element={<AssetsPage />} />
                    <Route path="/rules" element={<RulesPage />} />
                    <Route path="/insights" element={<Navigate to="/insights/overview" />} />
                    <Route path="/insights/overview" element={<OverviewPage />} />
                    <Route path="/insights/energy" element={<EnergyPage />} />
                    <Route path="/insights/water" element={<WaterPage />} />
                    <Route path="/insights/dgsets" element={<DGSetsPage />} />
                    <Route path="/insights/compressors" element={<CompressorsPage />} />
                    <Route path="/insights/firehydrants" element={<FireHydrantsPage />} />
                    <Route path="/insights/guide" element={<GuidePage />} />
                    <Route path="/" element={<Navigate to="/insights/overview" />} />
                </Routes>
            </main>
        </div>
    );
};

function App() {
    return (
        <SocketProvider>
            <Router>
                <AppContent />
            </Router>
        </SocketProvider>
    );
}

export default App;
