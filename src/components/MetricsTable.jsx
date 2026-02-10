import React from 'react';
import { Download } from 'lucide-react';
import { COLORS } from '../utils/constants';
import { formatCurrency, formatPercent, formatNumber } from '../utils/calculations';

const MetricsTable = ({ metrics, period }) => {
    const exportCSV = () => {
        const headers = ['Ticker', 'Price', 'Volatility %', 'Beta', 'ATR', 'Std Dev $', 'Ann. Return %', 'Max The. Gain %', 'Max Day Loss %'];
        const rows = metrics.map(m => [
            m.ticker, m.currentPrice.toFixed(2), m.volatility.toFixed(2), m.beta.toFixed(2),
            m.atr.toFixed(2), m.stdDevDollar.toFixed(2), m.meanReturn.toFixed(2),
            m.maxGain.toFixed(2), m.maxLoss.toFixed(2)
        ]);
        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `volatility_analysis_${period}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">Detailed Metrics</h3>
                <button
                    onClick={exportCSV}
                    className="flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                >
                    <Download size={16} /> Export CSV
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                            <th className="p-4 border-b font-medium">Ticker</th>
                            <th className="p-4 border-b font-medium text-right">Price</th>
                            <th className="p-4 border-b font-medium text-right">Volatility</th>
                            <th className="p-4 border-b font-medium text-right">Beta</th>
                            <th className="p-4 border-b font-medium text-right">ATR</th>
                            <th className="p-4 border-b font-medium text-right">Std Dev ($)</th>
                            <th className="p-4 border-b font-medium text-right">Max Gain</th>
                            <th className="p-4 border-b font-medium text-right">Max Loss</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {[...metrics].sort((a, b) => b.volatility - a.volatility).map((m) => (
                            <tr key={m.ticker} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 font-bold text-gray-900">{m.ticker}</td>
                                <td className="p-4 text-right font-mono text-gray-700">{formatCurrency(m.currentPrice)}</td>
                                <td className="p-4 text-right font-mono font-medium" style={{
                                    color: m.volatility < 20 ? COLORS.lowVolatility :
                                        m.volatility < 40 ? COLORS.mediumVolatility : COLORS.highVolatility
                                }}>
                                    {formatPercent(m.volatility)}
                                </td>
                                <td className="p-4 text-right font-mono text-gray-700">{m.beta.toFixed(2)}</td>
                                <td className="p-4 text-right font-mono text-gray-700">{formatNumber(m.atr)}</td>
                                <td className="p-4 text-right font-mono text-gray-700">{formatCurrency(m.stdDevDollar)}</td>
                                <td className="p-4 text-right font-mono text-green-600">+{formatPercent(m.maxGain)}</td>
                                <td className="p-4 text-right font-mono text-red-600">{formatPercent(m.maxLoss)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MetricsTable;
