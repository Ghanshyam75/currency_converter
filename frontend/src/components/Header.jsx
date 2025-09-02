import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-2xl shadow-lg">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Currency Converter</h1>
              <p className="text-sm text-gray-600">Real-time exchange rates</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">Live Rates</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;