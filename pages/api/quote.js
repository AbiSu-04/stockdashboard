// pages/api/quote.js
export default async function handler(req, res) {
  const { symbol } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Missing symbol' });
  }

  const API_KEY = process.env.ALPHA_VANTAGE_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({ error: 'Server missing API key' });
  }

  try {
    const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${encodeURIComponent(
      symbol
    )}&interval=5min&outputsize=compact&apikey=${API_KEY}`;

    const r = await fetch(url);
    const data = await r.json();

    if (data['Note'] || data['Error Message'] || !data['Time Series (5min)']) {
      return res.status(502).json({ error: 'API error', info: data });
    }

    const series = data['Time Series (5min)'];
    const points = Object.keys(series)
      .map((ts) => ({
        t: ts,
        price: parseFloat(series[ts]['4. close']),
      }))
      .sort((a, b) => new Date(a.t) - new Date(b.t));

    const latest = points[points.length - 1] || null;

    res.status(200).json({ symbol, latest, points });
  } catch (err) {
    console.error('quote error', err);
    res.status(500).json({ error: 'internal error' });
  }
}
