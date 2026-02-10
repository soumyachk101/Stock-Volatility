import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Activity } from 'lucide-react';
import { COLORS } from '../../utils/constants';

const VolatilityComparisonChart = ({ metrics }) => {

    const sorted = [...metrics].sort((a, b) => b.volatility - a.volatility);

    const getBarColor = (val) => {
        if (val < 20) return COLORS.lowVolatility;
        if (val < 40) return COLORS.mediumVolatility;
        return COLORS.highVolatility;
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
                    <Activity size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Volatility Overview</h3>
                    <p className="text-xs text-slate-500 font-medium">Annualized Standard Deviation (%)</p>
                </div>
            </div>

            <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sorted} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="ticker"
                            tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1e293b'
                            }}
                            formatter={(val) => [`${val.toFixed(2)}%`, 'Volatility']}
                        />
                        <Bar dataKey="volatility" radius={[6, 6, 0, 0]} barSize={40}>
                            {sorted.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getBarColor(entry.volatility)} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default VolatilityComparisonChart;
