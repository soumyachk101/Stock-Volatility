import React, { useMemo } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Waves } from 'lucide-react';
import { CHART_COLORS } from '../../utils/constants';

const RollingVolatilityChart = ({ tickers, stocksData, annualizeFactor }) => {

    const data = useMemo(() => {
        if (!tickers.length || !stocksData[tickers[0]]) return [];

        const windowSize = 20;
        const result = [];
        const baseStock = stocksData[tickers[0]];

        for (let i = windowSize; i < baseStock.prices.length; i++) {
            const point = { date: baseStock.prices[i].date };

            tickers.forEach(ticker => {
                const stock = stocksData[ticker];
                if (stock && stock.prices[i]) {
                    const slice = stock.prices.slice(i - windowSize, i).map(d => d.close);

                    const returns = [];
                    for (let j = 1; j < slice.length; j++) {
                        returns.push(Math.log(slice[j] / slice[j - 1]));
                    }

                    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
                    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / returns.length;
                    const vol = Math.sqrt(variance) * annualizeFactor * 100;

                    point[ticker] = vol;
                }
            });
            result.push(point);
        }
        return result;
    }, [tickers, stocksData, annualizeFactor]);

    if (!data.length) return null;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                    <Waves size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Rolling Volatility</h3>
                    <p className="text-xs text-slate-500 font-medium">30-Day Moving Standard Deviation</p>
                </div>
            </div>

            <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={40}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1e293b'
                            }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px', fontFamily: 'Inter' }} />
                        {tickers.map((ticker, index) => (
                            <Line
                                key={ticker}
                                type="monotone"
                                dataKey={ticker}
                                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6 }}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RollingVolatilityChart;
