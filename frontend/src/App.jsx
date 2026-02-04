import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/analyzer" element={<Dashboard />} />
                {/* Redirect old routes */}
                <Route path="/login" element={<Navigate to="/analyzer" replace />} />
                <Route path="/signup" element={<Navigate to="/analyzer" replace />} />
                <Route path="/dashboard" element={<Navigate to="/analyzer" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
