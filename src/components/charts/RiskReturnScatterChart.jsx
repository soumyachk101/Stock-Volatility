import React from 'react';
import {
    ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, Label
} from 'recharts';
import { Target } from 'lucide-react';
import { CHART_COLORS } from '../../utils/constants';

const RiskReturnScatterChart = ({ metrics }) => {

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
                    <Target size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Risk vs. Return</h3>
                    <p className="text-xs text-slate-500 font-medium">Efficiency Frontier (Volatility vs Yield)</p>
                </div>
            </div>

            <div className="flex-1 min-h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis
                            type="number"
                            dataKey="volatility"
                            name="Volatility"
                            unit="%"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            label={{ value: 'Risk (Volatility)', position: 'bottom', offset: 0, fill: '#94a3b8', fontSize: 11 }}
                        />
                        <YAxis
                            type="number"
                            dataKey="meanReturn"
                            name="Return"
                            unit="%"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            label={{ value: 'Annualized Return', angle: -90, position: 'left', offset: 0, fill: '#94a3b8', fontSize: 11 }}
                        />
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3' }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                        <div className="bg-white/95 backdrop-blur-xl p-3 rounded-xl shadow-xl border border-slate-100 text-xs">
                                            <p className="font-bold text-slate-800 text-sm mb-1">{data.ticker}</p>
                                            <p className="text-teal-600 font-mono">Return: {data.meanReturn.toFixed(2)}%</p>
                                            <p className="text-rose-500 font-mono">Risk: {data.volatility.toFixed(2)}%</p>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />

                        <ReferenceLine y={0} stroke="#94a3b8" />
                        <ReferenceLine x={20} stroke="#94a3b8" strokeDasharray="3 3" />

                        <Scatter name="Stocks" data={metrics} fill="#8884d8">
                            {metrics.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                            ))}
                            <Label dataKey="ticker" position="top" offset={10} content={({ x, y, value }) => (
                                <text x={x} y={y} dy={-10} fill="#64748b" fontSize={10} textAnchor="middle" fontWeight={600}>{value}</text>
                            )} />
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-50 flex gap-6 justify-center text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-2">↖ Ideal (High Return, Low Risk)</span>
                <span className="flex items-center gap-2">↘ Poor (Low Return, High Risk)</span>
            </div>
        </div>
    );
};

export default RiskReturnScatterChart;
