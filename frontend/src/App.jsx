import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Sprout, Activity } from 'lucide-react';
import UploadSection from './components/UploadSection';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <nav className="bg-white shadow-sm sticky top-0 z-10 border-b border-nature-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-nature-100 flex items-center justify-center text-nature-600">
                  <Sprout size={24} />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-nature-600 to-nature-400 bg-clip-text text-transparent">
                  AI Plant Doctor
                </span>
              </Link>
              <div className="flex space-x-4">
                <Link to="/" className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-nature-600 hover:bg-nature-50 transition-colors">
                  <Activity size={18} />
                  <span>Diagnose</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<UploadSection />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
