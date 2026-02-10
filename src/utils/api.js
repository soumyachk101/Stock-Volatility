
export const fetchYahooData = async (ticker, range = '3mo', interval = '1d') => {
    const corsProxy = 'https://api.allorigins.win/raw?url=';
    const baseUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=${interval}&range=${range}`;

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

export const fetchExchangeRate = async (pair = 'INR=X') => {
    let rate = 83.5;

    try {
        const raw = await fetchYahooData(pair, '1d', '1d');
        if (raw && raw.chart && raw.chart.result && raw.chart.result[0]) {
            const quote = raw.chart.result[0].meta.regularMarketPrice;
            if (quote) rate = quote;
        }
    } catch (e) {
        console.warn("Failed to fetch exchange rate, using default", e);
    }
    return rate;
};

export const processStockData = (data) => {
    if (!data || !data.chart || !data.chart.result || !data.chart.result[0]) return null;
    const result = data.chart.result[0];
    const quote = result.indicators.quote[0];
    const adjClose = result.indicators.adjclose ? result.indicators.adjclose[0].adjclose : quote.close;

    const cleanData = result.timestamp.map((t, i) => {
        const dateObj = new Date(t * 1000);

        let dateLabel = dateObj.toLocaleDateString();
        const isIntraday = (result.meta.instrumentType === 'EQUITY' || true) && (result.meta.tradingPeriods);

        return {
            date: dateObj.toLocaleString(),
            shortDate: dateObj.toLocaleDateString(),
            time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: t,
            open: quote.open[i],
            high: quote.high[i],
            low: quote.low[i],
            close: quote.close[i],
            adjClose: adjClose[i],
            volume: quote.volume[i]
        };
    }).filter(d => d.close !== null && d.close !== undefined);

    const uniqueDays = new Set(cleanData.map(d => d.shortDate));
    const finalData = cleanData.map(d => ({
        ...d,
        date: uniqueDays.size <= 2 ? d.time : d.shortDate
    }));

    return {
        meta: result.meta,
        prices: finalData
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
            date: new Date(Date.now() - (days - i) * 86400000).toLocaleString(),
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
