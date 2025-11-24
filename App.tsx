import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SchoolProfile from './pages/SchoolProfile';
import PancaWaluya from './pages/PancaWaluya';
import AdminDashboard from './pages/AdminDashboard';
import GeminiAssistant from './components/GeminiAssistant';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-slate-800">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<SchoolProfile />} />
            <Route path="/panca-waluya" element={<PancaWaluya />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <GeminiAssistant />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
