const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const yahooFinance = require('yahoo-finance2').default;
const supabaseService = require('./supabase-service');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    backgroundColor: '#0b1220',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // In development, load from Vite dev server
  if (process.env.NODE_ENV !== 'production') {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers for Yahoo Finance API

// Get live quote
ipcMain.handle('yahoo:getQuote', async (event, symbol) => {
  try {
    const quote = await yahooFinance.quote(symbol);
    return { success: true, data: quote };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get company profile and summary detail
ipcMain.handle('yahoo:getProfile', async (event, symbol) => {
  try {
    const profile = await yahooFinance.quoteSummary(symbol, {
      modules: ['assetProfile', 'summaryDetail', 'price']
    });
    return { success: true, data: profile };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get historical data
ipcMain.handle('yahoo:getHistorical', async (event, symbol, options = {}) => {
  try {
    const defaultOptions = {
      period1: '2020-01-01',
      interval: '1d',
      ...options
    };
    const history = await yahooFinance.historical(symbol, defaultOptions);
    return { success: true, data: history };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get financial data
ipcMain.handle('yahoo:getFinancials', async (event, symbol) => {
  try {
    const financials = await yahooFinance.quoteSummary(symbol, {
      modules: [
        'incomeStatementHistory',
        'incomeStatementHistoryQuarterly',
        'balanceSheetHistory',
        'balanceSheetHistoryQuarterly',
        'cashflowStatementHistory',
        'cashflowStatementHistoryQuarterly',
        'financialData'
      ]
    });
    return { success: true, data: financials };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get earnings data
ipcMain.handle('yahoo:getEarnings', async (event, symbol) => {
  try {
    const earnings = await yahooFinance.quoteSummary(symbol, {
      modules: ['earnings', 'earningsHistory', 'earningsTrend']
    });
    return { success: true, data: earnings };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get recommendations
ipcMain.handle('yahoo:getRecommendations', async (event, symbol) => {
  try {
    const recommendations = await yahooFinance.quoteSummary(symbol, {
      modules: ['recommendationTrend', 'upgradeDowngradeHistory']
    });
    return { success: true, data: recommendations };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Search for companies by name or symbol
ipcMain.handle('yahoo:search', async (event, query) => {
  try {
    const results = await yahooFinance.search(query, {
      newsCount: 0,
      enableNavLinks: false
    });
    
    // Filter for equity results and format them
    const stocks = results.quotes
      .filter(item => ['EQUITY', 'ETF', 'MUTUALFUND'].includes(item.quoteType))
      .map(item => ({
        symbol: item.symbol,
        name: item.longname || item.shortname,
        exchange: item.exchDisp || item.exchange,
        type: item.quoteType,
        score: item.score
      }))
      .slice(0, 20); // Limit to top 20 results

    return { success: true, data: stocks };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get all data at once (optimized)
ipcMain.handle('yahoo:getAllData', async (event, symbol) => {
  try {
    console.log(`\n🔍 Fetching data for ${symbol}...`);
    
    const [quote, profile, history, financials, earnings, recommendations] = await Promise.all([
      yahooFinance.quote(symbol).catch(e => null),
      yahooFinance.quoteSummary(symbol, {
        modules: ['assetProfile', 'summaryDetail', 'price']
      }).catch(e => null),
      yahooFinance.historical(symbol, {
        period1: '2020-01-01',
        interval: '1d'
      }).catch(e => null),
      yahooFinance.quoteSummary(symbol, {
        modules: ['financialData', 'incomeStatementHistory']
      }).catch(e => null),
      yahooFinance.quoteSummary(symbol, {
        modules: ['earnings', 'earningsHistory']
      }).catch(e => null),
      yahooFinance.quoteSummary(symbol, {
        modules: ['recommendationTrend']
      }).catch(e => null)
    ]);

    const yahooData = {
      quote,
      profile,
      history,
      financials,
      earnings,
      recommendations,
      fetchedAt: new Date().toISOString()
    };

    // Save to Supabase in background (don't block the response)
    supabaseService.saveAllData(symbol, yahooData).catch(err => {
      console.error('Background save error:', err);
    });

    return {
      success: true,
      data: yahooData
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
