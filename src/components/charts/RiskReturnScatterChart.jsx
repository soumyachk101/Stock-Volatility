import React from 'react';
import {
    ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { AlertCircle } from 'lucide-react';
import { CHART_COLORS } from '../../utils/constants';

const RiskReturnScatterChart = ({ metrics }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertCircle size={18} /> Risk vs Return
            </h3>
            <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" dataKey="meanReturn" name="Return" unit="%" label={{ value: 'Annualized Return (%)', position: 'bottom', offset: 0 }} />
                        <YAxis type="number" dataKey="volatility" name="Volatility" unit="%" label={{ value: 'Volatility (%)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        <Legend />
                        <Scatter name="Stocks" data={metrics} fill="#8884d8">
                            {metrics.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RiskReturnScatterChart;
