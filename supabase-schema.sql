-- Mantra Financial - Supabase Database Schema
-- This schema stores all Yahoo Finance data for companies

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Companies table (master table for all searched companies)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(10) UNIQUE NOT NULL,
    long_name VARCHAR(255),
    short_name VARCHAR(255),
    exchange VARCHAR(50),
    quote_type VARCHAR(50),
    currency VARCHAR(10),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast symbol lookups
CREATE INDEX idx_companies_symbol ON companies(symbol);

-- Live quotes table (stores current market data snapshots)
CREATE TABLE quotes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    regular_market_price DECIMAL(20, 4),
    regular_market_change DECIMAL(20, 4),
    regular_market_change_percent DECIMAL(10, 4),
    regular_market_open DECIMAL(20, 4),
    regular_market_day_high DECIMAL(20, 4),
    regular_market_day_low DECIMAL(20, 4),
    regular_market_volume BIGINT,
    regular_market_previous_close DECIMAL(20, 4),
    fifty_two_week_high DECIMAL(20, 4),
    fifty_two_week_low DECIMAL(20, 4),
    fifty_two_week_change DECIMAL(10, 4),
    fifty_two_week_change_percent DECIMAL(10, 4),
    market_cap BIGINT,
    shares_outstanding BIGINT,
    average_daily_volume_3_month BIGINT,
    average_daily_volume_10_day BIGINT,
    trailing_pe DECIMAL(10, 4),
    forward_pe DECIMAL(10, 4),
    eps_trailing_twelve_months DECIMAL(10, 4),
    eps_forward DECIMAL(10, 4),
    trailing_annual_dividend_rate DECIMAL(10, 4),
    trailing_annual_dividend_yield DECIMAL(10, 6),
    beta DECIMAL(10, 4),
    market_state VARCHAR(20),
    full_exchange_name VARCHAR(100),
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_quotes_company_id ON quotes(company_id);
CREATE INDEX idx_quotes_fetched_at ON quotes(fetched_at DESC);

-- Company profiles table
CREATE TABLE company_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    long_business_summary TEXT,
    industry VARCHAR(100),
    sector VARCHAR(100),
    website VARCHAR(255),
    full_time_employees INTEGER,
    address1 VARCHAR(255),
    address2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(100),
    phone VARCHAR(50),
    audit_risk INTEGER,
    board_risk INTEGER,
    compensation_risk INTEGER,
    shareholder_rights_risk INTEGER,
    overall_risk INTEGER,
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_profiles_company_id ON company_profiles(company_id);

-- Company executives table
CREATE TABLE company_executives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    age INTEGER,
    year_born INTEGER,
    fiscal_year INTEGER,
    total_pay BIGINT,
    exercised_value BIGINT,
    unexercised_value BIGINT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_executives_company_id ON company_executives(company_id);

-- Historical prices table (OHLCV data)
CREATE TABLE historical_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    open DECIMAL(20, 4),
    high DECIMAL(20, 4),
    low DECIMAL(20, 4),
    close DECIMAL(20, 4),
    volume BIGINT,
    adjusted_close DECIMAL(20, 4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, date)
);

CREATE INDEX idx_historical_prices_company_date ON historical_prices(company_id, date DESC);
CREATE INDEX idx_historical_prices_date ON historical_prices(date DESC);

-- Financial data table (income statement, balance sheet metrics)
CREATE TABLE financial_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    total_revenue BIGINT,
    revenue_per_share DECIMAL(10, 4),
    total_cash BIGINT,
    total_debt BIGINT,
    total_cash_per_share DECIMAL(10, 4),
    free_cashflow BIGINT,
    operating_cashflow BIGINT,
    ebitda BIGINT,
    ebitda_margins DECIMAL(10, 6),
    gross_profits BIGINT,
    gross_margins DECIMAL(10, 6),
    operating_margins DECIMAL(10, 6),
    profit_margins DECIMAL(10, 6),
    return_on_assets DECIMAL(10, 6),
    return_on_equity DECIMAL(10, 6),
    current_ratio DECIMAL(10, 4),
    quick_ratio DECIMAL(10, 4),
    debt_to_equity DECIMAL(10, 4),
    revenue_growth DECIMAL(10, 4),
    earnings_growth DECIMAL(10, 4),
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_financial_data_company_id ON financial_data(company_id);
CREATE INDEX idx_financial_data_fetched_at ON financial_data(fetched_at DESC);

-- Quarterly earnings table
CREATE TABLE quarterly_earnings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    revenue BIGINT,
    earnings BIGINT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, date)
);

CREATE INDEX idx_quarterly_earnings_company_date ON quarterly_earnings(company_id, date DESC);

-- Earnings history table (EPS surprises)
CREATE TABLE earnings_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    quarter DATE NOT NULL,
    eps_estimate DECIMAL(10, 4),
    eps_actual DECIMAL(10, 4),
    eps_difference DECIMAL(10, 4),
    surprise_percent DECIMAL(10, 4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, quarter)
);

CREATE INDEX idx_earnings_history_company_quarter ON earnings_history(company_id, quarter DESC);

-- Analyst recommendations table
CREATE TABLE analyst_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    period VARCHAR(50) NOT NULL,
    strong_buy INTEGER DEFAULT 0,
    buy INTEGER DEFAULT 0,
    hold INTEGER DEFAULT 0,
    sell INTEGER DEFAULT 0,
    strong_sell INTEGER DEFAULT 0,
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, period, fetched_at)
);

CREATE INDEX idx_recommendations_company_period ON analyst_recommendations(company_id, period);

-- Summary detail table (additional metrics)
CREATE TABLE summary_detail (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    previous_close DECIMAL(20, 4),
    open DECIMAL(20, 4),
    day_low DECIMAL(20, 4),
    day_high DECIMAL(20, 4),
    dividend_rate DECIMAL(10, 4),
    dividend_yield DECIMAL(10, 6),
    ex_dividend_date DATE,
    payout_ratio DECIMAL(10, 4),
    five_year_avg_dividend_yield DECIMAL(10, 4),
    beta DECIMAL(10, 4),
    trailing_pe DECIMAL(10, 4),
    forward_pe DECIMAL(10, 4),
    volume BIGINT,
    market_cap BIGINT,
    fifty_two_week_low DECIMAL(20, 4),
    fifty_two_week_high DECIMAL(20, 4),
    price_to_sales_trailing_12_months DECIMAL(10, 4),
    fifty_day_average DECIMAL(20, 4),
    two_hundred_day_average DECIMAL(20, 4),
    fetched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_summary_detail_company_id ON summary_detail(company_id);

-- Search history table (track user searches)
CREATE TABLE search_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    searched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_search_history_searched_at ON search_history(searched_at DESC);
CREATE INDEX idx_search_history_company_id ON search_history(company_id);

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_companies_updated_at
    BEFORE UPDATE ON companies
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_profiles_updated_at
    BEFORE UPDATE ON company_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- View for latest quote per company
CREATE VIEW latest_quotes AS
SELECT DISTINCT ON (company_id)
    q.*,
    c.symbol,
    c.long_name
FROM quotes q
JOIN companies c ON q.company_id = c.id
ORDER BY company_id, fetched_at DESC;

-- View for latest financial data per company
CREATE VIEW latest_financial_data AS
SELECT DISTINCT ON (company_id)
    fd.*,
    c.symbol,
    c.long_name
FROM financial_data fd
JOIN companies c ON fd.company_id = c.id
ORDER BY company_id, fetched_at DESC;

-- View for company overview (combines multiple tables)
CREATE VIEW company_overview AS
SELECT 
    c.id,
    c.symbol,
    c.long_name,
    c.exchange,
    c.currency,
    cp.industry,
    cp.sector,
    cp.website,
    cp.full_time_employees,
    lq.regular_market_price,
    lq.market_cap,
    lq.trailing_pe,
    lq.market_state,
    c.updated_at
FROM companies c
LEFT JOIN company_profiles cp ON c.id = cp.company_id
LEFT JOIN latest_quotes lq ON c.id = lq.company_id;

-- Function to clean old data (optional, for maintenance)
CREATE OR REPLACE FUNCTION cleanup_old_quotes(days_to_keep INTEGER DEFAULT 90)
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM quotes
    WHERE fetched_at < NOW() - INTERVAL '1 day' * days_to_keep;
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Row Level Security (RLS) policies - adjust based on your auth setup
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_executives ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE quarterly_earnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE earnings_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyst_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE summary_detail ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

-- Public read access (adjust based on your needs)
CREATE POLICY "Public read access" ON companies FOR SELECT USING (true);
CREATE POLICY "Public read access" ON quotes FOR SELECT USING (true);
CREATE POLICY "Public read access" ON company_profiles FOR SELECT USING (true);
CREATE POLICY "Public read access" ON company_executives FOR SELECT USING (true);
CREATE POLICY "Public read access" ON historical_prices FOR SELECT USING (true);
CREATE POLICY "Public read access" ON financial_data FOR SELECT USING (true);
CREATE POLICY "Public read access" ON quarterly_earnings FOR SELECT USING (true);
CREATE POLICY "Public read access" ON earnings_history FOR SELECT USING (true);
CREATE POLICY "Public read access" ON analyst_recommendations FOR SELECT USING (true);
CREATE POLICY "Public read access" ON summary_detail FOR SELECT USING (true);
CREATE POLICY "Public read access" ON search_history FOR SELECT USING (true);

-- Service role insert/update/delete access (for your backend)
CREATE POLICY "Service role full access" ON companies FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON quotes FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON company_profiles FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON company_executives FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON historical_prices FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON financial_data FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON quarterly_earnings FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON earnings_history FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON analyst_recommendations FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON summary_detail FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access" ON search_history FOR ALL USING (auth.role() = 'service_role');

-- Comments for documentation
COMMENT ON TABLE companies IS 'Master table for all companies searched in the application';
COMMENT ON TABLE quotes IS 'Historical snapshots of real-time market quotes';
COMMENT ON TABLE company_profiles IS 'Company information including business summary and contact details';
COMMENT ON TABLE company_executives IS 'Company leadership and executive compensation data';
COMMENT ON TABLE historical_prices IS 'Daily OHLCV historical price data';
COMMENT ON TABLE financial_data IS 'Financial metrics including revenue, margins, and ratios';
COMMENT ON TABLE quarterly_earnings IS 'Quarterly earnings reports';
COMMENT ON TABLE earnings_history IS 'EPS estimates vs actuals and surprise percentages';
COMMENT ON TABLE analyst_recommendations IS 'Buy/sell/hold recommendations from analysts';
COMMENT ON TABLE summary_detail IS 'Additional market and valuation metrics';
COMMENT ON TABLE search_history IS 'User search activity tracking';
