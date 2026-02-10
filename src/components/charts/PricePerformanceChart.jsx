import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { CHART_COLORS } from '../../utils/constants';

const PricePerformanceChart = ({ tickers, stocksData }) => {

    if (!tickers || tickers.length === 0 || !stocksData) return null;

    const normalizeData = () => {
        const merged = [];
        const basePrices = {};

        const firstTicker = tickers[0];
        const dataLength = stocksData[firstTicker]?.prices?.length || 0;

        for (let i = 0; i < dataLength; i++) {
            const point = { date: stocksData[firstTicker].prices[i].date };

            tickers.forEach(ticker => {
                const stock = stocksData[ticker];
                if (stock && stock.prices[i]) {
                    const price = stock.prices[i].close;
                    if (i === 0) basePrices[ticker] = price;

                    point[ticker] = ((price - basePrices[ticker]) / basePrices[ticker]) * 100;
                }
            });
            merged.push(point);
        }
        return merged;
    };

    const data = normalizeData();

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
                    <TrendingUp size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Relative Performance</h3>
                    <p className="text-xs text-slate-500 font-medium">Percentage Return Comparison (%)</p>
                </div>
            </div>

            <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            {tickers.map((ticker, index) => (
                                <linearGradient key={ticker} id={`grad-${ticker}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={CHART_COLORS[index % CHART_COLORS.length]} stopOpacity={0.1} />
                                    <stop offset="95%" stopColor={CHART_COLORS[index % CHART_COLORS.length]} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={30}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(val) => `${val.toFixed(0)}%`}
                            width={45}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1e293b'
                            }}
                            formatter={(val) => [`${val.toFixed(2)}%`]}
                            labelStyle={{ color: '#64748b', fontWeight: 'bold', marginBottom: '0.5rem' }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', fontFamily: 'Inter' }} />
                        {tickers.map((ticker, index) => (
                            <Area
                                key={ticker}
                                type="monotone"
                                dataKey={ticker}
                                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                                fill={`url(#grad-${ticker})`}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                            />
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PricePerformanceChart;
