import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { CHART_COLORS } from '../../utils/constants';
import { calculateRollingVolatility, formatPercent } from '../../utils/calculations';

const RollingVolatilityChart = ({ tickers, stocksData }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={18} /> Rolling 30-Day Volatility
            </h3>
            <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" allowDuplicatedCategory={false} />
                        <YAxis unit="%" />
                        <Tooltip
                            formatter={(val) => formatPercent(val)}
                        />
                        <Legend />
                        {tickers.map((ticker, i) => {
                            const data = stocksData[ticker]?.prices || [];
                            const rollingVolData = calculateRollingVolatility(data);

                            return (
                                <Line
                                    key={ticker}
                                    data={rollingVolData}
                                    type="monotone"
                                    dataKey="value"
                                    name={ticker}
                                    stroke={CHART_COLORS[i % CHART_COLORS.length]}
                                    dot={false}
                                    strokeWidth={2}
                                />
                            );
                        })}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">30-Day Rolling Window Standard Deviation (Annualized)</p>
        </div>
    );
};

export default RollingVolatilityChart;
