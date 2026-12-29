const FALLBACK_RATE = 333.9225;
const FALLBACK_OBSERVED_AT = '2026-12-29T02:00:54.000Z';
const MAX_RESPONSE_BYTES = 2000000;
const FETCH_TIMEOUT_MS = 8000;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

function validRate(rate) {
  return Number.isFinite(rate) && rate > 100 && rate < 1000;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal, redirect: 'follow' });
    return { response, controller, timeout };
  } catch (error) {
    clearTimeout(timeout);
    throw error;
  }
}

function clearFetchTimeout(request) {
  clearTimeout(request.timeout);
}

async function readBoundedText(response) {
  if (!response.ok || !response.body) throw new Error('Upstream response unavailable');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_RESPONSE_BYTES) {
      await reader.cancel();
      throw new Error('Upstream response too large');
    }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

function decodeHtml(value) {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x202f;|&#8239;|&thinsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseGoogleFinance(html) {
  const heading = 'United States Dollar / Sri Lankan Rupee';
  const headingIndex = html.indexOf(heading);
  if (headingIndex < 0) throw new Error('Google Finance pair not found');

  const section = html.slice(headingIndex, headingIndex + 4000);
  const rateMatch = section.match(/<div\s+class="N6SYTe">\s*<span\s+jsname="Pdsbrc"[^>]*>\s*<span>\s*(\d+(?:\.\d+)?)\s*<\/span>\s*<\/span>\s*<\/div>/i);
  if (!rateMatch) throw new Error('Google Finance rate not found');
  const rate = Number(rateMatch[1]);
  if (!validRate(rate)) throw new Error('Google Finance rate outside accepted range');

  const timeMatch = section.match(/<div\s+class="jZZ2de">([^<]+)<\/div>/i);
  let observedAt = null;
  if (timeMatch) {
    const timeText = decodeHtml(timeMatch[1]);
    const withYear = /^\w{3}\s+\d{1,2},/.test(timeText)
      ? timeText.replace(/^(\w{3}\s+\d{1,2},)/, `$1 ${new Date().getUTCFullYear()},`)
      : timeText;
    observedAt = new Date(`${withYear.replace(/\s+UTC$/, '')} UTC`);
  }

  return {
    base: 'USD',
    quote: 'LKR',
    rate,
    provider: 'Google Finance',
    sourceUrl: 'https://www.google.com/finance/quote/USD-LKR?hl=en',
    observedAt: observedAt && !Number.isNaN(observedAt.getTime()) ? observedAt.toISOString() : new Date().toISOString(),
    isFallback: false
  };
}

async function getGoogleRate() {
  const request = await fetchWithTimeout('https://www.google.com/finance/quote/USD-LKR?hl=en', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; MountainBreezeRateCheck/1.0)',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9'
    }
  });
  try {
    if (request.response.url.includes('/sgsync')) throw new Error('Google Finance sync check');
    return parseGoogleFinance(await readBoundedText(request.response));
  } finally {
    clearFetchTimeout(request);
  }
}

async function getFallbackRate() {
  const request = await fetchWithTimeout('https://open.er-api.com/v6/latest/USD', {
    headers: { Accept: 'application/json' }
  });
  let data;
  try {
    data = await request.response.json();
  } finally {
    clearFetchTimeout(request);
  }
  const rate = Number(data?.rates?.LKR);
  if (data?.result !== 'success' || data?.base_code !== 'USD' || !validRate(rate)) {
    throw new Error('Fallback exchange rate unavailable');
  }
  const observedAt = new Date(data.time_last_update_unix * 1000);
  return {
    base: 'USD',
    quote: 'LKR',
    rate,
    provider: 'ExchangeRate-API',
    sourceUrl: 'https://www.exchangerate-api.com/docs/free',
    observedAt: Number.isNaN(observedAt.getTime()) ? new Date().toISOString() : observedAt.toISOString(),
    isFallback: true
  };
}

export async function onRequestGet(context) {
  const cacheKey = new Request(new URL('/api/exchange-rate', context.request.url).toString());
  const cache = caches.default;

  try {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  } catch (error) {
    console.warn(JSON.stringify({ message: 'Exchange-rate cache read failed', error: error.message }));
  }

  let data;
  try {
    data = await getGoogleRate();
  } catch (googleError) {
    console.warn(JSON.stringify({ message: 'Google Finance refresh failed; trying fallback provider', error: googleError.message }));
    try {
      data = await getFallbackRate();
    } catch (fallbackError) {
      console.error(JSON.stringify({ message: 'All live exchange-rate providers failed; using labeled fallback', googleError: googleError.message, fallbackError: fallbackError.message }));
      data = {
        base: 'USD',
        quote: 'LKR',
        rate: FALLBACK_RATE,
        provider: 'Google Finance',
        sourceUrl: 'https://www.google.com/finance/quote/USD-LKR?hl=en',
        observedAt: FALLBACK_OBSERVED_AT,
        isFallback: true
      };
    }
  }

  const response = jsonResponse(data);
  try {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  } catch (error) {
    console.warn(JSON.stringify({ message: 'Exchange-rate cache write failed', error: error.message }));
  }
  return response;
}

export async function onRequest(context) {
  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }
  return onRequestGet(context);
}
