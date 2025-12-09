import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomeTab from './components/HomeTab';
import CompanyLookupTab from './components/CompanyLookupTab';
import MarketsTab from './components/MarketsTab';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'lookup', label: 'Company Lookup', icon: '🔍' },
    { id: 'markets', label: 'Markets', icon: '🌍' },
  ];

  return (
    <div className="min-h-screen bg-primary-dark flex flex-col">
      {/* Header */}
      <header className="bg-primary-panel border-b border-primary-border shadow-lg">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent-cyan rounded-lg flex items-center justify-center shadow-glow-cyan">
                <span className="text-primary-dark font-bold text-xl">M</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">Mantra Financial</h1>
                <p className="text-xs text-text-muted">Market Intelligence Platform</p>
              </div>
            </div>
            <div className="text-xs text-text-muted">
              {new Date().toLocaleString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <nav className="px-6 flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-button ${
                activeTab === tab.id ? 'tab-button-active' : ''
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'home' && <HomeTab />}
            {activeTab === 'lookup' && <CompanyLookupTab />}
            {activeTab === 'markets' && <MarketsTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
