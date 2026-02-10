import React from 'react';
import { Heart, Github, Twitter, ExternalLink, Code } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white rounded-2xl shadow-sm border border-slate-200 mt-8 p-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></div>
                    <span className="text-slate-500 text-sm font-medium">
                        © 2026 <span className="text-slate-800 font-bold">Stock Volatility</span> Tool
                    </span>
                </div>

                <div className="text-center">
                    <p className="text-xs text-slate-400 max-w-md">
                        Data provided by Yahoo Finance (via Proxy) or Simulated.
                        <span className="text-amber-600 block mt-1 font-medium">
                            For educational purposes only. Not financial advice.
                        </span>
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors" title="GitHub">
                        <Github size={18} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" title="Twitter">
                        <Twitter size={18} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors" title="Documentation">
                        <ExternalLink size={18} />
                    </a>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                <div className="flex flex-col items-center gap-1">
                    <p className="text-xs text-slate-500 flex items-center justify-center gap-1 font-medium">
                        Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> for traders & investors.
                    </p>
                    <p className="text-xs text-slate-600 font-bold flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 mt-1">
                        <Code size={12} className="text-teal-600" />
                        Built by Soumya
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
