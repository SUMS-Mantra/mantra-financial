# Mantra Financial

A Palantir Foundry-inspired financial desktop application built with Electron and React, powered by Yahoo Finance API.

## Features

### 🏠 Home Tab
- Dashboard with quick statistics
- System status overview
- Quick action cards
- Recent search history

### 🔍 Company Lookup Tab
Complete financial data analysis with organized subtabs:

#### 💹 Live Quote
- Real-time stock price and changes
- Market cap, volume, and trading statistics
- Day and 52-week ranges
- P/E ratio, EPS, dividend yield, and more

#### 🏢 Profile / Metadata
- Company overview and business summary
- Headquarters and contact information
- Key executives and management
- Industry, sector, and company statistics
- Risk metrics

#### 📈 Historical Chart
- Interactive price history charts
- Volume analysis
- Historical data table
- Period statistics (high, low, average)

#### 💰 Financials / Earnings
- Financial health metrics (revenue, cash, debt)
- Profitability ratios (margins, ROE, ROA)
- Quarterly earnings history
- Analyst recommendations
- EPS surprises and trends

## Tech Stack

- **Electron**: Desktop application framework
- **React**: UI library
- **Vite**: Build tool and dev server
- **TailwindCSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Recharts**: Data visualization
- **yahoo-finance2**: Yahoo Finance API integration
- **Supabase**: PostgreSQL database for data persistence

## Design

Palantir Foundry-inspired dark theme:
- Background: `#0b1220`, `#0f1722`
- Accent: Cyan `#00d1ff`
- High contrast, dense data grids
- Cards and panels for content organization

## Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase (Optional but recommended)**
   
   The app can store all historical data in Supabase. See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed instructions.
   
   Quick setup:
   - Create a Supabase project at [supabase.com](https://supabase.com)
   - Run the SQL schema from `supabase-schema.sql`
   - Copy `.env.example` to `.env` and add your credentials
   
   The app works without Supabase, but you won't have data persistence.

## Development

Start the development server:

```bash
npm start
```

This will:
1. Start the Vite dev server on port 3000
2. Launch the Electron app
3. Enable hot module reloading

## Building

Build the application for production:

```bash
# Build the renderer
npm run build

# Package the Electron app
npm run build:electron
```

### Data Persistence

- **Supabase Integration**: All data is automatically saved to your Supabase database
- When you refresh/search for a company:
  - Basic info is updated
  - New quote snapshot is created (maintains price history)
  - Historical prices are upserted (updates existing, adds new)
  - Profile, financials, and earnings data is refreshed
- Data is marked as **Live** when freshly fetched
- The fetch timestamp is displayed for reference
- All data is retrieved in a single optimized API call

1. Navigate to the **Company Lookup** tab
2. Enter a stock ticker symbol (e.g., AAPL, MSFT, GOOGL)
3. Click **Search** or press Enter
4. Browse through the different subtabs to view various data

### Data Caching

- Data is marked as **Live** when freshly fetched
- The fetch timestamp is displayed for reference
- All data is retrieved in a single optimized API call

### Available Subtabs

- **Live Quote**: Current price, statistics, and market data
- **Profile**: Company information, executives, and metadata
- **Historical**: Price and volume charts with data table
- **Financials**: Financial metrics, earnings, and analyst recommendations

## API Integration

The application uses the `yahoo-finance2` npm package to fetch data from Yahoo Finance:

- **Quote data**: Live prices, market cap, volume, etc.
- **Company profile**: Business summary, executives, contact info
- **Historical data**: Daily OHLC prices since 2020
- **Financial data**: Revenue, cash flow, profit margins
- **Earnings**: Quarterly earnings and EPS history
- **Recommendations**: Analyst ratings and trends

### Security

All Yahoo Finance API calls are made from the **Electron main process** via IPC handlers, ensuring:
- No direct API exposure to the renderer process
- Secure context isolation
- Proper separation of concerns

## Project Structure

```
mantra-financial/
├── main.js                 # Electron main process
├── preload.js              # Preload script (IPC bridge)
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # TailwindCSS theme
├── postcss.config.js       # PostCSS configuration
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main application component
    ├── index.css           # Global styles
    └── components/
        ├── HomeTab.jsx                      # Home dashboard
        ├── CompanyLookupTab.jsx             # Company search
        └── lookup/
            ├── LiveQuoteView.jsx            # Live quote subtab
            ├── ProfileView.jsx              # Profile subtab
            ├── HistoricalChartView.jsx      # Historical charts subtab
            └── FinancialsView.jsx           # Financials subtab
## Database Schema

The app uses Supabase (PostgreSQL) to store:
- 📊 **Companies**: Master company data
- 💹 **Quotes**: Historical quote snapshots
- 🏢 **Profiles**: Company info and executives
- 📈 **Historical Prices**: Daily OHLCV data
- 💰 **Financials**: Revenue, margins, ratios
- 📉 **Earnings**: Quarterly reports and EPS history
- 🎯 **Recommendations**: Analyst ratings
- 🔍 **Search History**: User activity tracking

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for complete schema details.

## Future Enhancements

- [ ] Watchlist functionality
- [ ] Market overview dashboard
- [ ] Comparison tools
- [ ] Export data to CSV/Excel
- [ ] Custom date ranges for historical data
- [ ] Real-time price updates
- [ ] Portfolio tracking
- [ ] News and sentiment analysis
- [ ] Historical data visualization from database
- [ ] Search from cached database data
- [ ] Comparison tools
- [ ] Export data to CSV/Excel
- [ ] Custom date ranges for historical data
- [ ] Real-time price updates
- [ ] Portfolio tracking
- [ ] News and sentiment analysis

## License

MIT

## Credits

Built with ❤️ using:
- [Electron](https://www.electronjs.org/)
- [React](https://react.dev/)
- [Yahoo Finance 2](https://github.com/gadicc/node-yahoo-finance2)
- [TailwindCSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
