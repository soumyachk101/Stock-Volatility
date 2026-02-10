import React from 'react';
import { Activity } from 'lucide-react';

const Header = ({ useMock, setUseMock }) => {
    return (
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Activity className="text-blue-600" />
                    Stock Volatility Comparison
                </h1>
                <p className="text-sm text-gray-500 mt-1">Analyze risk metrics across multiple securities</p>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0">
                <button
                    onClick={() => setUseMock(!useMock)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${useMock ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}
                >
                    {useMock ? 'Demo Mode (Mock Data)' : 'Live Mode (API)'}
                </button>
            </div>
        </header>
    );
};

export default Header;
