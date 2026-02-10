
export const calculateHistoricalVolatility = (prices, annualizeFactor = Math.sqrt(252)) => {
    if (!prices || prices.length < 2) return 0;
    const returns = [];
    for (let i = 1; i < prices.length; i++) {
        returns.push(Math.log(prices[i] / prices[i - 1]));
    }
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    return stdDev * annualizeFactor * 100;
};

export const calculateBeta = (stockPrices, marketPrices) => {
    if (!stockPrices || !marketPrices || stockPrices.length < 2 || marketPrices.length < 2) return 1;

    const len = Math.min(stockPrices.length, marketPrices.length);
    const stockReturns = [];
    const marketReturns = [];

    for (let i = 1; i < len; i++) {
        stockReturns.push((stockPrices[i] - stockPrices[i - 1]) / stockPrices[i - 1]);
        marketReturns.push((marketPrices[i] - marketPrices[i - 1]) / marketPrices[i - 1]);
    }

    const meanStock = stockReturns.reduce((a, b) => a + b, 0) / stockReturns.length;
    const meanMarket = marketReturns.reduce((a, b) => a + b, 0) / marketReturns.length;

    let covariance = 0;
    let varianceMarket = 0;

    for (let i = 0; i < stockReturns.length; i++) {
        covariance += (stockReturns[i] - meanStock) * (marketReturns[i] - meanMarket);
        varianceMarket += Math.pow(marketReturns[i] - meanMarket, 2);
    }

    return varianceMarket === 0 ? 1 : covariance / varianceMarket;
};

export const calculateATR = (highs, lows, closes, period = 14) => {
    if (!highs || !lows || !closes || highs.length < period + 1) return 0;

    let trSum = 0;
    const trs = [];

    for (let i = 1; i < highs.length; i++) {
        const hl = highs[i] - lows[i];
        const hc = Math.abs(highs[i] - closes[i - 1]);
        const lc = Math.abs(lows[i] - closes[i - 1]);
        const tr = Math.max(hl, hc, lc);
        trs.push(tr);
    }

    for (let i = 0; i < period; i++) {
        trSum += trs[trs.length - 1 - i];
    }

    return trSum / period;
};

export const calculateStandardDeviation = (prices) => {
    if (!prices || prices.length < 2) return 0;
    const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
    const variance = prices.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / prices.length;
    return Math.sqrt(variance);
};

export const formatCurrency = (value, currency = 'USD', rate = 1) => {
    const converted = value * rate;
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2
    }).format(converted);
};

export const formatPercent = (value) => {
    return `${value.toFixed(2)}%`;
};

export const formatNumber = (value) => {
    return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
