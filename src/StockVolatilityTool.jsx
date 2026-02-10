import React, { useState, useEffect, useMemo } from 'react';
import { RefreshCw } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import Controls from './components/Controls';
import MetricsTable from './components/MetricsTable';
import VolatilityComparisonChart from './components/charts/VolatilityComparisonChart';
import RollingVolatilityChart from './components/charts/RollingVolatilityChart';
import RiskReturnScatterChart from './components/charts/RiskReturnScatterChart';
import BetaComparisonChart from './components/charts/BetaComparisonChart';

import { MARKET_TICKER } from './utils/constants';
import { fetchYahooData, processStockData, generateMockData } from './utils/api';
import {
  calculateHistoricalVolatility,
  calculateBeta,
  calculateATR,
  calculateStandardDeviation
} from './utils/calculations';

const StockVolatilityTool = () => {
  const [tickers, setTickers] = useState(['AAPL', 'MSFT', 'GOOGL']);
  const [stocksData, setStocksData] = useState({});
  const [marketData, setMarketData] = useState(null);
  const [period, setPeriod] = useState('3mo');
  const [loading, setLoading] = useState(false);
  const [useMock, setUseMock] = useState(false);

  // Load Market Data (S&P 500)
  useEffect(() => {
    const loadMarket = async () => {
      if (useMock) {
        setMarketData(generateMockData(MARKET_TICKER, 252));
        return;
      }

      try {
        const raw = await fetchYahooData(MARKET_TICKER, period);
        const processed = processStockData(raw);
        if (processed) {
          setMarketData(processed);
        } else {
          console.warn("Market data fetch failed, using mock for Beta reference");
          setMarketData(generateMockData(MARKET_TICKER, 252));
        }
      } catch (err) {
        console.error("Market fetch error", err);
      }
    };
    loadMarket();
  }, [period, useMock]);

  // Load Stock Data
  useEffect(() => {
    const loadStocks = async () => {
      setLoading(true);
      const newData = {};

      await Promise.all(tickers.map(async (ticker) => {
        if (stocksData[ticker] && stocksData[ticker].period === period) {
          newData[ticker] = stocksData[ticker]; // Cache hit-ish
          return;
        }

        if (useMock) {
          // ensure enough history for rolling calcs
          newData[ticker] = { ...generateMockData(ticker, period === '1y' || period === 'ytd' ? 252 : 126), period };
          return;
        }

        const raw = await fetchYahooData(ticker, period);
        const processed = processStockData(raw);
        if (processed) {
          newData[ticker] = { ...processed, period };
        } else {
          console.warn(`Failed to fetch ${ticker}`);
        }
      }));

      setStocksData(newData);
      setLoading(false);
    };

    loadStocks();
  }, [tickers, period, useMock]);

  // --- Calculations for UI ---
  const metrics = useMemo(() => {
    if (!marketData) return [];

    return tickers.map(ticker => {
      const data = stocksData[ticker];
      if (!data) return null;

      const prices = data.prices.map(d => d.close);
      const highs = data.prices.map(d => d.high);
      const lows = data.prices.map(d => d.low);
      const marketPrices = marketData.prices.map(d => d.close);

      // Calculations
      const vol = calculateHistoricalVolatility(prices);
      const beta = calculateBeta(prices, marketPrices);
      const atr = calculateATR(highs, lows, prices, 14);
      const stdDevDollar = calculateStandardDeviation(prices);
      const currentPrice = prices[prices.length - 1];

      // Calculate Return (Simple)
      const startPrice = prices[0];
      const totalReturn = ((currentPrice - startPrice) / startPrice) * 100;

      // Annualized Return (Approx)
      const annualizedReturn = totalReturn * (252 / prices.length);

      // Max Gain/Loss (Daily)
      let maxGain = 0;
      let maxLoss = 0;
      for (let i = 1; i < prices.length; i++) {
        const change = (prices[i] - prices[i - 1]) / prices[i - 1] * 100;
        if (change > maxGain) maxGain = change;
        if (change < maxLoss) maxLoss = change;
      }

      return {
        ticker,
        currentPrice,
        volatility: vol,
        beta,
        atr,
        stdDevDollar,
        meanReturn: annualizedReturn, // Using annualized return for Scatter
        maxGain,
        maxLoss,
        period: data.period
      };
    }).filter(Boolean);
  }, [tickers, stocksData, marketData]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        <Header useMock={useMock} setUseMock={setUseMock} />

        <Controls
          tickers={tickers}
          setTickers={setTickers}
          period={period}
          setPeriod={setPeriod}
          stocksData={stocksData}
          setStocksData={setStocksData}
        />

        {loading && (
          <div className="flex justify-center p-12">
            <RefreshCw className="animate-spin text-blue-500 w-8 h-8" />
          </div>
        )}

        {!loading && metrics.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VolatilityComparisonChart metrics={metrics} />
            <RollingVolatilityChart tickers={tickers} stocksData={stocksData} />
            <RiskReturnScatterChart metrics={metrics} />
            <BetaComparisonChart metrics={metrics} />
          </div>
        )}

        {!loading && metrics.length > 0 && (
          <MetricsTable metrics={metrics} period={period} />
        )}

        <Footer />

      </div>
    </div>
  );
};

export default StockVolatilityTool;
