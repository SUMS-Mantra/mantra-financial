const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn('⚠️  Supabase credentials not configured. Database features will be disabled.');
}

const supabase = supabaseUrl && supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

class SupabaseService {
  /**
   * Save or update company basic information
   */
  async saveCompany(symbol, quoteData) {
    if (!supabase) return null;

    try {
      const { data, error } = await supabase
        .from('companies')
        .upsert({
          symbol: symbol.toUpperCase(),
          long_name: quoteData.longName,
          short_name: quoteData.shortName,
          exchange: quoteData.exchange,
          quote_type: quoteData.quoteType,
          currency: quoteData.currency,
          updated_at: new Date().toISOString()
        }, { onConflict: 'symbol' })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving company:', error.message);
      return null;
    }
  }

  /**
   * Get company ID by symbol
   */
  async getCompanyId(symbol) {
    if (!supabase) return null;

    try {
      const { data, error } = await supabase
        .from('companies')
        .select('id')
        .eq('symbol', symbol.toUpperCase())
        .single();

      if (error) throw error;
      return data?.id;
    } catch (error) {
      console.error('Error getting company ID:', error.message);
      return null;
    }
  }

  /**
   * Save quote data
   */
  async saveQuote(companyId, quote) {
    if (!supabase || !companyId) return null;

    try {
      const { data, error } = await supabase
        .from('quotes')
        .insert({
          company_id: companyId,
          regular_market_price: quote.regularMarketPrice,
          regular_market_change: quote.regularMarketChange,
          regular_market_change_percent: quote.regularMarketChangePercent,
          regular_market_open: quote.regularMarketOpen,
          regular_market_day_high: quote.regularMarketDayHigh,
          regular_market_day_low: quote.regularMarketDayLow,
          regular_market_volume: quote.regularMarketVolume,
          regular_market_previous_close: quote.regularMarketPreviousClose,
          fifty_two_week_high: quote.fiftyTwoWeekHigh,
          fifty_two_week_low: quote.fiftyTwoWeekLow,
          fifty_two_week_change: quote.fiftyTwoWeekChange,
          fifty_two_week_change_percent: quote.fiftyTwoWeekChangePercent,
          market_cap: quote.marketCap,
          shares_outstanding: quote.sharesOutstanding,
          average_daily_volume_3_month: quote.averageDailyVolume3Month,
          average_daily_volume_10_day: quote.averageDailyVolume10Day,
          trailing_pe: quote.trailingPE,
          forward_pe: quote.forwardPE,
          eps_trailing_twelve_months: quote.epsTrailingTwelveMonths,
          eps_forward: quote.epsForward,
          trailing_annual_dividend_rate: quote.trailingAnnualDividendRate,
          trailing_annual_dividend_yield: quote.trailingAnnualDividendYield,
          beta: quote.beta,
          market_state: quote.marketState,
          full_exchange_name: quote.fullExchangeName,
          fetched_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving quote:', error.message);
      return null;
    }
  }

  /**
   * Save company profile
   */
  async saveProfile(companyId, profile) {
    if (!supabase || !companyId || !profile) return null;

    try {
      // Delete old profile first
      await supabase.from('company_profiles').delete().eq('company_id', companyId);

      const { data, error } = await supabase
        .from('company_profiles')
        .insert({
          company_id: companyId,
          long_business_summary: profile.longBusinessSummary,
          industry: profile.industry,
          sector: profile.sector,
          website: profile.website,
          full_time_employees: profile.fullTimeEmployees,
          address1: profile.address1,
          address2: profile.address2,
          city: profile.city,
          state: profile.state,
          zip: profile.zip,
          country: profile.country,
          phone: profile.phone,
          audit_risk: profile.auditRisk,
          board_risk: profile.boardRisk,
          compensation_risk: profile.compensationRisk,
          shareholder_rights_risk: profile.shareHolderRightsRisk,
          overall_risk: profile.overallRisk,
          fetched_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;

      // Save executives
      if (profile.companyOfficers && Array.isArray(profile.companyOfficers)) {
        await this.saveExecutives(companyId, profile.companyOfficers);
      }

      return data;
    } catch (error) {
      console.error('Error saving profile:', error.message);
      return null;
    }
  }

  /**
   * Save company executives
   */
  async saveExecutives(companyId, officers) {
    if (!supabase || !companyId || !officers) return null;

    try {
      // Delete old executives first
      await supabase.from('company_executives').delete().eq('company_id', companyId);

      const executives = officers.map(officer => ({
        company_id: companyId,
        name: officer.name,
        title: officer.title,
        age: officer.age,
        year_born: officer.yearBorn,
        fiscal_year: officer.fiscalYear,
        total_pay: officer.totalPay,
        exercised_value: officer.exercisedValue,
        unexercised_value: officer.unexercisedValue
      }));

      const { data, error } = await supabase
        .from('company_executives')
        .insert(executives)
        .select();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving executives:', error.message);
      return null;
    }
  }

  /**
   * Save historical prices
   */
  async saveHistoricalPrices(companyId, history) {
    if (!supabase || !companyId || !history) return null;

    try {
      const prices = history.map(item => ({
        company_id: companyId,
        date: new Date(item.date).toISOString().split('T')[0],
        open: item.open,
        high: item.high,
        low: item.low,
        close: item.close,
        volume: item.volume,
        adjusted_close: item.adjClose
      }));

      const { data, error } = await supabase
        .from('historical_prices')
        .upsert(prices, { onConflict: 'company_id,date', ignoreDuplicates: false })
        .select();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving historical prices:', error.message);
      return null;
    }
  }

  /**
   * Save financial data
   */
  async saveFinancialData(companyId, financials) {
    if (!supabase || !companyId || !financials) return null;

    try {
      const { data, error } = await supabase
        .from('financial_data')
        .insert({
          company_id: companyId,
          total_revenue: financials.totalRevenue,
          revenue_per_share: financials.revenuePerShare,
          total_cash: financials.totalCash,
          total_debt: financials.totalDebt,
          total_cash_per_share: financials.totalCashPerShare,
          free_cashflow: financials.freeCashflow,
          operating_cashflow: financials.operatingCashflow,
          ebitda: financials.ebitda,
          ebitda_margins: financials.ebitdaMargins,
          gross_profits: financials.grossProfits,
          gross_margins: financials.grossMargins,
          operating_margins: financials.operatingMargins,
          profit_margins: financials.profitMargins,
          return_on_assets: financials.returnOnAssets,
          return_on_equity: financials.returnOnEquity,
          current_ratio: financials.currentRatio,
          quick_ratio: financials.quickRatio,
          debt_to_equity: financials.debtToEquity,
          revenue_growth: financials.revenueGrowth,
          earnings_growth: financials.earningsGrowth,
          fetched_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving financial data:', error.message);
      return null;
    }
  }

  /**
   * Save quarterly earnings
   */
  async saveQuarterlyEarnings(companyId, earnings) {
    if (!supabase || !companyId || !earnings?.quarterly) return null;

    try {
      const quarterlyData = earnings.quarterly.map(item => ({
        company_id: companyId,
        date: new Date(item.date).toISOString().split('T')[0],
        revenue: item.revenue,
        earnings: item.earnings
      }));

      const { data, error } = await supabase
        .from('quarterly_earnings')
        .upsert(quarterlyData, { onConflict: 'company_id,date', ignoreDuplicates: false })
        .select();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving quarterly earnings:', error.message);
      return null;
    }
  }

  /**
   * Save earnings history
   */
  async saveEarningsHistory(companyId, earningsHistory) {
    if (!supabase || !companyId || !earningsHistory?.history) return null;

    try {
      const historyData = earningsHistory.history.map(item => ({
        company_id: companyId,
        quarter: new Date(item.quarter).toISOString().split('T')[0],
        eps_estimate: item.epsEstimate,
        eps_actual: item.epsActual,
        eps_difference: item.epsDifference,
        surprise_percent: item.surprisePercent
      }));

      const { data, error } = await supabase
        .from('earnings_history')
        .upsert(historyData, { onConflict: 'company_id,quarter', ignoreDuplicates: false })
        .select();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving earnings history:', error.message);
      return null;
    }
  }

  /**
   * Save analyst recommendations
   */
  async saveRecommendations(companyId, recommendations) {
    if (!supabase || !companyId || !recommendations?.trend) return null;

    try {
      const fetchedAt = new Date().toISOString();
      const recsData = recommendations.trend.map(item => ({
        company_id: companyId,
        period: item.period,
        strong_buy: item.strongBuy || 0,
        buy: item.buy || 0,
        hold: item.hold || 0,
        sell: item.sell || 0,
        strong_sell: item.strongSell || 0,
        fetched_at: fetchedAt
      }));

      const { data, error } = await supabase
        .from('analyst_recommendations')
        .insert(recsData)
        .select();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving recommendations:', error.message);
      return null;
    }
  }

  /**
   * Save summary detail
   */
  async saveSummaryDetail(companyId, summary) {
    if (!supabase || !companyId || !summary) return null;

    try {
      const { data, error } = await supabase
        .from('summary_detail')
        .insert({
          company_id: companyId,
          previous_close: summary.previousClose,
          open: summary.open,
          day_low: summary.dayLow,
          day_high: summary.dayHigh,
          dividend_rate: summary.dividendRate,
          dividend_yield: summary.dividendYield,
          ex_dividend_date: summary.exDividendDate ? new Date(summary.exDividendDate * 1000).toISOString().split('T')[0] : null,
          payout_ratio: summary.payoutRatio,
          five_year_avg_dividend_yield: summary.fiveYearAvgDividendYield,
          beta: summary.beta,
          trailing_pe: summary.trailingPE,
          forward_pe: summary.forwardPE,
          volume: summary.volume,
          market_cap: summary.marketCap,
          fifty_two_week_low: summary.fiftyTwoWeekLow,
          fifty_two_week_high: summary.fiftyTwoWeekHigh,
          price_to_sales_trailing_12_months: summary.priceToSalesTrailing12Months,
          fifty_day_average: summary.fiftyDayAverage,
          two_hundred_day_average: summary.twoHundredDayAverage,
          fetched_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error saving summary detail:', error.message);
      return null;
    }
  }

  /**
   * Record search history
   */
  async recordSearch(companyId) {
    if (!supabase || !companyId) return null;

    try {
      const { data, error } = await supabase
        .from('search_history')
        .insert({
          company_id: companyId,
          searched_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error recording search:', error.message);
      return null;
    }
  }

  /**
   * Save all data from Yahoo Finance response
   */
  async saveAllData(symbol, yahooData) {
    if (!supabase) {
      console.log('📴 Supabase not configured, skipping database save');
      return { success: false, message: 'Database not configured' };
    }

    try {
      console.log(`💾 Saving data for ${symbol} to Supabase...`);

      // 1. Save company
      const company = await this.saveCompany(symbol, yahooData.quote || {});
      if (!company) throw new Error('Failed to save company');

      const companyId = company.id;

      // 2. Save all data in parallel
      await Promise.all([
        yahooData.quote ? this.saveQuote(companyId, yahooData.quote) : null,
        yahooData.profile?.assetProfile ? this.saveProfile(companyId, yahooData.profile.assetProfile) : null,
        yahooData.profile?.summaryDetail ? this.saveSummaryDetail(companyId, yahooData.profile.summaryDetail) : null,
        yahooData.history ? this.saveHistoricalPrices(companyId, yahooData.history) : null,
        yahooData.financials?.financialData ? this.saveFinancialData(companyId, yahooData.financials.financialData) : null,
        yahooData.earnings ? this.saveQuarterlyEarnings(companyId, yahooData.earnings) : null,
        yahooData.earnings ? this.saveEarningsHistory(companyId, yahooData.earnings) : null,
        yahooData.recommendations ? this.saveRecommendations(companyId, yahooData.recommendations) : null,
        this.recordSearch(companyId)
      ]);

      console.log(`✅ Successfully saved all data for ${symbol}`);
      return { success: true, companyId };
    } catch (error) {
      console.error('❌ Error saving data to Supabase:', error.message);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new SupabaseService();
