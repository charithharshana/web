import { useEffect, useState } from 'react';

export const FALLBACK_EXCHANGE_RATE = {
  base: 'USD',
  quote: 'LKR',
  rate: 333.9225,
  provider: 'Google Finance',
  observedAt: '2026-12-29T02:00:54.000Z',
  sourceUrl: 'https://www.google.com/finance/quote/USD-LKR?hl=en',
  isFallback: true
};

const isValidRate = (value) => (
  value &&
  value.base === 'USD' &&
  value.quote === 'LKR' &&
  Number.isFinite(value.rate) &&
  value.rate > 100 &&
  value.rate < 1000 &&
  typeof value.provider === 'string' &&
  !Number.isNaN(Date.parse(value.observedAt))
);

export function useExchangeRate() {
  const [exchangeRate, setExchangeRate] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadRate() {
      try {
        const response = await fetch('/api/exchange-rate', {
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Exchange-rate service unavailable');
        const data = await response.json();
        if (!isValidRate(data)) throw new Error('Invalid exchange-rate response');
        setExchangeRate(data);
        setStatus(data.isFallback ? 'fallback' : 'ready');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setExchangeRate(FALLBACK_EXCHANGE_RATE);
          setStatus('fallback');
        }
      }
    }

    loadRate();
    return () => controller.abort();
  }, []);

  return { exchangeRate, status };
}

export function formatUsdEstimate(lkrAmount, rate) {
  if (!Number.isFinite(lkrAmount) || !Number.isFinite(rate) || rate <= 0) return null;
  return `${Math.ceil(lkrAmount / rate)}$`;
}

