export const COLORS = {
    lowVolatility: '#10b981',    // Green (< 20%)
    mediumVolatility: '#f59e0b', // Orange (20-40%)
    highVolatility: '#ef4444',   // Red (> 40%)
    defensiveBeta: '#3b82f6',    // Blue (β < 1)
    aggressiveBeta: '#8b5cf6',   // Purple (β > 1)
    primary: '#1f2937',
    background: '#f9fafb',
    text: '#374151',
    textLight: '#6b7280'
};

export const CHART_COLORS = [
    '#2563eb', '#db2777', '#d97706', '#059669', '#7c3aed',
    '#dc2626', '#0891b2', '#4f46e5', '#be185d', '#b45309'
];

export const PRESETS = {
    FAANG: ['META', 'AAPL', 'AMZN', 'NFLX', 'GOOGL'],
    Banks: ['JPM', 'BAC', 'WFC', 'C', 'GS'],
    Energy: ['XOM', 'CVX', 'COP', 'SLB', 'EOG'],
    Tech: ['MSFT', 'NVDA', 'TSLA', 'AMD', 'INTC']
};

export const PERIODS = [
    { label: '1M', value: '1mo', days: 21 },
    { label: '3M', value: '3mo', days: 63 },
    { label: '6M', value: '6mo', days: 126 },
    { label: '1Y', value: '1y', days: 252 },
    { label: 'YTD', value: 'ytd', days: 252 }
];

export const MARKET_TICKER = '^GSPC';
