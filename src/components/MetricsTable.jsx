import React from 'react';
import { Download, TrendingUp, TrendingDown, Activity, BarChart3, Scale, Sigma } from 'lucide-react';
import { COLORS } from '../utils/constants';
import { formatCurrency, formatPercent, formatNumber } from '../utils/calculations';

const MetricsTable = ({ metrics, period, currency, exchangeRate }) => {

    const exportCSV = () => {
        if (!metrics || metrics.length === 0) return;
        const headers = ["Ticker", "Price", "Volatility", "Beta", "ATR", "StdDev", "Mean Return", "Max Gain", "Max Loss"];
        const rows = metrics.map(m => [
            m.ticker,
            m.currentPrice.toFixed(2),
            m.volatility.toFixed(2) + '%',
            m.beta.toFixed(2),
            m.atr.toFixed(2),
            m.stdDevDollar.toFixed(2),
            m.meanReturn.toFixed(2) + '%',
            m.maxGain.toFixed(2) + '%',
            m.maxLoss.toFixed(2) + '%'
        ]);
        const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `volatility_metrics_${period}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getVolatilityStyle = (vol) => {
        if (vol < 20) return { text: 'text-teal-700', bg: 'bg-teal-50 border-teal-100' };
        if (vol < 40) return { text: 'text-amber-700', bg: 'bg-amber-50 border-amber-100' };
        return { text: 'text-rose-700', bg: 'bg-rose-50 border-rose-100' };
    };

    const sortedMetrics = [...metrics].sort((a, b) => b.volatility - a.volatility);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                        <BarChart3 size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Detailed Metrics</h3>
                        <p className="text-xs text-slate-500 font-medium">Comparative Analysis</p>
                    </div>
                </div>
                <button
                    onClick={exportCSV}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-teal-700 hover:border-teal-200 transition-all text-sm font-bold shadow-sm"
                >
                    <Download size={16} />
                    <span className="hidden sm:inline">Export CSV</span>
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
                            <th className="p-4"><div className="flex items-center gap-2"><Activity size={14} /> Ticker</div></th>
                            <th className="p-4 text-right">Price ({currency})</th>
                            <th className="p-4 text-right"><div className="flex items-center justify-end gap-2">Volatility <TrendingUp size={14} /></div></th>
                            <th className="p-4 text-right"><div className="flex items-center justify-end gap-2">Beta <Scale size={14} /></div></th>
                            <th className="p-4 text-right">ATR</th>
                            <th className="p-4 text-right"><div className="flex items-center justify-end gap-2">Std Dev <Sigma size={14} /></div></th>
                            <th className="p-4 text-right text-teal-600">Max Gain</th>
                            <th className="p-4 text-right text-rose-600">Max Loss</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {sortedMetrics.map((m) => {
                            const volStyle = getVolatilityStyle(m.volatility);
                            return (
                                <tr key={m.ticker} className="hover:bg-slate-50/80 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center border border-slate-200">
                                                {m.ticker.slice(0, 2)}
                                            </div>
                                            <span className="font-bold text-slate-800">{m.ticker}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-right font-mono text-slate-600 font-medium">
                                        {formatCurrency(m.currentPrice, currency, exchangeRate)}
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border ${volStyle.bg}`}>
                                            <span className={`font-mono font-bold text-sm ${volStyle.text}`}>
                                                {formatPercent(m.volatility)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <span className={`font-mono font-bold ${m.beta < 1 ? 'text-sky-600' : 'text-indigo-600'}`}>
                                            {m.beta.toFixed(2)}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-mono text-slate-500">
                                        {formatNumber(m.atr)}
                                    </td>
                                    <td className="p-4 text-right font-mono text-slate-500">
                                        {formatCurrency(m.stdDevDollar, currency, exchangeRate)}
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="inline-flex items-center gap-1.5 text-teal-600">
                                            <TrendingUp size={14} />
                                            <span className="font-mono font-bold">+{formatPercent(m.maxGain)}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="inline-flex items-center gap-1.5 text-rose-600">
                                            <TrendingDown size={14} />
                                            <span className="font-mono font-bold">{formatPercent(m.maxLoss)}</span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200">
                <div className="flex flex-wrap gap-6 text-xs text-slate-500 justify-end">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-teal-500"></span> Low Risk</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Medium Risk</span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-500"></span> High Risk</span>
                </div>
            </div>
        </div>
    );
};

export default MetricsTable;
