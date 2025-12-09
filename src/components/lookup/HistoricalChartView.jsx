import React, { useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function HistoricalChartView({ data, symbol }) {
  const history = data?.history;

  const chartData = useMemo(() => {
    if (!history || !Array.isArray(history)) return [];
    
    return history
      .filter(item => item.date && item.close)
      .map(item => ({
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        timestamp: new Date(item.date).getTime(),
        close: item.close,
        open: item.open,
        high: item.high,
        low: item.low,
        volume: item.volume,
      }))
      .sort((a, b) => a.timestamp - b.timestamp);
  }, [history]);

  if (!history || history.length === 0) {
    return (
      <div className="text-center py-8 text-text-muted">
        <p>No historical data available</p>
      </div>
    );
  }

  const latestPrice = chartData[chartData.length - 1]?.close || 0;
  const oldestPrice = chartData[0]?.close || 0;
  const priceChange = latestPrice - oldestPrice;
  const priceChangePercent = ((priceChange / oldestPrice) * 100).toFixed(2);
  const isPositive = priceChange >= 0;

  const formatNumber = (num) => {
    if (!num && num !== 0) return 'N/A';
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="panel p-3 text-sm">
          <p className="text-text-secondary mb-2">{data.date}</p>
          <div className="space-y-1">
            <p className="text-text-primary"><span className="text-text-muted">Open:</span> <span className="font-semibold">${formatNumber(data.open)}</span></p>
            <p className="text-text-primary"><span className="text-text-muted">High:</span> <span className="font-semibold">${formatNumber(data.high)}</span></p>
            <p className="text-text-primary"><span className="text-text-muted">Low:</span> <span className="font-semibold">${formatNumber(data.low)}</span></p>
            <p className="text-text-primary"><span className="text-text-muted">Close:</span> <span className="font-semibold">${formatNumber(data.close)}</span></p>
            <p className="text-text-primary"><span className="text-text-muted">Volume:</span> <span className="font-semibold">{formatNumber(data.volume)}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Calculate statistics
  const allPrices = chartData.map(d => d.close);
  const maxPrice = Math.max(...allPrices);
  const minPrice = Math.min(...allPrices);
  const avgPrice = allPrices.reduce((a, b) => a + b, 0) / allPrices.length;
  const allVolumes = chartData.map(d => d.volume || 0);
  const avgVolume = allVolumes.reduce((a, b) => a + b, 0) / allVolumes.length;

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="stat-label">Period Return</div>
          <div className={`text-lg font-semibold ${isPositive ? 'text-status-success' : 'text-status-error'}`}>
            {isPositive ? '▲' : '▼'} {priceChangePercent}%
          </div>
          <div className="text-xs text-text-muted mt-1">
            ${formatNumber(Math.abs(priceChange))}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">High</div>
          <div className="text-lg font-semibold text-text-primary">
            ${formatNumber(maxPrice)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Low</div>
          <div className="text-lg font-semibold text-text-primary">
            ${formatNumber(minPrice)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average</div>
          <div className="text-lg font-semibold text-text-primary">
            ${formatNumber(avgPrice)}
          </div>
        </div>
      </div>

      {/* Price Chart */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Price History - {symbol}
        </h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d1ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00d1ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
              <XAxis 
                dataKey="date" 
                stroke="#64748b"
                tick={{ fill: '#64748b', fontSize: 12 }}
                interval="preserveStartEnd"
              />
              <YAxis 
                stroke="#64748b"
                tick={{ fill: '#64748b', fontSize: 12 }}
                domain={['auto', 'auto']}
                tickFormatter={(value) => `$${value.toFixed(2)}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="close"
                stroke="#00d1ff"
                strokeWidth={2}
                fill="url(#colorPrice)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Volume Chart */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Volume History
        </h3>
        <div className="mb-2 text-sm">
          <span className="text-text-muted">Average Volume:</span>
          <span className="ml-2 text-text-primary font-semibold">{formatNumber(avgVolume)}</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0077ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0077ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
              <XAxis 
                dataKey="date" 
                stroke="#64748b"
                tick={{ fill: '#64748b', fontSize: 12 }}
                interval="preserveStartEnd"
              />
              <YAxis 
                stroke="#64748b"
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => {
                  if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
                  if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
                  if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
                  return value;
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#0077ff"
                strokeWidth={2}
                fill="url(#colorVolume)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Historical Data</h3>
        <div className="overflow-x-auto max-h-96 overflow-y-auto">
          <table className="data-grid">
            <thead className="sticky top-0">
              <tr>
                <th>Date</th>
                <th className="text-right">Open</th>
                <th className="text-right">High</th>
                <th className="text-right">Low</th>
                <th className="text-right">Close</th>
                <th className="text-right">Volume</th>
              </tr>
            </thead>
            <tbody>
              {chartData.slice().reverse().map((item, index) => (
                <tr key={index}>
                  <td className="font-medium">{item.date}</td>
                  <td className="text-right">${formatNumber(item.open)}</td>
                  <td className="text-right">${formatNumber(item.high)}</td>
                  <td className="text-right">${formatNumber(item.low)}</td>
                  <td className="text-right font-semibold">${formatNumber(item.close)}</td>
                  <td className="text-right">{formatNumber(item.volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 text-xs text-text-muted text-center">
          Showing {chartData.length} data points
        </div>
      </div>
    </div>
  );
}

export default HistoricalChartView;
