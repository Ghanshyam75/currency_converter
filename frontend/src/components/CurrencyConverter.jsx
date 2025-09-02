import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Calculator, Loader2, AlertCircle } from 'lucide-react';

const CurrencyConverter = ({ currencies, loading }) => {
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [result, setResult] = useState(null);
  const [converting, setConverting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (currencies.length > 0 && amount) {
      handleConvert();
    }
  }, [fromCurrency, toCurrency, currencies]);

  const handleConvert = async () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      setConverting(true);
      setError(null);
      
      const response = await fetch('http://localhost:5000/api/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromCurrency,
          to: toCurrency,
          amount: parseFloat(amount)
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setResult(data.result);
      } else {
        setError(data.error || 'Conversion failed');
      }
    } catch (err) {
      setError('Unable to convert. Please try again.');
    } finally {
      setConverting(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="glass-effect rounded-3xl p-8 shadow-xl">
          <div className="flex items-center justify-center space-x-3">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            <span className="text-lg font-medium text-gray-700">Loading currencies...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Main Converter Card */}
      <div className="glass-effect rounded-3xl p-8 shadow-xl mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Convert Currency</h2>
          <p className="text-gray-600">Get real-time exchange rates for any currency</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* From Currency */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">From</label>
            <div className="space-y-3">
              <select 
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
              
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={handleConvert}
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-medium"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex items-center justify-center md:col-span-2 md:order-3">
            <button
              onClick={swapCurrencies}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
            >
              <ArrowUpDown className="w-6 h-6 text-white group-hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>

          {/* To Currency */}
          <div className="space-y-4 md:order-2">
            <label className="block text-sm font-medium text-gray-700">To</label>
            <div className="space-y-3">
              <select 
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
              
              <div className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-lg font-medium text-gray-700">
                {converting ? (
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Converting...</span>
                  </div>
                ) : result ? (
                  formatCurrency(result.convertedAmount, toCurrency)
                ) : (
                  '0.00'
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Convert Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handleConvert}
            disabled={converting}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:scale-100 font-medium flex items-center space-x-2"
          >
            {converting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Calculator className="w-5 h-5" />
            )}
            <span>{converting ? 'Converting...' : 'Convert Now'}</span>
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
      </div>

      {/* Result Card */}
      {result && !error && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-100">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Conversion Result</h3>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {formatCurrency(result.amount, result.from)} = {formatCurrency(result.convertedAmount, result.to)}
              </div>
              
              <div className="text-lg text-gray-600">
                1 {result.from} = {result.rate.toFixed(4)} {result.to}
              </div>
            </div>
            
            <p className="text-sm text-gray-500">
              Last updated: {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;