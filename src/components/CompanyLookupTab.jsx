import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LiveQuoteView from './lookup/LiveQuoteView';
import ProfileView from './lookup/ProfileView';
import HistoricalChartView from './lookup/HistoricalChartView';
import FinancialsView from './lookup/FinancialsView';

function CompanyLookupTab() {
  const [symbol, setSymbol] = useState('');
  const [searchSymbol, setSearchSymbol] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('quote');
  const [cacheStatus, setCacheStatus] = useState('live');

  const subTabs = [
    { id: 'quote', label: 'Live Quote', icon: '💹' },
    { id: 'profile', label: 'Profile', icon: '🏢' },
    { id: 'historical', label: 'Historical', icon: '📈' },
    { id: 'financials', label: 'Financials', icon: '💰' },
  ];

  const handleSearch = async () => {
    if (!symbol.trim()) {
      setError('Please enter a stock symbol');
      return;
    }

    setLoading(true);
    setError(null);
    setCacheStatus('live');

    try {
      const result = await window.yahooFinance.getAllData(symbol.toUpperCase());
      
      if (result.success) {
        setData(result.data);
        setSearchSymbol(symbol.toUpperCase());
        setActiveSubTab('quote');
      } else {
        setError(result.error || 'Failed to fetch data');
        setData(null);
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Search Section */}
      <div className="panel p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">Company Lookup</h2>
        
        <div className="flex gap-3">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            onKeyPress={handleKeyPress}
            placeholder="Enter stock symbol (e.g., AAPL, MSFT, TSLA)"
            className="input-field flex-1 text-lg"
            disabled={loading}
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="button-primary min-w-[120px]"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Loading...
              </span>
            ) : (
              'Search'
            )}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-status-error bg-opacity-10 border border-status-error rounded text-status-error">
            <span className="font-semibold">Error:</span> {error}
          </div>
        )}

        {searchSymbol && !error && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="text-text-secondary">Showing data for:</span>
              <span className="font-bold text-accent-cyan">{searchSymbol}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs ${
                cacheStatus === 'live' 
                  ? 'bg-status-success bg-opacity-10 text-status-success' 
                  : 'bg-status-warning bg-opacity-10 text-status-warning'
              }`}>
                {cacheStatus === 'live' ? '🟢 Live Data' : '🟡 Cached'}
              </span>
              {data?.fetchedAt && (
                <span className="text-text-muted">
                  Updated: {new Date(data.fetchedAt).toLocaleTimeString()}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Data Display with SubTabs */}
      {data && !error && (
        <div className="panel">
          {/* SubTab Navigation */}
          <div className="border-b border-primary-border px-6">
            <nav className="flex space-x-1 -mb-px">
              {subTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium transition-colors ${
                    activeSubTab === tab.id
                      ? 'text-accent-cyan border-b-2 border-accent-cyan'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* SubTab Content */}
          <div className="p-6">
            <motion.div
              key={activeSubTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeSubTab === 'quote' && <LiveQuoteView data={data} symbol={searchSymbol} />}
              {activeSubTab === 'profile' && <ProfileView data={data} symbol={searchSymbol} />}
              {activeSubTab === 'historical' && <HistoricalChartView data={data} symbol={searchSymbol} />}
              {activeSubTab === 'financials' && <FinancialsView data={data} symbol={searchSymbol} />}
            </motion.div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!data && !error && !loading && (
        <div className="panel p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">Search for a Company</h3>
          <p className="text-text-muted">
            Enter a stock symbol above to view comprehensive market data, company profile, historical charts, and financial information.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="text-xs text-text-muted">Popular symbols:</span>
            {['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA'].map((s) => (
              <button
                key={s}
                onClick={() => { setSymbol(s); }}
                className="text-xs px-2 py-1 bg-primary-darker border border-primary-border rounded hover:border-accent-cyan transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CompanyLookupTab;
