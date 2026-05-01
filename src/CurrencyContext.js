import React, { createContext, useState } from 'react';

const CurrencyContext = createContext({
  defaultCurrencies: { from: 'USD', to: 'EUR' },
  setDefaultCurrencies: () => {},
});

export function CurrencyProvider({ children }) {
  const [defaultCurrencies, setDefaultCurrencies] = useState({
    from: 'USD',
    to: 'EUR',
  });

  return (
    <CurrencyContext.Provider value={{ defaultCurrencies, setDefaultCurrencies }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export default CurrencyContext;
