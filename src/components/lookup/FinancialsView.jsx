import React, { useState } from 'react';

function FinancialsView({ data, symbol }) {
  const financials = data?.financials?.financialData;
  const earnings = data?.earnings?.earnings;
  const earningsHistory = data?.earnings?.earningsHistory;
  const recommendations = data?.recommendations?.recommendationTrend;
  const [showExplanation, setShowExplanation] = useState(false);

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

  // Calculate Mantra Recommendation based on financial metrics
  const calculateMantraRecommendation = () => {
    if (!financials) return null;

    let score = 0;
    const factors = [];

    // Profitability Metrics (40 points)
    if (financials.profitMargins) {
      if (financials.profitMargins > 0.20) {
        score += 10;
        factors.push({ metric: 'Profit Margin', value: `${(financials.profitMargins * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Strong profitability > 20%' });
      } else if (financials.profitMargins > 0.10) {
        score += 5;
        factors.push({ metric: 'Profit Margin', value: `${(financials.profitMargins * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Moderate profitability 10-20%' });
      } else if (financials.profitMargins < 0) {
        score -= 10;
        factors.push({ metric: 'Profit Margin', value: `${(financials.profitMargins * 100).toFixed(2)}%`, impact: 'Negative', reason: 'Company is not profitable' });
      } else {
        factors.push({ metric: 'Profit Margin', value: `${(financials.profitMargins * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Low profitability < 10%' });
      }
    }

    if (financials.returnOnEquity) {
      if (financials.returnOnEquity > 0.15) {
        score += 10;
        factors.push({ metric: 'Return on Equity', value: `${(financials.returnOnEquity * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Excellent ROE > 15%' });
      } else if (financials.returnOnEquity > 0.10) {
        score += 5;
        factors.push({ metric: 'Return on Equity', value: `${(financials.returnOnEquity * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Good ROE 10-15%' });
      } else if (financials.returnOnEquity < 0) {
        score -= 10;
        factors.push({ metric: 'Return on Equity', value: `${(financials.returnOnEquity * 100).toFixed(2)}%`, impact: 'Negative', reason: 'Negative returns' });
      }
    }

    if (financials.operatingMargins) {
      if (financials.operatingMargins > 0.20) {
        score += 10;
        factors.push({ metric: 'Operating Margin', value: `${(financials.operatingMargins * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Strong operational efficiency > 20%' });
      } else if (financials.operatingMargins > 0.10) {
        score += 5;
        factors.push({ metric: 'Operating Margin', value: `${(financials.operatingMargins * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Moderate efficiency 10-20%' });
      } else if (financials.operatingMargins < 0) {
        score -= 10;
        factors.push({ metric: 'Operating Margin', value: `${(financials.operatingMargins * 100).toFixed(2)}%`, impact: 'Negative', reason: 'Operating losses' });
      }
    }

    if (financials.grossMargins) {
      if (financials.grossMargins > 0.50) {
        score += 10;
        factors.push({ metric: 'Gross Margin', value: `${(financials.grossMargins * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Exceptional gross margins > 50%' });
      } else if (financials.grossMargins > 0.30) {
        score += 5;
        factors.push({ metric: 'Gross Margin', value: `${(financials.grossMargins * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Healthy margins 30-50%' });
      }
    }

    // Financial Health (30 points)
    if (financials.currentRatio) {
      if (financials.currentRatio > 2.0) {
        score += 10;
        factors.push({ metric: 'Current Ratio', value: financials.currentRatio.toFixed(2), impact: 'Positive', reason: 'Strong liquidity > 2.0' });
      } else if (financials.currentRatio > 1.5) {
        score += 5;
        factors.push({ metric: 'Current Ratio', value: financials.currentRatio.toFixed(2), impact: 'Neutral', reason: 'Adequate liquidity 1.5-2.0' });
      } else if (financials.currentRatio < 1.0) {
        score -= 10;
        factors.push({ metric: 'Current Ratio', value: financials.currentRatio.toFixed(2), impact: 'Negative', reason: 'Liquidity concerns < 1.0' });
      }
    }

    if (financials.debtToEquity) {
      if (financials.debtToEquity < 0.5) {
        score += 10;
        factors.push({ metric: 'Debt to Equity', value: financials.debtToEquity.toFixed(2), impact: 'Positive', reason: 'Low debt burden < 0.5' });
      } else if (financials.debtToEquity < 1.5) {
        score += 5;
        factors.push({ metric: 'Debt to Equity', value: financials.debtToEquity.toFixed(2), impact: 'Neutral', reason: 'Moderate leverage 0.5-1.5' });
      } else if (financials.debtToEquity > 2.0) {
        score -= 10;
        factors.push({ metric: 'Debt to Equity', value: financials.debtToEquity.toFixed(2), impact: 'Negative', reason: 'High leverage risk > 2.0' });
      }
    }

    if (financials.freeCashflow && financials.freeCashflow > 0) {
      score += 10;
      factors.push({ metric: 'Free Cash Flow', value: formatCurrency(financials.freeCashflow), impact: 'Positive', reason: 'Positive cash generation' });
    } else if (financials.freeCashflow && financials.freeCashflow < 0) {
      score -= 10;
      factors.push({ metric: 'Free Cash Flow', value: formatCurrency(financials.freeCashflow), impact: 'Negative', reason: 'Negative cash flow' });
    }

    // Growth & Performance (30 points)
    if (financials.revenueGrowth) {
      if (financials.revenueGrowth > 0.20) {
        score += 15;
        factors.push({ metric: 'Revenue Growth', value: `${(financials.revenueGrowth * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Strong growth > 20%' });
      } else if (financials.revenueGrowth > 0.10) {
        score += 10;
        factors.push({ metric: 'Revenue Growth', value: `${(financials.revenueGrowth * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Good growth 10-20%' });
      } else if (financials.revenueGrowth < -0.05) {
        score -= 15;
        factors.push({ metric: 'Revenue Growth', value: `${(financials.revenueGrowth * 100).toFixed(2)}%`, impact: 'Negative', reason: 'Revenue declining' });
      } else if (financials.revenueGrowth < 0.05) {
        factors.push({ metric: 'Revenue Growth', value: `${(financials.revenueGrowth * 100).toFixed(2)}%`, impact: 'Neutral', reason: 'Stagnant growth' });
      }
    }

    if (financials.earningsGrowth) {
      if (financials.earningsGrowth > 0.20) {
        score += 15;
        factors.push({ metric: 'Earnings Growth', value: `${(financials.earningsGrowth * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Strong earnings growth > 20%' });
      } else if (financials.earningsGrowth > 0.10) {
        score += 10;
        factors.push({ metric: 'Earnings Growth', value: `${(financials.earningsGrowth * 100).toFixed(2)}%`, impact: 'Positive', reason: 'Good earnings growth 10-20%' });
      } else if (financials.earningsGrowth < -0.10) {
        score -= 15;
        factors.push({ metric: 'Earnings Growth', value: `${(financials.earningsGrowth * 100).toFixed(2)}%`, impact: 'Negative', reason: 'Earnings declining' });
      }
    }

    // Earnings surprises (bonus/penalty)
    if (earningsHistory?.history && earningsHistory.history.length > 0) {
      const recent = earningsHistory.history.slice(0, 4);
      const positiveBeats = recent.filter(e => e.epsActual > e.epsEstimate).length;
      if (positiveBeats >= 3) {
        score += 5;
        factors.push({ metric: 'Earnings Surprises', value: `${positiveBeats}/4 beats`, impact: 'Positive', reason: 'Consistently beating estimates' });
      } else if (positiveBeats <= 1) {
        score -= 5;
        factors.push({ metric: 'Earnings Surprises', value: `${positiveBeats}/4 beats`, impact: 'Negative', reason: 'Missing estimates' });
      }
    }

    // Determine recommendation based on score
    let rating, color, description;
    if (score >= 70) {
      rating = 'STRONG BUY';
      color = 'text-green-400';
      description = 'Excellent financials across all metrics';
    } else if (score >= 50) {
      rating = 'BUY';
      color = 'text-green-500';
      description = 'Strong financials with growth potential';
    } else if (score >= 30) {
      rating = 'HOLD';
      color = 'text-yellow-400';
      description = 'Mixed financials, monitor for improvement';
    } else if (score >= 10) {
      rating = 'SELL';
      color = 'text-orange-500';
      description = 'Weak financials with concerns';
    } else {
      rating = 'STRONG SELL';
      color = 'text-red-500';
      description = 'Poor financials, significant risks';
    }

    return { rating, color, description, score, factors };
  };

  const mantraRec = calculateMantraRecommendation();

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
      {/* Mantra Recommendation */}
      {mantraRec && (
        <div className="panel p-6 border-2 border-accent-cyan/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Mantra Financial Recommendation</h3>
            <div className="text-xs text-text-muted">Based on {mantraRec.factors.length} financial metrics</div>
          </div>
          
          <div className="flex items-center gap-6 mb-4">
            <div>
              <div className="text-sm text-text-muted mb-1">Rating</div>
              <div className={`text-3xl font-bold ${mantraRec.color}`}>{mantraRec.rating}</div>
            </div>
            <div className="flex-1">
              <div className="text-sm text-text-muted mb-1">Confidence Score</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-primary-dark rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-400 transition-all duration-500"
                    style={{ width: `${Math.min(Math.abs(mantraRec.score), 100)}%` }}
                  />
                </div>
                <span className="text-text-primary font-semibold w-12">{mantraRec.score}/100</span>
              </div>
            </div>
          </div>

          <p className="text-text-muted mb-4">{mantraRec.description}</p>

          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="flex items-center gap-2 text-accent-cyan hover:text-accent-cyan/80 transition-colors text-sm font-medium"
          >
            {showExplanation ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
                Hide Explanation
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                Show Explanation
              </>
            )}
          </button>

          {showExplanation && (
            <div className="mt-4 pt-4 border-t border-border-subtle">
              <h4 className="text-sm font-semibold text-text-primary mb-3">Analysis Breakdown</h4>
              <div className="space-y-2">
                {mantraRec.factors.map((factor, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 p-3 rounded bg-primary-dark/50 border border-border-subtle"
                  >
                    <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                      factor.impact === 'Positive' ? 'bg-green-400' :
                      factor.impact === 'Negative' ? 'bg-red-400' :
                      'bg-yellow-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-medium text-text-primary text-sm">{factor.metric}</span>
                        <span className="text-text-primary font-mono text-sm">{factor.value}</span>
                      </div>
                      <p className="text-xs text-text-muted">{factor.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-primary-dark rounded border border-accent-cyan/20">
                <p className="text-xs text-text-muted">
                  <strong className="text-accent-cyan">Note:</strong> This recommendation is based solely on financial metrics and historical performance. 
                  It does not account for market conditions, industry trends, or qualitative factors. Always conduct your own research and 
                  consult with a financial advisor before making investment decisions.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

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
