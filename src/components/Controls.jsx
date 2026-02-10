import React, { useState } from 'react';
import { Plus, X, Search, Layers, Clock, TrendingUp, ChevronRight, Hash, DollarSign, Globe, Box, Cpu, Bitcoin } from 'lucide-react';
import { PRESETS, PERIODS, AVAILABLE_ASSETS } from '../utils/constants';

const Controls = ({
    tickers,
    setTickers,
    period,
    setPeriod,
    stocksData,
    setStocksData
}) => {
    const [inputTicker, setInputTicker] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Crypto');

    // Toggle logic: If exists, remove it. If not, add it (max 10).
    const toggleStock = (ticker) => {
        const upperTicker = ticker.toUpperCase().trim();
        if (tickers.includes(upperTicker)) {
            removeStock(upperTicker);
        } else {
            if (tickers.length >= 10) {
                alert("Max 10 assets allowed. Please remove one first.");
                return;
            }
            setTickers([...tickers, upperTicker]);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (inputTicker) {
            toggleStock(inputTicker);
            setInputTicker('');
        }
    };

    const removeStock = (tickerToRemove) => {
        setTickers(tickers.filter(t => t !== tickerToRemove));
        setStocksData(prev => {
            const temp = { ...prev };
            delete temp[tickerToRemove];
            return temp;
        });
    };

    const getCategoryIcon = (cat) => {
        switch (cat) {
            case 'Crypto': return <Bitcoin size={14} className="text-amber-500" />;
            case 'Tech Stocks': return <Cpu size={14} className="text-indigo-500" />;
            case 'Forex': return <DollarSign size={14} className="text-emerald-500" />;
            case 'Commodities': return <Box size={14} className="text-yellow-600" />;
            case 'Indices': return <Globe size={14} className="text-blue-500" />;
            default: return <Hash size={14} />;
        }
    };

    const getCategoryStyles = (cat) => {
        switch (cat) {
            case 'Crypto': return 'hover:border-amber-300 hover:shadow-amber-100/50';
            case 'Tech Stocks': return 'hover:border-indigo-300 hover:shadow-indigo-100/50';
            case 'Forex': return 'hover:border-emerald-300 hover:shadow-emerald-100/50';
            case 'Commodities': return 'hover:border-yellow-300 hover:shadow-yellow-100/50';
            default: return 'hover:border-teal-300 hover:shadow-teal-100/50';
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">

            <div className="flex flex-col xl:flex-row gap-8">

                <div className="flex-1 min-w-[280px]">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Search size={14} /> Manual Search
                    </h4>
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 transition duration-500 blur"></div>
                        <form onSubmit={handleFormSubmit} className="relative flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-500 transition-colors" size={18} />
                                <input
                                    type="text"
                                    value={inputTicker}
                                    onChange={(e) => setInputTicker(e.target.value)}
                                    placeholder="Enter Symbol (e.g. AAPL)"
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:bg-white outline-none uppercase font-bold text-slate-800 transition-all placeholder:text-slate-400 text-sm shadow-inner"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={tickers.length >= 10}
                                className="bg-slate-900 text-white px-6 rounded-xl hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold flex items-center gap-2 shadow-lg shadow-slate-200 active:scale-95"
                            >
                                <Plus size={18} /> <span className="hidden sm:inline">Add</span>
                            </button>
                        </form>
                    </div>
                </div>

                <div className="flex-[2] min-w-[300px]">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <TrendingUp size={14} /> Quick Market Access
                    </h4>

                    <div className="bg-slate-50/50 rounded-2xl p-2 border border-slate-200">
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-2 px-1">
                            {Object.keys(AVAILABLE_ASSETS).map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 text-xs font-bold rounded-lg whitespace-nowrap transition-all flex items-center gap-2 ${selectedCategory === cat
                                            ? 'bg-white text-slate-800 shadow-md border border-slate-100 ring-1 ring-slate-50'
                                            : 'text-slate-500 hover:bg-white/50 hover:text-slate-700'
                                        }`}
                                >
                                    {getCategoryIcon(cat)}
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 max-h-[140px] overflow-y-auto pr-1 pl-1 pb-1">
                            {AVAILABLE_ASSETS[selectedCategory].map(item => {
                                const isSelected = tickers.includes(item.value);
                                return (
                                    <button
                                        key={item.value}
                                        onClick={() => toggleStock(item.value)}
                                        className={`group relative text-left p-3 border rounded-xl transition-all duration-200 ${getCategoryStyles(selectedCategory)} ${isSelected
                                                ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500 shadow-inner'
                                                : 'bg-white border-slate-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <span className={`font-black text-[10px] uppercase tracking-wider ${isSelected ? 'text-teal-600' : 'text-slate-400'}`}>
                                                {item.value.split('-')[0].split('=')[0]}
                                            </span>
                                            {isSelected
                                                ? <div className="w-4 h-4 rounded-full bg-teal-500 text-white flex items-center justify-center"><X size={10} strokeWidth={3} /></div>
                                                : <Plus size={12} className="text-slate-300 group-hover:text-teal-500 transition-colors" />
                                            }
                                        </div>
                                        <span className={`block font-bold text-xs truncate ${isSelected ? 'text-teal-800' : 'text-slate-700 group-hover:text-slate-900'}`}>{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 mt-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-2">
                    <Clock size={14} /> Timeframe
                </span>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                    {PERIODS.map(p => {
                        const isActive = period === p.value;
                        return (
                            <button
                                key={p.value}
                                onClick={() => setPeriod(p.value)}
                                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${isActive
                                        ? 'bg-white text-teal-700 shadow-sm text-shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                                    }`}
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>

                <div className="ml-auto text-xs text-slate-400 font-medium italic">
                    {tickers.length} Assets Selected
                </div>
            </div>

        </div>
    );
};

export default Controls;
