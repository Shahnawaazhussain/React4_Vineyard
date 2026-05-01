import React, { useState, useEffect, useMemo, useContext } from 'react';
import './App.css';
import CurrencyContext, { CurrencyProvider } from './CurrencyContext';

const currencyOptions = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'AUD',
  'CAD',
  'CHF',
  'CNY',
  'INR',
  'NZD',
  'SEK',
  'SGD',
  'MXN',
  'BRL',
];

const CurrencySelect = React.memo(({ label, value, options, onChange }) => (
  <label className="field">
    <span>{label}</span>
    <select value={value} onChange={onChange}>
      {options.map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  </label>
));

function Converter() {
  const { defaultCurrencies, setDefaultCurrencies } = useContext(CurrencyContext);
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState(defaultCurrencies.from);
  const [toCurrency, setToCurrency] = useState(defaultCurrencies.to);
  const [rates, setRates] = useState({});
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRates = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (data.result !== 'success') {
        throw new Error(data.error?.type || 'API response error');
      }

      setRates(data.rates || {});
      setLastUpdated(data.time_last_update_utc || 'n/a');
    } catch (err) {
      setError(
        `Unable to load exchange rates. ${err.message || ''}`.trim() ||
          'Unable to load exchange rates. Please check your connection and try again.'
      );
      setRates({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
    const interval = setInterval(fetchRates, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDefaultCurrencies({ from: fromCurrency, to: toCurrency });
  }, [fromCurrency, toCurrency, setDefaultCurrencies]);

  const conversionRate = useMemo(() => {
    if (!rates[fromCurrency] || !rates[toCurrency]) {
      return null;
    }
    return rates[toCurrency] / rates[fromCurrency];
  }, [rates, fromCurrency, toCurrency]);

  const convertedAmount = useMemo(() => {
    if (conversionRate === null) {
      return '--';
    }
    return (amount * conversionRate).toFixed(4);
  }, [amount, conversionRate]);

  return (
    <div className="App">
      <div className="converter-card">
        <h1>Real-Time Currency Converter</h1>

        <div className="row">
          <CurrencySelect
            label="From"
            value={fromCurrency}
            options={currencyOptions}
            onChange={(e) => setFromCurrency(e.target.value)}
          />
          <CurrencySelect
            label="To"
            value={toCurrency}
            options={currencyOptions}
            onChange={(e) => setToCurrency(e.target.value)}
          />
        </div>

        <label className="field">
          <span>Amount</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
          />
        </label>

        <div className="result-box">
          <p className="result-label">Converted Amount</p>
          <p className="result-value">
            {loading ? 'Loading...' : error ? '--' : `${convertedAmount} ${toCurrency}`}
          </p>
        </div>

        <div className="rate-info">
          <p>
            {loading
              ? 'Fetching latest exchange rates...'
              : error
              ? error
              : `1 ${fromCurrency} = ${conversionRate?.toFixed(4) ?? '--'} ${toCurrency}`}
          </p>
          <p>Last updated: {lastUpdated || 'n/a'}</p>
        </div>

        <button className="refresh-button" onClick={fetchRates} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Rates'}
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <CurrencyProvider>
      <Converter />
    </CurrencyProvider>
  );
}

export default App;
