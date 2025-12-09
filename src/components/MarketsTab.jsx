import React, { useState, useEffect } from 'react';

function MarketsTab() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const markets = [
    {
      name: 'New York Stock Exchange',
      code: 'NYSE',
      timezone: 'America/New_York',
      open: '09:30',
      close: '16:00',
      country: 'United States',
      position: { top: '43%', left: '28%' }
    },
    {
      name: 'NASDAQ',
      code: 'NASDAQ',
      timezone: 'America/New_York',
      open: '09:30',
      close: '16:00',
      country: 'United States',
      position: { top: '43%', left: '20%' }
    },
    {
      name: 'Toronto Stock Exchange',
      code: 'TSX',
      timezone: 'America/Toronto',
      open: '09:30',
      close: '16:00',
      country: 'Canada',
      position: { top: '36%', left: '21%' }
    },
    {
      name: 'London Stock Exchange',
      code: 'LSE',
      timezone: 'Europe/London',
      open: '08:00',
      close: '16:30',
      country: 'United Kingdom',
      position: { top: '39%', left: '46.7%' }
    },
    {
      name: 'Euronext Paris',
      code: 'EPA',
      timezone: 'Europe/Paris',
      open: '09:00',
      close: '17:30',
      country: 'France',
      position: { top: '43%', left: '47%' }
    },
    {
      name: 'Deutsche Börse',
      code: 'FRA',
      timezone: 'Europe/Berlin',
      open: '09:00',
      close: '17:30',
      country: 'Germany',
      position: { top: '41%', left: '49%' }
    },
    {
      name: 'Tokyo Stock Exchange',
      code: 'JPX',
      timezone: 'Asia/Tokyo',
      open: '09:00',
      close: '15:00',
      country: 'Japan',
      position: { top: '50%', left: '80%' }
    },
    {
      name: 'Hong Kong Stock Exchange',
      code: 'HKEX',
      timezone: 'Asia/Hong_Kong',
      open: '09:30',
      close: '16:00',
      country: 'Hong Kong',
      position: { top: '56%', left: '74%' }
    },
    {
      name: 'Shanghai Stock Exchange',
      code: 'SSE',
      timezone: 'Asia/Shanghai',
      open: '09:30',
      close: '15:00',
      country: 'China',
      position: { top: '51%', left: '76%' }
    },
    {
      name: 'Australian Securities Exchange',
      code: 'ASX',
      timezone: 'Australia/Sydney',
      open: '10:00',
      close: '16:00',
      country: 'Australia',
      position: { top: '80%', left: '83%' }
    },
    {
      name: 'Bombay Stock Exchange',
      code: 'BSE',
      timezone: 'Asia/Kolkata',
      open: '09:15',
      close: '15:30',
      country: 'India',
      position: { top: '60%', left: '65%' }
    },
    {
      name: 'Singapore Exchange',
      code: 'SGX',
      timezone: 'Asia/Singapore',
      open: '09:00',
      close: '17:00',
      country: 'Singapore',
      position: { top: '66%', left: '72%' }
    },
    {
      name: 'São Paulo Stock Exchange',
      code: 'BVMF',
      timezone: 'America/Sao_Paulo',
      open: '10:00',
      close: '17:00',
      country: 'Brazil',
      position: { top: '62%', left: '30%' }
    }
  ];

  const getMarketTime = (timezone) => {
    return new Date(currentTime.toLocaleString('en-US', { timeZone: timezone }));
  };

  const isMarketOpen = (market) => {
    const marketTime = getMarketTime(market.timezone);
    const day = marketTime.getDay();
    
    // Weekend check
    if (day === 0 || day === 6) return false;
    
    const currentMinutes = marketTime.getHours() * 60 + marketTime.getMinutes();
    const [openHour, openMin] = market.open.split(':').map(Number);
    const [closeHour, closeMin] = market.close.split(':').map(Number);
    const openMinutes = openHour * 60 + openMin;
    const closeMinutes = closeHour * 60 + closeMin;
    
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  };

  const formatMarketTime = (timezone) => {
    return getMarketTime(timezone).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const openMarkets = markets.filter(m => isMarketOpen(m));
  const closedMarkets = markets.filter(m => !isMarketOpen(m));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="panel p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Global Markets</h2>
            <p className="text-text-secondary">Live market status across major exchanges</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-accent-cyan">
              {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-sm text-text-muted">
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="stat-label">Markets Open</div>
          <div className="stat-value text-status-success">{openMarkets.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Markets Closed</div>
          <div className="stat-value text-status-error">{closedMarkets.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Markets</div>
          <div className="stat-value">{markets.length}</div>
        </div>
      </div>

      {/* World Map */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">World Market Status</h3>
        <div className="relative w-full bg-primary-darker rounded-lg overflow-hidden border border-primary-border">
          {/* World map background image */}
          <img 
            src="/worldmap.png" 
            alt="World Map" 
            className="w-full h-auto opacity-40"
          />

          {/* Market indicators */}
          {markets.map((market, index) => {
            const isOpen = isMarketOpen(market);
            return (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ top: market.position.top, left: market.position.left }}
              >
                {/* Pulse animation for open markets */}
                {isOpen && (
                  <div className="absolute inset-0 animate-ping">
                    <div className="w-4 h-4 rounded-full bg-status-success opacity-75"></div>
                  </div>
                )}
                
                {/* Market dot */}
                <div className={`w-4 h-4 rounded-full border-2 ${
                  isOpen 
                    ? 'bg-status-success border-status-success shadow-glow-cyan' 
                    : 'bg-status-error border-status-error'
                }`}>
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div className="panel p-3 whitespace-nowrap shadow-2xl border-2 border-accent-cyan">
                    <div className="font-bold text-text-primary mb-1">{market.name}</div>
                    <div className="text-xs text-text-secondary mb-1">{market.country}</div>
                    <div className="text-xs space-y-1">
                      <div className="flex justify-between gap-3">
                        <span className="text-text-muted">Status:</span>
                        <span className={isOpen ? 'text-status-success font-semibold' : 'text-status-error font-semibold'}>
                          {isOpen ? '🟢 Open' : '🔴 Closed'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-text-muted">Local Time:</span>
                        <span className="text-text-primary font-medium">{formatMarketTime(market.timezone)}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-text-muted">Hours:</span>
                        <span className="text-text-primary">{market.open} - {market.close}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-status-success"></div>
            <span className="text-text-secondary">Open</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-status-error"></div>
            <span className="text-text-secondary">Closed</span>
          </div>
          <div className="text-text-muted">• Hover over markers for details</div>
        </div>
      </div>

      {/* Market Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Open Markets */}
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="text-status-success">🟢</span>
            Currently Open ({openMarkets.length})
          </h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {openMarkets.length === 0 ? (
              <p className="text-text-muted text-sm text-center py-4">No markets are currently open</p>
            ) : (
              openMarkets.map((market, index) => (
                <div key={index} className="bg-primary-darker p-3 rounded border border-primary-border hover:border-status-success transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-text-primary">{market.name}</div>
                      <div className="text-xs text-text-secondary">{market.country} • {market.code}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-accent-cyan">{formatMarketTime(market.timezone)}</div>
                      <div className="text-xs text-text-muted">{market.open} - {market.close}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Closed Markets */}
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="text-status-error">🔴</span>
            Currently Closed ({closedMarkets.length})
          </h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {closedMarkets.length === 0 ? (
              <p className="text-text-muted text-sm text-center py-4">All markets are currently open</p>
            ) : (
              closedMarkets.map((market, index) => (
                <div key={index} className="bg-primary-darker p-3 rounded border border-primary-border opacity-60 hover:opacity-100 transition-opacity">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-text-primary">{market.name}</div>
                      <div className="text-xs text-text-secondary">{market.country} • {market.code}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-text-muted">{formatMarketTime(market.timezone)}</div>
                      <div className="text-xs text-text-muted">{market.open} - {market.close}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarketsTab;
