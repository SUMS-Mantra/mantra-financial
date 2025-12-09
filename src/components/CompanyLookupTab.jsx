import React, { useState, useEffect, useRef } from 'react';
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
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    setShowSearchResults(false);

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

  const handleInputChange = async (value) => {
    setSymbol(value.toUpperCase());
    
    // If input is more than 1 character, search for companies
    if (value.trim().length > 1) {
      setSearchLoading(true);
      try {
        const result = await window.yahooFinance.search(value);
        if (result.success && result.data.length > 0) {
          setSearchResults(result.data);
          setShowSearchResults(true);
        } else {
          setSearchResults([]);
          setShowSearchResults(false);
        }
      } catch (err) {
        console.error('Search error:', err);
        setSearchResults([]);
        setShowSearchResults(false);
      } finally {
        setSearchLoading(false);
      }
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleSelectResult = (result) => {
    setSymbol(result.symbol);
    setShowSearchResults(false);
    setSearchResults([]);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Search Section */}
      <div className="panel p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">Company Lookup</h2>
        
        <div className="flex gap-3">
          <div ref={searchRef} className="flex-1 relative">
            <input
              type="text"
              value={symbol}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => searchResults.length > 0 && setShowSearchResults(true)}
              placeholder="Enter company name or symbol (e.g., Apple, AAPL, Kraken Robotics)"
              className="input-field w-full text-lg"
              disabled={loading}
            />
            {searchLoading && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg className="animate-spin h-5 w-5 text-accent-cyan" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
            )}
            
            {/* Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 panel max-h-96 overflow-y-auto z-50 shadow-2xl border-2 border-accent-cyan"
              >
                <div className="sticky top-0 bg-primary-panel px-3 py-2 border-b border-primary-border">
                  <div className="text-xs text-text-muted">
                    Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} • Click to select
                  </div>
                </div>
                {searchResults.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectResult(result)}
                    className="w-full text-left p-3 hover:bg-primary-darker transition-colors border-b border-primary-border last:border-b-0 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">
                          {result.symbol}
                        </div>
                        <div className="text-sm text-text-secondary line-clamp-1">{result.name}</div>
                      </div>
                      <div className="ml-3 text-right flex-shrink-0">
                        <div className="text-xs text-accent-cyan font-medium">{result.exchange}</div>
                        <div className="text-xs text-text-muted">{result.type}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
          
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
          <p className="text-text-muted mb-4">
            Search by company name or stock symbol from any exchange worldwide.
          </p>
          <p className="text-sm text-text-secondary mb-6">
            Examples: "Apple", "AAPL", "Kraken Robotics", "PNG.V", "0700.HK" (Tencent), "SAP.DE"
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <div className="text-xs text-text-muted mb-2">Popular US Stocks:</div>
              <div className="flex flex-wrap justify-center gap-2">
                {['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA'].map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSymbol(s); }}
                    className="text-xs px-3 py-1.5 bg-primary-darker border border-primary-border rounded hover:border-accent-cyan transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-text-muted mb-2">International Examples:</div>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { symbol: 'PNG.V', name: 'Kraken (TSX-V)' },
                  { symbol: '0700.HK', name: 'Tencent (HK)' },
                  { symbol: 'SAP.DE', name: 'SAP (Germany)' },
                  { symbol: 'TM', name: 'Toyota (US ADR)' }
                ].map((s) => (
                  <button
                    key={s.symbol}
                    onClick={() => { setSymbol(s.symbol); }}
                    className="text-xs px-3 py-1.5 bg-primary-darker border border-primary-border rounded hover:border-accent-cyan transition-colors"
                  >
                    {s.symbol}
                    <span className="text-text-muted ml-1">• {s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CompanyLookupTab;
