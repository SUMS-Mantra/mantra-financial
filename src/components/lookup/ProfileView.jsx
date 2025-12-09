import React from 'react';

function ProfileView({ data, symbol }) {
  const profile = data?.profile?.assetProfile;
  const summaryDetail = data?.profile?.summaryDetail;
  const priceInfo = data?.profile?.price;

  if (!profile && !summaryDetail) {
    return (
      <div className="text-center py-8 text-text-muted">
        <p>No profile data available</p>
      </div>
    );
  }

  const formatNumber = (num) => {
    if (!num && num !== 0) return 'N/A';
    return num.toLocaleString('en-US');
  };

  return (
    <div className="space-y-6">
      {/* Company Overview */}
      {profile && (
        <div className="panel p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-1">
                {profile.longName || symbol}
              </h3>
              <p className="text-text-secondary">{profile.industry || 'N/A'} • {profile.sector || 'N/A'}</p>
            </div>
            {profile.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary text-sm"
              >
                🌐 Visit Website
              </a>
            )}
          </div>

          {profile.longBusinessSummary && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-text-secondary mb-2">Business Summary</h4>
              <p className="text-text-primary leading-relaxed">{profile.longBusinessSummary}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {profile.address1 && (
              <div>
                <h4 className="text-sm font-semibold text-text-secondary mb-2">Headquarters</h4>
                <p className="text-text-primary">
                  {profile.address1}
                  {profile.address2 && <>, {profile.address2}</>}
                  <br />
                  {profile.city}, {profile.state} {profile.zip}
                  <br />
                  {profile.country}
                </p>
              </div>
            )}
            <div>
              <h4 className="text-sm font-semibold text-text-secondary mb-2">Contact</h4>
              <p className="text-text-primary">
                {profile.phone && (
                  <>Phone: {profile.phone}<br /></>
                )}
                {profile.website && (
                  <>Website: <a href={profile.website} className="text-accent-cyan hover:underline" target="_blank" rel="noopener noreferrer">{profile.website}</a></>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Key Executives */}
      {profile?.companyOfficers && profile.companyOfficers.length > 0 && (
        <div className="panel p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Key Executives</h3>
          <div className="overflow-x-auto">
            <table className="data-grid">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Title</th>
                  <th>Age</th>
                  <th className="text-right">Total Pay</th>
                </tr>
              </thead>
              <tbody>
                {profile.companyOfficers.slice(0, 10).map((officer, index) => (
                  <tr key={index}>
                    <td className="font-medium">{officer.name}</td>
                    <td className="text-text-secondary">{officer.title}</td>
                    <td>{officer.age || 'N/A'}</td>
                    <td className="text-right">
                      {officer.totalPay ? `$${formatNumber(officer.totalPay)}` : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Company Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {profile?.fullTimeEmployees && (
          <div className="stat-card">
            <div className="stat-label">Full-Time Employees</div>
            <div className="text-lg font-semibold text-text-primary">
              {formatNumber(profile.fullTimeEmployees)}
            </div>
          </div>
        )}
        {summaryDetail?.marketCap && (
          <div className="stat-card">
            <div className="stat-label">Market Cap</div>
            <div className="text-lg font-semibold text-text-primary">
              ${(summaryDetail.marketCap / 1e9).toFixed(2)}B
            </div>
          </div>
        )}
        {summaryDetail?.beta && (
          <div className="stat-card">
            <div className="stat-label">Beta (5Y Monthly)</div>
            <div className="text-lg font-semibold text-text-primary">
              {summaryDetail.beta.toFixed(2)}
            </div>
          </div>
        )}
        {summaryDetail?.trailingPE && (
          <div className="stat-card">
            <div className="stat-label">P/E Ratio (TTM)</div>
            <div className="text-lg font-semibold text-text-primary">
              {summaryDetail.trailingPE.toFixed(2)}
            </div>
          </div>
        )}
      </div>

      {/* Additional Details */}
      <div className="panel p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Additional Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {profile?.industry && (
            <div>
              <span className="text-text-muted">Industry:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.industry}</span>
            </div>
          )}
          {profile?.sector && (
            <div>
              <span className="text-text-muted">Sector:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.sector}</span>
            </div>
          )}
          {summaryDetail?.dividendYield && (
            <div>
              <span className="text-text-muted">Dividend Yield:</span>
              <span className="ml-2 text-text-primary font-medium">
                {(summaryDetail.dividendYield * 100).toFixed(2)}%
              </span>
            </div>
          )}
          {summaryDetail?.payoutRatio && (
            <div>
              <span className="text-text-muted">Payout Ratio:</span>
              <span className="ml-2 text-text-primary font-medium">
                {(summaryDetail.payoutRatio * 100).toFixed(2)}%
              </span>
            </div>
          )}
          {profile?.auditRisk && (
            <div>
              <span className="text-text-muted">Audit Risk:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.auditRisk}/10</span>
            </div>
          )}
          {profile?.boardRisk && (
            <div>
              <span className="text-text-muted">Board Risk:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.boardRisk}/10</span>
            </div>
          )}
          {profile?.compensationRisk && (
            <div>
              <span className="text-text-muted">Compensation Risk:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.compensationRisk}/10</span>
            </div>
          )}
          {profile?.shareHolderRightsRisk && (
            <div>
              <span className="text-text-muted">Shareholder Rights Risk:</span>
              <span className="ml-2 text-text-primary font-medium">{profile.shareHolderRightsRisk}/10</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileView;
