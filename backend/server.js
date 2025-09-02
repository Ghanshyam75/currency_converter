import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Free API key from exchangerate-api.com (you can get a free one)
const API_KEY = 'cur_live_kxxz3NsxDwcRCuCObwGmzZtPh0hmaxMaXKN6TOhG'; // In production, use environment variables
const BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

// Get all supported currencies
app.get('/api/currencies', async (req, res) => {
  try {
    const response = await fetch(`${BASE_URL}/USD`);
    const data = await response.json();
    
    const currencies = Object.keys(data.rates).map(code => ({
      code,
      name: getCurrencyName(code)
    }));
    
    res.json({
      success: true,
      currencies: currencies.sort((a, b) => a.code.localeCompare(b.code))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch currencies'
    });
  }
});

// Convert currency
app.post('/api/convert', async (req, res) => {
  try {
    const { from, to, amount } = req.body;
    
    if (!from || !to || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters'
      });
    }

    const response = await fetch(`${BASE_URL}/${from}`);
    const data = await response.json();
    
    if (!data.rates[to]) {
      return res.status(400).json({
        success: false,
        error: 'Invalid currency code'
      });
    }
    
    const rate = data.rates[to];
    const convertedAmount = (parseFloat(amount) * rate).toFixed(2);
    
    res.json({
      success: true,
      result: {
        from,
        to,
        amount: parseFloat(amount),
        convertedAmount: parseFloat(convertedAmount),
        rate,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Conversion failed'
    });
  }
});

// Helper function to get currency names
function getCurrencyName(code) {
  const currencyNames = {
    'USD': 'US Dollar',
    'EUR': 'Euro',
    'GBP': 'British Pound',
    'JPY': 'Japanese Yen',
    'AUD': 'Australian Dollar',
    'CAD': 'Canadian Dollar',
    'CHF': 'Swiss Franc',
    'CNY': 'Chinese Yuan',
    'SEK': 'Swedish Krona',
    'NZD': 'New Zealand Dollar',
    'MXN': 'Mexican Peso',
    'SGD': 'Singapore Dollar',
    'HKD': 'Hong Kong Dollar',
    'NOK': 'Norwegian Krone',
    'TRY': 'Turkish Lira',
    'RUB': 'Russian Ruble',
    'INR': 'Indian Rupee',
    'BRL': 'Brazilian Real',
    'ZAR': 'South African Rand',
    'KRW': 'South Korean Won'
  };
  
  return currencyNames[code] || code;
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});