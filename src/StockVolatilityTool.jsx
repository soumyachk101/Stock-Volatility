import React, { useState, useEffect, useMemo } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import Controls from './components/Controls';
import MetricsTable from './components/MetricsTable';
import VolatilityComparisonChart from './components/charts/VolatilityComparisonChart';
import RollingVolatilityChart from './components/charts/RollingVolatilityChart';
import RiskReturnScatterChart from './components/charts/RiskReturnScatterChart';
import BetaComparisonChart from './components/charts/BetaComparisonChart';
import PricePerformanceChart from './components/charts/PricePerformanceChart';
import BinanceStyleChart from './components/charts/BinanceStyleChart';

import { MARKET_TICKER, PERIODS } from './utils/constants';
import { fetchYahooData, fetchExchangeRate, processStockData, generateMockData } from './utils/api';
import {
  calculateHistoricalVolatility,
  calculateBeta,
  calculateATR,
  calculateStandardDeviation
} from './utils/calculations';

const StockVolatilityTool = () => {
  const [tickers, setTickers] = useState(['BTC-USD', 'ETH-USD', 'SOL-USD']);
  const [stocksData, setStocksData] = useState({});
  const [marketData, setMarketData] = useState(null);
  const [period, setPeriod] = useState('1y_range');
  const [loading, setLoading] = useState(false);
  const [useMock, setUseMock] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [inrRate, setInrRate] = useState(83.5);

  const currentPeriodConfig = PERIODS.find(p => p.value === period) || PERIODS[6];

  useEffect(() => {
    const loadRates = async () => {
      if (!useMock) {
        if (currency === 'USD' || currency === 'USDT') {
          setInrRate(1);
        } else {
          const rate = await fetchExchangeRate(`${currency}=X`);
          if (rate) setInrRate(rate);
        }
      } else {
        const mockRates = { 'USD': 1, 'USDT': 1, 'EUR': 0.92, 'GBP': 0.79, 'JPY': 150.5, 'INR': 83.5 };
        setInrRate(mockRates[currency] || 1);
      }
    };
    loadRates();
  }, [useMock, currency]);

  useEffect(() => {
    const loadMarket = async () => {
      if (useMock) {
        setMarketData(generateMockData(MARKET_TICKER, currentPeriodConfig.days));
        return;
      }
      try {
        const raw = await fetchYahooData(MARKET_TICKER, currentPeriodConfig.range, currentPeriodConfig.interval);
        const processed = processStockData(raw);
        if (processed) {
          setMarketData(processed);
        } else {
          console.warn("Market data fetch failed, using mock");
          setMarketData(generateMockData(MARKET_TICKER, currentPeriodConfig.days));
        }
      } catch (err) {
        console.error("Market fetch error", err);
      }
    };
    loadMarket();
  }, [period, useMock, currentPeriodConfig]);

  useEffect(() => {
    const loadStocks = async () => {
      setLoading(true);
      const newData = {};

      await Promise.all(tickers.map(async (ticker) => {
        if (stocksData[ticker] && stocksData[ticker].period === period) {
          newData[ticker] = stocksData[ticker];
          return;
        }

        if (useMock) {
          newData[ticker] = { ...generateMockData(ticker, currentPeriodConfig.days), period };
          return;
        }

        const raw = await fetchYahooData(ticker, currentPeriodConfig.range, currentPeriodConfig.interval);
        const processed = processStockData(raw);
        if (processed) {
          newData[ticker] = { ...processed, period };
        } else {
          console.warn(`Failed to fetch ${ticker}, trying mock fallback.`);
          if (!stocksData[ticker]) {
            newData[ticker] = { ...generateMockData(ticker, currentPeriodConfig.days), period, isMock: true };
          }
        }
      }));

      setStocksData(prev => ({ ...prev, ...newData }));
      setLoading(false);
    };

    loadStocks();
  }, [tickers, period, useMock, currentPeriodConfig]);

  const metrics = useMemo(() => {
    if (!marketData) return [];

    return tickers.map(ticker => {
      const data = stocksData[ticker];
      if (!data) return null;

      const prices = data.prices.map(d => d.close);
      const highs = data.prices.map(d => d.high);
      const lows = data.prices.map(d => d.low);
      const marketPrices = marketData.prices.map(d => d.close);
      const annualizeFactor = currentPeriodConfig.annualize;

      const vol = calculateHistoricalVolatility(prices, annualizeFactor);
      const beta = calculateBeta(prices, marketPrices);
      const atr = calculateATR(highs, lows, prices, 14);
      const stdDevDollar = calculateStandardDeviation(prices);
      const currentPrice = prices[prices.length - 1];
      const startPrice = prices[0];
      const totalReturn = ((currentPrice - startPrice) / startPrice) * 100;

      const periodsInYear = Math.pow(annualizeFactor, 2);
      const annualizedReturn = totalReturn * (periodsInYear / prices.length);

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
        meanReturn: annualizedReturn,
        maxGain,
        maxLoss,
        period: data.period,
        annualizeFactor
      };
    }).filter(Boolean);
  }, [tickers, stocksData, marketData, currentPeriodConfig]);

  return (
    <div className="min-h-screen font-sans p-4 sm:p-8 bg-slate-50 relative">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-100/40 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-6 relative z-10">

        <Header
          useMock={useMock}
          setUseMock={setUseMock}
          currency={currency}
          setCurrency={setCurrency}
        />

        <Controls
          tickers={tickers}
          setTickers={setTickers}
          period={period}
          setPeriod={setPeriod}
          stocksData={stocksData}
          setStocksData={setStocksData}
        />

        {loading && (
          <div className="flex justify-center p-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-200 rounded-full animate-spin"></div>
              <div className="w-16 h-16 border-4 border-teal-600 rounded-full animate-spin absolute top-0 left-0 border-t-transparent"></div>
            </div>
          </div>
        )}

        {!loading && metrics.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <BinanceStyleChart
              ticker={tickers[0]}
              data={stocksData[tickers[0]]?.prices}
              currency={currency}
              exchangeRate={inrRate}
            />

            <PricePerformanceChart tickers={tickers} stocksData={stocksData} />

            <VolatilityComparisonChart metrics={metrics} />
            <RiskReturnScatterChart metrics={metrics} />

            <RollingVolatilityChart
              tickers={tickers}
              stocksData={stocksData}
              annualizeFactor={currentPeriodConfig.annualize}
            />

            <BetaComparisonChart metrics={metrics} />
          </div>
        )}

        {!loading && metrics.length > 0 && (
          <MetricsTable
            metrics={metrics}
            period={period}
            currency={currency}
            exchangeRate={inrRate}
          />
        )}

        <Footer />
      </div>
    </div>
  );
};

export default StockVolatilityTool;
