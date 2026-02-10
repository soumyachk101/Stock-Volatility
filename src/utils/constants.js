
export const COLORS = {
    lowVolatility: '#0d9488',
    mediumVolatility: '#f59e0b',
    highVolatility: '#ef4444',
    defensiveBeta: '#0ea5e9',
    aggressiveBeta: '#6366f1',
    primary: '#0f172a',
    secondary: '#334155',
    accent: '#0d9488',
    background: '#f8fafc',
    cardBg: '#ffffff',
    border: '#e2e8f0',
    grid: '#e2e8f0',
    text: '#64748b'
};

export const CHART_COLORS = [
    '#0d9488',
    '#0284c7',
    '#6366f1',
    '#0891b2',
    '#2563eb',
    '#14b8a6',
    '#8b5cf6',
    '#f43f5e',
    '#f59e0b',
    '#10b981'
];

export const PRESETS = {
    'Popular Tech': ['MSFT', 'NVDA', 'TSLA', 'AAPL', 'GOOGL'],
    'Crypto Giants': ['BTC-USD', 'ETH-USD', 'SOL-USD', 'BNB-USD'],
    'Forex Majors': ['EURUSD=X', 'GBPUSD=X', 'JPY=X', 'AUDUSD=X'],
    'Precious Metals': ['GC=F', 'SI=F', 'PL=F', 'PA=F'],
};

export const AVAILABLE_ASSETS = {
    'Indices': [
        { label: 'S&P 500', value: '^GSPC' },
        { label: 'Nasdaq 100', value: '^NDX' },
        { label: 'Dow Jones', value: '^DJI' },
        { label: 'Russell 2000', value: '^RUT' },
        { label: 'VIX Volatility', value: '^VIX' }
    ],
    'Crypto': [
        { label: 'Bitcoin (BTC)', value: 'BTC-USD' },
        { label: 'Ethereum (ETH)', value: 'ETH-USD' },
        { label: 'Solana (SOL)', value: 'SOL-USD' },
        { label: 'Binance Coin (BNB)', value: 'BNB-USD' },
        { label: 'Ripple (XRP)', value: 'XRP-USD' },
        { label: 'Cardano (ADA)', value: 'ADA-USD' },
        { label: 'Dogecoin (DOGE)', value: 'DOGE-USD' },
        { label: 'Polkadot (DOT)', value: 'DOT-USD' },
        { label: 'Chainlink (LINK)', value: 'LINK-USD' },
        { label: 'Litecoin (LTC)', value: 'LTC-USD' }
    ],
    'Tech Stocks': [
        { label: 'Nvidia', value: 'NVDA' },
        { label: 'Microsoft', value: 'MSFT' },
        { label: 'Apple', value: 'AAPL' },
        { label: 'Amazon', value: 'AMZN' },
        { label: 'Tesla', value: 'TSLA' },
        { label: 'Meta', value: 'META' },
        { label: 'Alphabet', value: 'GOOGL' },
        { label: 'AMD', value: 'AMD' },
        { label: 'Netflix', value: 'NFLX' },
        { label: 'Intel', value: 'INTC' }
    ],
    'Forex': [
        { label: 'EUR/USD', value: 'EURUSD=X' },
        { label: 'GBP/USD', value: 'GBPUSD=X' },
        { label: 'USD/JPY', value: 'JPY=X' },
        { label: 'USD/INR', value: 'INR=X' },
        { label: 'AUD/USD', value: 'AUDUSD=X' },
        { label: 'USD/CAD', value: 'CAD=X' },
        { label: 'USD/CHF', value: 'CHF=X' }
    ],
    'Commodities': [
        { label: 'Gold', value: 'GC=F' },
        { label: 'Silver', value: 'SI=F' },
        { label: 'Crude Oil', value: 'CL=F' },
        { label: 'Natural Gas', value: 'NG=F' },
        { label: 'Copper', value: 'HG=F' },
        { label: 'Corn', value: 'ZC=F' }
    ]
};

export const PERIODS = [
    { label: '1m', value: '1m_trade', range: '1d', interval: '1m', days: 1, annualize: Math.sqrt(252 * 390) },
    { label: '5m', value: '5m_trade', range: '1d', interval: '5m', days: 1, annualize: Math.sqrt(252 * 78) },
    { label: '15m', value: '15m_trade', range: '5d', interval: '15m', days: 5, annualize: Math.sqrt(252 * 26) },
    { label: '1H', value: '1h_trade', range: '1mo', interval: '60m', days: 21, annualize: Math.sqrt(252 * 7) },

    { label: '1D', value: '1d_daily', range: '1y', interval: '1d', days: 252, annualize: Math.sqrt(252) },

    { label: '1W', value: '1w_weekly', range: '2y', interval: '1wk', days: 504, annualize: Math.sqrt(52) },
    { label: '1M', value: '1m_monthly', range: '5y', interval: '1mo', days: 1260, annualize: Math.sqrt(12) },

    { label: '3M', value: '3mo_range', range: '3mo', interval: '1d', days: 63, annualize: Math.sqrt(252) },
    { label: 'YTD', value: 'ytd_range', range: 'ytd', interval: '1d', days: 252, annualize: Math.sqrt(252) },
    { label: '1Y', value: '1y_range', range: '1y', interval: '1d', days: 252, annualize: Math.sqrt(252) },
    { label: '5Y', value: '5y_range', range: '5y', interval: '1wk', days: 1260, annualize: Math.sqrt(52) }
];

export const MARKET_TICKER = '^GSPC';
