# Supabase Database Setup Guide

This guide will help you set up the Supabase database for Mantra Financial.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Project Name**: `mantra-financial`
   - **Database Password**: (create a strong password)
   - **Region**: Choose closest to your location
   - **Pricing Plan**: Free tier is sufficient for development

## 2. Run the Database Schema

1. In your Supabase project dashboard, go to the **SQL Editor**
2. Click "New Query"
3. Copy the entire contents of `supabase-schema.sql`
4. Paste it into the SQL editor
5. Click "Run" or press `Ctrl+Enter`
6. You should see: "Success. No rows returned"

This will create all the necessary tables:
- ✅ `companies` - Master company data
- ✅ `quotes` - Real-time quote snapshots
- ✅ `company_profiles` - Company information
- ✅ `company_executives` - Executive data
- ✅ `historical_prices` - Daily OHLCV data
- ✅ `financial_data` - Financial metrics
- ✅ `quarterly_earnings` - Earnings reports
- ✅ `earnings_history` - EPS surprises
- ✅ `analyst_recommendations` - Analyst ratings
- ✅ `summary_detail` - Additional metrics
- ✅ `search_history` - User activity tracking

## 3. Get Your API Keys

1. In your Supabase project, go to **Settings** → **API**
2. You'll find:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (click "Reveal" to see it)

⚠️ **IMPORTANT**: The `service_role` key has full access to your database. Never commit it to version control or expose it in client-side code!

## 4. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Supabase credentials:
   ```env
   SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 5. Verify the Setup

1. Install dependencies (if not already done):
   ```bash
   npm install
   ```

2. Start the application:
   ```bash
   npm start
   ```

3. Search for a company (e.g., "AAPL")
4. Check the Electron console - you should see:
   ```
   💾 Saving data for AAPL to Supabase...
   ✅ Successfully saved all data for AAPL
   ```

5. Verify in Supabase:
   - Go to **Table Editor** in your Supabase dashboard
   - Check the `companies` table - you should see the company you searched
   - Check other tables for the related data

## 6. Database Features

### Automatic Data Storage
When you search for a company, the app automatically:
- ✅ Saves/updates company basic info
- ✅ Creates a new quote snapshot
- ✅ Updates company profile and executives
- ✅ Saves/updates historical prices (upserts to avoid duplicates)
- ✅ Stores financial data
- ✅ Records earnings and analyst recommendations
- ✅ Logs the search in history

### Data Refresh Strategy
- **Company info**: Updates on every search
- **Quotes**: New snapshot created each time (tracks price history)
- **Historical prices**: Upserts (updates existing, adds new)
- **Profile/Executives**: Replaced on each fetch
- **Financials/Earnings**: New entries added

### Querying Data

You can query your data using the Supabase SQL Editor:

```sql
-- Get all companies
SELECT * FROM companies ORDER BY updated_at DESC;

-- Get latest quote for a company
SELECT * FROM latest_quotes WHERE symbol = 'AAPL';

-- Get historical prices for last 30 days
SELECT * FROM historical_prices 
WHERE company_id = (SELECT id FROM companies WHERE symbol = 'AAPL')
  AND date > CURRENT_DATE - INTERVAL '30 days'
ORDER BY date DESC;

-- Get most searched companies
SELECT c.symbol, c.long_name, COUNT(sh.id) as search_count
FROM companies c
JOIN search_history sh ON c.id = sh.company_id
GROUP BY c.id, c.symbol, c.long_name
ORDER BY search_count DESC
LIMIT 10;

-- Company overview
SELECT * FROM company_overview WHERE symbol = 'AAPL';
```

### Row Level Security (RLS)

The schema includes RLS policies:
- **Public read access**: Anyone can read data
- **Service role full access**: Your app can write data

Adjust these policies in the Supabase dashboard under **Authentication** → **Policies** if you need different access controls.

## 7. Optional: Database Maintenance

Clean up old quote snapshots (keeps last 90 days):

```sql
SELECT cleanup_old_quotes(90);
```

Add this to a scheduled job in Supabase if you want automatic cleanup.

## 8. Monitoring

### Table Editor
- Go to **Table Editor** to browse your data visually
- Filter, sort, and search through records
- Edit data manually if needed

### SQL Editor
- Write custom queries to analyze your data
- Export results to CSV

### API Logs
- Go to **Logs** → **API** to see all database requests
- Useful for debugging and monitoring

## Troubleshooting

### "Supabase credentials not configured"
- Make sure `.env` file exists in the project root
- Check that all three environment variables are set
- Restart the Electron app after changing `.env`

### "Permission denied" errors
- Verify your `service_role` key is correct
- Check RLS policies in Supabase dashboard
- Make sure tables were created successfully

### Data not saving
- Check Electron console for error messages
- Verify network connection to Supabase
- Check Supabase API logs for errors
- Ensure Yahoo Finance is returning data

### Schema errors
- Drop all tables and re-run the schema
- Check for typos in table/column names
- Verify Supabase PostgreSQL version compatibility

## Need Help?

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
