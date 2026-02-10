import React from 'react';
import { Activity, Zap, Database, Globe } from 'lucide-react';

const Header = ({ useMock, setUseMock, currency, setCurrency }) => {

    const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'INR'];

    return (
        <header className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-50"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

                <div className="flex items-center gap-4 group">
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 ring-1 ring-slate-50 group-hover:scale-105 transition-transform duration-300">
                            <img src="/logo.png" alt="Stock Volatility" className="w-10 h-10 object-contain" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-slate-800">
                            Stock <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">Volatility</span>
                        </h1>
                        <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1.5 font-medium">
                            <Zap size={14} className="text-amber-500 fill-amber-500" />
                            Advanced Risk Analytics
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">

                    <div className="flex items-center bg-slate-50 p-1 rounded-lg border border-slate-200">
                        <span className="px-2 text-slate-400">
                            <Globe size={14} />
                        </span>
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer py-1 pr-2"
                        >
                            {currencies.map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={() => setUseMock(!useMock)}
                        className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg border transition-all duration-200 ${useMock
                            ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            }`}
                    >
                        <Database size={14} />
                        {useMock ? 'Demo Mode' : 'Live Data'}
                    </button>

                </div>
            </div>
        </header>
    );
};

export default Header;
