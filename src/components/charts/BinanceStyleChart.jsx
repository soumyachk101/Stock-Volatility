import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { CandlestickChart as ChartIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';

const BinanceStyleChart = ({ ticker, data, currency, exchangeRate }) => {
    if (!data || data.length === 0) return null;

    const latest = data[data.length - 1];
    const start = data[0];
    const isUp = latest.close >= start.close;

    const color = isUp ? '#0d9488' : '#f43f5e';
    const gradientId = `gradient-${ticker.replace(/[^a-zA-Z0-9]/g, '')}`;

    const changePercent = ((latest.close - start.close) / start.close * 100);
    const changeAmount = latest.close - start.close;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 col-span-1 lg:col-span-2 overflow-hidden hover:shadow-md transition-shadow">

            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${isUp ? 'bg-teal-50 border-teal-100 text-teal-600' : 'bg-rose-50 border-rose-100 text-rose-500'}`}>
                        <ChartIcon size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            {ticker}
                            <span className="text-slate-400 text-sm font-medium">/ {currency}</span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">Price Action Analysis</p>
                    </div>
                </div>

                <div className="text-right">
                    <div className="text-3xl font-mono font-bold text-slate-800 tracking-tight">
                        {formatCurrency(latest.close, currency, exchangeRate)}
                    </div>
                    <div className={`flex items-center justify-end gap-1.5 text-sm font-bold ${isUp ? 'text-teal-600' : 'text-rose-500'}`}>
                        {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        <span>{isUp ? '+' : ''}{changePercent.toFixed(2)}%</span>
                        <span className="text-slate-400 font-medium ml-1">
                            ({isUp ? '+' : ''}{formatCurrency(changeAmount, currency, exchangeRate)})
                        </span>
                    </div>
                </div>
            </div>

            <div className="h-80 sm:h-96 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={50}
                            dy={10}
                        />
                        <YAxis
                            domain={['auto', 'auto']}
                            tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}
                            axisLine={false}
                            tickLine={false}
                            width={60}
                            dx={-10}
                            tickFormatter={(val) => val.toFixed(2)}
                        />
                        <Tooltip
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const d = payload[0].payload;
                                    const dayChange = ((d.close - d.open) / d.open * 100);
                                    const isDayUp = dayChange >= 0;
                                    return (
                                        <div className="bg-white/95 backdrop-blur-xl p-4 rounded-xl shadow-xl border border-slate-100 min-w-[180px]">
                                            <p className="font-bold mb-3 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">{d.date}</p>
                                            <div className="space-y-1.5">
                                                <Row label="Open" value={d.open} color="text-slate-700" />
                                                <Row label="High" value={d.high} color="text-teal-600" />
                                                <Row label="Low" value={d.low} color="text-rose-500" />
                                                <Row label="Close" value={d.close} color="text-slate-900 font-bold" />

                                                <div className="flex justify-between items-center pt-2 border-t border-slate-50 mt-2">
                                                    <span className="text-slate-400 text-xs font-medium">Change</span>
                                                    <span className={`font-mono text-xs font-bold ${isDayUp ? 'text-teal-600' : 'text-rose-500'}`}>
                                                        {isDayUp ? '+' : ''}{dayChange.toFixed(2)}%
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="close"
                            stroke={color}
                            fillOpacity={1}
                            fill={`url(#${gradientId})`}
                            strokeWidth={2}
                            activeDot={{ r: 6, strokeWidth: 3, fill: '#fff', stroke: color }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const Row = ({ label, value, color }) => (
    <div className="flex justify-between items-center text-sm">
        <span className="text-slate-500 text-xs font-medium">{label}</span>
        <span className={`font-mono ${color}`}>{value.toFixed(2)}</span>
    </div>
);

export default BinanceStyleChart;
