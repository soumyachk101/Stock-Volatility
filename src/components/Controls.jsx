import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { PRESETS, PERIODS } from '../utils/constants';

const Controls = ({
    tickers,
    setTickers,
    period,
    setPeriod,
    stocksData,
    setStocksData
}) => {
    const [inputTicker, setInputTicker] = useState('');

    const addStock = (e) => {
        e.preventDefault();
        const t = inputTicker.toUpperCase().trim();
        if (t && !tickers.includes(t) && tickers.length < 10) {
            setTickers([...tickers, t]);
            setInputTicker('');
        }
    };

    const removeStock = (t) => {
        setTickers(tickers.filter(ticker => ticker !== t));
        const newData = { ...stocksData };
        delete newData[t];
        setStocksData(newData);
    };

    const loadPreset = (presetName) => {
        setTickers(PRESETS[presetName]);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">

            {/* Top Row: Search & Presets */}
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-1 max-w-md">
                    <form onSubmit={addStock} className="flex gap-2">
                        <input
                            type="text"
                            value={inputTicker}
                            onChange={(e) => setInputTicker(e.target.value)}
                            placeholder="Enter symbol (e.g. NVDA)"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase"
                        />
                        <button type="submit" disabled={tickers.length >= 10} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">
                            <Plus size={18} /> Add
                        </button>
                    </form>
                    {tickers.length >= 10 && <p className="text-xs text-red-500 mt-1">Max 10 stocks allowed</p>}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-gray-600">Presets:</span>
                    {Object.keys(PRESETS).map(key => (
                        <button
                            key={key}
                            onClick={() => loadPreset(key)}
                            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
                        >
                            {key}
                        </button>
                    ))}
                </div>
            </div>

            {/* Selected Stocks */}
            <div className="flex flex-wrap gap-2">
                {tickers.map(t => (
                    <div key={t} className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-sm border border-blue-100">
                        <span className="font-semibold">{t}</span>
                        <button onClick={() => removeStock(t)} className="hover:text-red-500"><X size={14} /></button>
                    </div>
                ))}
                {tickers.length === 0 && <span className="text-sm text-gray-400 italic">No stocks selected. Add some to begin.</span>}
            </div>

            {/* Time Period */}
            <div className="flex gap-2 border-t pt-4">
                {PERIODS.map(p => (
                    <button
                        key={p.value}
                        onClick={() => setPeriod(p.value)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${period === p.value ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        {p.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Controls;
