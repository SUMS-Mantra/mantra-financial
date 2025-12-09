import React from 'react';

function FinancialsView({ data, symbol }) {
  const financials = data?.financials?.financialData;
  const earnings = data?.earnings?.earnings;
  const earningsHistory = data?.earnings?.earningsHistory;
  const recommendations = data?.recommendations?.recommendationTrend;

  const formatNumber = (num) => {
    if (!num && num !== 0) return 'N/A';
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  const formatCurrency = (num) => {
    if (!num && num !== 0) return 'N/A';
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    return `$${formatNumber(num)}`;
  };

  const hasData = financials || earnings || recommendations;

  if (!hasData) {
    return (
      <div className="text-center py-8 text-text-muted">
        <p>No financial data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Financial Health Overview */}
      {financials && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Financial Health</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {financials.totalRevenue && (
              <div className="stat-card">
                <div className="stat-label">Total Revenue</div>
                <div className="text-lg font-semibold text-text-primary">
                  {formatCurrency(financials.totalRevenue)}
                </div>
              </div>
            )}
            {financials.totalCash && (
              <div className="stat-card">
                <div className="stat-label">Total Cash</div>
                <div className="text-lg font-semibold text-text-primary">
                  {formatCurrency(financials.totalCash)}
                </div>
              </div>
            )}
            {financials.totalDebt && (
              <div className="stat-card">
                <div className="stat-label">Total Debt</div>
                <div className="text-lg font-semibold text-text-primary">
                  {formatCurrency(financials.totalDebt)}
                </div>
              </div>
            )}
            {financials.freeCashflow && (
              <div className="stat-card">
                <div className="stat-label">Free Cash Flow</div>
                <div className="text-lg font-semibold text-text-primary">
                  {formatCurrency(financials.freeCashflow)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Key Financial Metrics */}
      {financials && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Key Financial Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            {financials.revenuePerShare && (
              <div>
                <span className="text-text-muted">Revenue Per Share:</span>
                <span className="ml-2 text-text-primary font-medium">
                  ${formatNumber(financials.revenuePerShare)}
                </span>
              </div>
            )}
            {financials.returnOnAssets && (
              <div>
                <span className="text-text-muted">Return on Assets:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.returnOnAssets * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.returnOnEquity && (
              <div>
                <span className="text-text-muted">Return on Equity:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.returnOnEquity * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.grossProfits && (
              <div>
                <span className="text-text-muted">Gross Profits:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {formatCurrency(financials.grossProfits)}
                </span>
              </div>
            )}
            {financials.grossMargins && (
              <div>
                <span className="text-text-muted">Gross Margin:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.grossMargins * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.operatingMargins && (
              <div>
                <span className="text-text-muted">Operating Margin:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.operatingMargins * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.profitMargins && (
              <div>
                <span className="text-text-muted">Profit Margin:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.profitMargins * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.ebitda && (
              <div>
                <span className="text-text-muted">EBITDA:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {formatCurrency(financials.ebitda)}
                </span>
              </div>
            )}
            {financials.ebitdaMargins && (
              <div>
                <span className="text-text-muted">EBITDA Margin:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {(financials.ebitdaMargins * 100).toFixed(2)}%
                </span>
              </div>
            )}
            {financials.currentRatio && (
              <div>
                <span className="text-text-muted">Current Ratio:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {formatNumber(financials.currentRatio)}
                </span>
              </div>
            )}
            {financials.quickRatio && (
              <div>
                <span className="text-text-muted">Quick Ratio:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {formatNumber(financials.quickRatio)}
                </span>
              </div>
            )}
            {financials.debtToEquity && (
              <div>
                <span className="text-text-muted">Debt to Equity:</span>
                <span className="ml-2 text-text-primary font-medium">
                  {formatNumber(financials.debtToEquity)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Earnings History */}
      {earningsHistory?.history && earningsHistory.history.length > 0 && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Earnings History</h3>
          <div className="overflow-x-auto">
            <table className="data-grid">
              <thead>
                <tr>
                  <th>Quarter</th>
                  <th className="text-right">EPS Est.</th>
                  <th className="text-right">EPS Actual</th>
                  <th className="text-right">Surprise</th>
                  <th className="text-right">Surprise %</th>
                </tr>
              </thead>
              <tbody>
                {earningsHistory.history.slice(0, 8).map((item, index) => {
                  const surprise = item.epsActual - item.epsEstimate;
                  const surprisePercent = ((surprise / item.epsEstimate) * 100).toFixed(2);
                  const isPositive = surprise >= 0;
                  
                  return (
                    <tr key={index}>
                      <td className="font-medium">
                        {new Date(item.quarter).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      </td>
                      <td className="text-right">${formatNumber(item.epsEstimate)}</td>
                      <td className="text-right font-semibold">${formatNumber(item.epsActual)}</td>
                      <td className={`text-right ${isPositive ? 'text-status-success' : 'text-status-error'}`}>
                        ${formatNumber(surprise)}
                      </td>
                      <td className={`text-right font-semibold ${isPositive ? 'text-status-success' : 'text-status-error'}`}>
                        {isPositive ? '+' : ''}{surprisePercent}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Analyst Recommendations */}
      {recommendations?.trend && recommendations.trend.length > 0 && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Analyst Recommendations</h3>
          <div className="overflow-x-auto">
            <table className="data-grid">
              <thead>
                <tr>
                  <th>Period</th>
                  <th className="text-right">Strong Buy</th>
                  <th className="text-right">Buy</th>
                  <th className="text-right">Hold</th>
                  <th className="text-right">Sell</th>
                  <th className="text-right">Strong Sell</th>
                </tr>
              </thead>
              <tbody>
                {recommendations.trend.slice(0, 4).map((item, index) => (
                  <tr key={index}>
                    <td className="font-medium">{item.period}</td>
                    <td className="text-right text-status-success font-semibold">{item.strongBuy || 0}</td>
                    <td className="text-right text-status-success">{item.buy || 0}</td>
                    <td className="text-right text-text-primary">{item.hold || 0}</td>
                    <td className="text-right text-status-error">{item.sell || 0}</td>
                    <td className="text-right text-status-error font-semibold">{item.strongSell || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Earnings Quarterly */}
      {earnings?.quarterly && earnings.quarterly.length > 0 && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quarterly Earnings</h3>
          <div className="overflow-x-auto">
            <table className="data-grid">
              <thead>
                <tr>
                  <th>Date</th>
                  <th className="text-right">Revenue</th>
                  <th className="text-right">Earnings</th>
                </tr>
              </thead>
              <tbody>
                {earnings.quarterly.slice(0, 8).map((item, index) => (
                  <tr key={index}>
                    <td className="font-medium">
                      {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="text-right">{formatCurrency(item.revenue)}</td>
                    <td className="text-right font-semibold">{formatCurrency(item.earnings)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default FinancialsView;
