import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import LinkShortenerForm from './components/LinkShortenerForm';
import AdPage from './components/AdPage';

function App() {
    return (
        <Router>
            <div>
                <h1>RocoLinks</h1>
                <Routes>
                    <Route path="/" element={<LinkShortenerForm />} />
                    <Route path="/:shortCode" element={<AdPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
