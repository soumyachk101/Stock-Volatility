// --- Calculation Utilities ---

export const calculateLogReturns = (prices) => {
    const returns = [];
    for (let i = 1; i < prices.length; i++) {
        const current = prices[i];
        const prev = prices[i - 1];
        if (current > 0 && prev > 0) {
            returns.push(Math.log(current / prev));
        } else {
            returns.push(0);
        }
    }
    return returns;
};

export const calculateStandardDeviation = (values) => {
    if (values.length === 0) return 0;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    return Math.sqrt(variance);
};

export const calculateHistoricalVolatility = (prices) => {
    if (!prices || prices.length < 2) return 0;
    const returns = calculateLogReturns(prices);
    const stdDev = calculateStandardDeviation(returns);
    // Annualize: stdDev * sqrt(252) * 100 for percentage
    return stdDev * Math.sqrt(252) * 100;
};

export const calculateRollingVolatility = (prices, window = 30) => {
    if (!prices || prices.length < window + 1) return [];

    const logReturns = calculateLogReturns(prices.map(p => p.close));
    const results = [];

    for (let i = window; i < logReturns.length; i++) {
        const slice = logReturns.slice(i - window, i);
        const stdDev = calculateStandardDeviation(slice);
        const vol = stdDev * Math.sqrt(252) * 100;

        if (prices[i]) {
            results.push({
                date: prices[i].date,
                timestamp: prices[i].timestamp,
                value: vol
            });
        }
    }
    return results;
};

export const calculateBeta = (stockPrices, marketPrices) => {
    if (!stockPrices || !marketPrices || stockPrices.length < 2 || marketPrices.length < 2) return 1;

    const len = Math.min(stockPrices.length, marketPrices.length);
    const stockReturns = calculateLogReturns(stockPrices.slice(-len));
    const marketReturns = calculateLogReturns(marketPrices.slice(-len));

    const stockMean = stockReturns.reduce((a, b) => a + b, 0) / stockReturns.length;
    const marketMean = marketReturns.reduce((a, b) => a + b, 0) / marketReturns.length;

    let covariance = 0;
    let marketVariance = 0;

    for (let i = 0; i < len - 1; i++) {
        covariance += (stockReturns[i] - stockMean) * (marketReturns[i] - marketMean);
        marketVariance += Math.pow(marketReturns[i] - marketMean, 2);
    }

    return marketVariance === 0 ? 1 : covariance / marketVariance;
};

export const calculateATR = (high, low, close, period = 14) => {
    if (!high || high.length < period + 1) return 0;
    const trs = [];
    for (let i = 1; i < high.length; i++) {
        const tr = Math.max(
            high[i] - low[i],
            Math.abs(high[i] - close[i - 1]),
            Math.abs(low[i] - close[i - 1])
        );
        trs.push(tr);
    }
    const relevantTrs = trs.slice(-period);
    return relevantTrs.reduce((a, b) => a + b, 0) / relevantTrs.length;
};

// --- Formatters ---
export const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
export const formatPercent = (val) => `${val.toFixed(2)}%`;
export const formatNumber = (val) => val.toFixed(2);
