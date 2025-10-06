// pages/index.js
import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import PriceCard from '../components/PriceCard';

export default function Home() {
  const [symbol, setSymbol] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function fetchQuote(s) {
    setLoading(true);
    setErr('');
    try {
      const res = await fetch(`/api/quote?symbol=${s}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Error fetching');
      setData(json);
    } catch (e) {
      setErr(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!symbol) return;
    fetchQuote(symbol.toUpperCase());
  }

  let chartData = null;
  if (data && data.points) {
    chartData = {
      labels: data.points.map(p => p.t),
      datasets: [
        {
          label: `${data.symbol} Price`,
          data: data.points.map(p => p.price),
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.2)',
          tension: 0.2,
        },
      ],
    };
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: '0 16px' }}>
      <h1 style={{ textAlign: 'center' }}>📈 Stock Dashboard</h1>

      <form onSubmit={onSubmit} style={{ marginTop: 20, textAlign: 'center' }}>
        <input
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Enter ticker (AAPL, MSFT)"
          style={{ padding: 10, fontSize: 16 }}
        />
        <button type="submit" style={{ marginLeft: 8, padding: '10px 14px' }}>
          Lookup
        </button>
      </form>

      {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}
      {err && <p style={{ textAlign: 'center', color: 'red' }}>{err}</p>}

      {data && (
        <>
          <div style={{ marginTop: 24 }}>
            <PriceCard symbol={data.symbol} latest={data.latest} />
          </div>
          <div style={{ marginTop: 24, height: 400 }}>
            {chartData ? <Line data={chartData} /> : <p>No chart data.</p>}
          </div>
        </>
      )}
    </div>
  );
}
