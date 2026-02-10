import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine
} from 'recharts';
import { Scale, Info } from 'lucide-react';

const BetaComparisonChart = ({ metrics }) => {

    const sorted = [...metrics].sort((a, b) => b.beta - a.beta);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">

            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                    <Scale size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Beta Sensitivity</h3>
                    <p className="text-xs text-slate-500 font-medium">Correlation relative to Market (S&P 500)</p>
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
                        <ReferenceLine y={1} stroke="#94a3b8" strokeDasharray="3 3" label={{ value: 'Market (1.0)', fill: '#94a3b8', fontSize: 10, position: 'right' }} />
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1e293b'
                            }}
                            cursor={{ fill: '#f1f5f9' }}
                            formatter={(val) => [val.toFixed(2), 'Beta']}
                        />
                        <Bar dataKey="beta" radius={[6, 6, 0, 0]} barSize={40}>
                            {sorted.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.beta > 1 ? '#6366f1' : '#0ea5e9'}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-50 flex gap-4 justify-center text-xs font-semibold">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-indigo-500"></span>
                    <span className="text-slate-600">High Volatility ({'>'}1.0)</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-sky-500"></span>
                    <span className="text-slate-600">Defensive ({'<'}1.0)</span>
                </div>
            </div>
        </div>
    );
};

export default BetaComparisonChart;
