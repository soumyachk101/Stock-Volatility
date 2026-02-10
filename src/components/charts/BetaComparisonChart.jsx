import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell
} from 'recharts';
import { Activity } from 'lucide-react';
import { COLORS } from '../../utils/constants';

const BetaComparisonChart = ({ metrics }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity size={18} /> Beta vs S&P 500
            </h3>
            <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="ticker" />
                        <YAxis />
                        <Tooltip cursor={{ fill: 'transparent' }} />
                        <ReferenceLine y={1} stroke="red" strokeDasharray="3 3" label="Market (1.0)" />
                        <Bar dataKey="beta" radius={[4, 4, 0, 0]}>
                            {metrics.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.beta < 1 ? COLORS.defensiveBeta : COLORS.aggressiveBeta} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="flex gap-4 mt-4 text-xs justify-center">
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Defensive (&lt;1.0)</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-purple-500"></div> Aggressive (&gt;1.0)</div>
            </div>
        </div>
    );
};

export default BetaComparisonChart;
