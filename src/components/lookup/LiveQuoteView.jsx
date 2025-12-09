import React from 'react';

function LiveQuoteView({ data, symbol }) {
  const quote = data?.quote;

  if (!quote) {
    return (
      <div className="text-center py-8 text-text-muted">
        <p>No quote data available</p>
      </div>
    );
  }

  const formatNumber = (num) => {
    if (!num && num !== 0) return 'N/A';
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  const formatCurrency = (num, currency = 'USD') => {
    if (!num && num !== 0) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
  };

  const formatLargeNumber = (num) => {
    if (!num && num !== 0) return 'N/A';
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    return formatCurrency(num);
  };

  const priceChange = quote.regularMarketChange || 0;
  const priceChangePercent = quote.regularMarketChangePercent || 0;
  const isPositive = priceChange >= 0;

  return (
    <div className="space-y-6">
      {/* Price Card */}
      <div className="bg-primary-darker rounded-lg p-6 border-2 border-accent-cyan">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-3xl font-bold text-text-primary mb-1">
              {quote.symbol || symbol}
            </h3>
            <p className="text-text-secondary">{quote.longName || quote.shortName || 'N/A'}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-text-primary mb-1">
              {formatCurrency(quote.regularMarketPrice, quote.currency)}
            </div>
            <div className={`text-lg font-semibold ${isPositive ? 'text-status-success' : 'text-status-error'}`}>
              {isPositive ? '▲' : '▼'} {formatCurrency(Math.abs(priceChange), quote.currency)} ({priceChangePercent.toFixed(2)}%)
            </div>
          </div>
        </div>
        <div className="mt-4 text-xs text-text-muted">
          Market: {quote.marketState || 'N/A'} • Exchange: {quote.fullExchangeName || quote.exchange || 'N/A'}
        </div>
      </div>

      {/* Key Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-label">Open</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatCurrency(quote.regularMarketOpen, quote.currency)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Previous Close</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatCurrency(quote.regularMarketPreviousClose, quote.currency)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Day Range</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatCurrency(quote.regularMarketDayLow, quote.currency)} - {formatCurrency(quote.regularMarketDayHigh, quote.currency)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">52 Week Range</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatCurrency(quote.fiftyTwoWeekLow, quote.currency)} - {formatCurrency(quote.fiftyTwoWeekHigh, quote.currency)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Volume</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatNumber(quote.regularMarketVolume)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Volume</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatNumber(quote.averageDailyVolume3Month || quote.averageDailyVolume10Day)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Market Cap</div>
          <div className="text-lg font-semibold text-text-primary">
            {formatLargeNumber(quote.marketCap)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">P/E Ratio</div>
          <div className="text-lg font-semibold text-text-primary">
            {quote.trailingPE ? formatNumber(quote.trailingPE) : 'N/A'}
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="panel p-4">
        <h4 className="text-sm font-semibold text-text-secondary mb-3">Additional Information</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-text-muted">EPS (TTM):</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.epsTrailingTwelveMonths ? formatCurrency(quote.epsTrailingTwelveMonths, quote.currency) : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-text-muted">Dividend Yield:</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.trailingAnnualDividendYield ? `${(quote.trailingAnnualDividendYield * 100).toFixed(2)}%` : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-text-muted">Beta:</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.beta ? formatNumber(quote.beta) : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-text-muted">Shares Outstanding:</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.sharesOutstanding ? formatNumber(quote.sharesOutstanding) : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-text-muted">Currency:</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.currency || 'USD'}
            </span>
          </div>
          <div>
            <span className="text-text-muted">Quote Type:</span>
            <span className="ml-2 text-text-primary font-medium">
              {quote.quoteType || 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveQuoteView;
