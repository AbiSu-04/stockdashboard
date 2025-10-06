// components/PriceCard.js
export default function PriceCard({ symbol, latest }) {
  if (!latest) return null;
  const time = new Date(latest.t).toLocaleString();
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      borderRadius: 8, padding: 14, boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
      background: 'white'
    }}>
      <div style={{ fontSize: 36, fontWeight: 700 }}>
        {latest.price.toFixed(2)}
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>{symbol}</div>
        <div style={{ color: '#666', marginTop: 4 }}>As of {time}</div>
      </div>
    </div>
  );
}
