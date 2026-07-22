export default function Stat({ value, label, sub, accent = "var(--teal)" }) {
  return (
    <div className="card" style={{ padding: "16px 18px", borderLeft: `4px solid ${accent}` }}>
      <div className="kpi" style={{ color: accent }}>{value}</div>
      <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>{label}</div>
      {sub && <div className="muted" style={{ fontSize: 12.5, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}
