import React from 'react';

function HomeTab() {
  const quickStats = [
    { label: 'Active Watchlist', value: '0', change: '+0%', trend: 'neutral' },
    { label: 'Market Status', value: 'Closed', change: 'NYSE', trend: 'neutral' },
    { label: 'Queries Today', value: '0', change: 'New', trend: 'up' },
    { label: 'Cache Size', value: '0 MB', change: 'Clean', trend: 'neutral' },
  ];

  const recentSearches = [];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="panel p-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Welcome to Mantra Financial
        </h2>
        <p className="text-text-secondary">
          Your intelligent market data platform powered by Yahoo Finance
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">{stat.value}</div>
            <div className={`text-xs mt-1 ${
              stat.trend === 'up' ? 'text-status-success' :
              stat.trend === 'down' ? 'text-status-error' :
              'text-text-muted'
            }`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-primary-darker rounded-lg p-4 border border-primary-border hover:border-accent-cyan transition-colors cursor-pointer">
            <div className="text-2xl mb-2">🔍</div>
            <h4 className="font-semibold text-text-primary mb-1">Search Companies</h4>
            <p className="text-sm text-text-muted">Look up stock data and analysis</p>
          </div>
          <div className="bg-primary-darker rounded-lg p-4 border border-primary-border hover:border-accent-cyan transition-colors cursor-pointer opacity-50">
            <div className="text-2xl mb-2">📊</div>
            <h4 className="font-semibold text-text-primary mb-1">Market Overview</h4>
            <p className="text-sm text-text-muted">Coming soon</p>
          </div>
          <div className="bg-primary-darker rounded-lg p-4 border border-primary-border hover:border-accent-cyan transition-colors cursor-pointer opacity-50">
            <div className="text-2xl mb-2">⭐</div>
            <h4 className="font-semibold text-text-primary mb-1">Watchlist</h4>
            <p className="text-sm text-text-muted">Coming soon</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Searches</h3>
        {recentSearches.length === 0 ? (
          <div className="text-center py-8 text-text-muted">
            <div className="text-4xl mb-2">📭</div>
            <p>No recent searches yet</p>
            <p className="text-sm mt-1">Start by looking up a company in the Company Lookup tab</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recentSearches.map((search, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-primary-darker rounded border border-primary-border hover:border-accent-cyan transition-colors cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-text-primary">{search.symbol}</div>
                  <div className="text-sm text-text-muted">{search.name}</div>
                </div>
                <div className="text-sm text-text-secondary">{search.timestamp}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="panel p-4">
          <h4 className="text-sm font-semibold text-text-secondary mb-2">Data Source</h4>
          <p className="text-text-primary">Yahoo Finance API v2</p>
          <p className="text-xs text-text-muted mt-1">Real-time market data</p>
        </div>
        <div className="panel p-4">
          <h4 className="text-sm font-semibold text-text-secondary mb-2">Cache Status</h4>
          <p className="text-text-primary">Active</p>
          <p className="text-xs text-text-muted mt-1">Reduces API calls and improves performance</p>
        </div>
      </div>
    </div>
  );
}

export default HomeTab;
