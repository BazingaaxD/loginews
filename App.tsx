import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Home';
import MarketData from './pages/MarketData';
import Careers from './pages/Careers';
import Events from './pages/Events';
import Assistant from './components/Assistant';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/market" element={<MarketData />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/events" element={<Events />} />
          {/* Fallback for other routes */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
      <Assistant />
    </Router>
  );
}

export default App;
