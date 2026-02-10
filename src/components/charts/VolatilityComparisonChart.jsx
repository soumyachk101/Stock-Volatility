import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Activity } from 'lucide-react';
import { COLORS } from '../../utils/constants';
import { formatPercent } from '../../utils/calculations';

const VolatilityComparisonChart = ({ metrics }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity size={18} /> Annualized Volatility
            </h3>
            <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={[...metrics].sort((a, b) => b.volatility - a.volatility)}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" unit="%" />
                        <YAxis dataKey="ticker" type="category" width={50} />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            formatter={(val) => formatPercent(val)}
                        />
                        <Bar dataKey="volatility" radius={[0, 4, 4, 0]}>
                            {metrics.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={
                                    entry.volatility < 20 ? COLORS.lowVolatility :
                                        entry.volatility < 40 ? COLORS.mediumVolatility :
                                            COLORS.highVolatility
                                } />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="flex gap-4 mt-4 text-xs justify-center">
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-green-500"></div> Low (&lt;20%)</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-amber-500"></div> Medium (20-40%)</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-500"></div> High (&gt;40%)</div>
            </div>
        </div>
    );
};

export default VolatilityComparisonChart;
