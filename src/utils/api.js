// --- API Utilities ---

export const fetchYahooData = async (ticker, range = '3mo') => {
    const corsProxy = 'https://api.allorigins.win/raw?url=';
    const baseUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=1d&range=${range}`;

    try {
        const response = await fetch(baseUrl);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (directError) {
        console.warn(`Direct fetch failed for ${ticker}, trying proxy...`, directError);
        try {
            const proxyUrl = `${corsProxy}${encodeURIComponent(baseUrl)}`;
            const response = await fetch(proxyUrl);
            if (!response.ok) throw new Error('Proxy response was not ok');
            return await response.json();
        } catch (proxyError) {
            console.error(`Fetch failed for ${ticker}`, proxyError);
            return null;
        }
    }
};

export const processStockData = (data) => {
    if (!data || !data.chart || !data.chart.result || !data.chart.result[0]) return null;
    const result = data.chart.result[0];
    const quote = result.indicators.quote[0];
    const adjClose = result.indicators.adjclose ? result.indicators.adjclose[0].adjclose : quote.close;

    const cleanData = result.timestamp.map((t, i) => ({
        date: new Date(t * 1000).toLocaleDateString(),
        timestamp: t,
        open: quote.open[i],
        high: quote.high[i],
        low: quote.low[i],
        close: quote.close[i],
        adjClose: adjClose[i],
        volume: quote.volume[i]
    })).filter(d => d.close !== null && d.close !== undefined);

    return {
        meta: result.meta,
        prices: cleanData
    };
};

export const generateMockData = (ticker, days = 63) => {
    const data = [];
    let price = 100 + Math.random() * 50;
    const volatility = 0.015 + (Math.random() * 0.02);

    for (let i = 0; i < days; i++) {
        const change = price * volatility * (Math.random() - 0.5);
        price += change;
        data.push({
            date: new Date(Date.now() - (days - i) * 86400000).toLocaleDateString(),
            timestamp: Date.now() / 1000 - (days - i) * 86400,
            open: price,
            high: price * 1.01,
            low: price * 0.99,
            close: price,
        });
    }
    return {
        meta: { symbol: ticker, currency: 'USD', regularMarketPrice: price },
        prices: data
    };
};
