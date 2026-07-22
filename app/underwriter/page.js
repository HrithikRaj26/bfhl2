"use client";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";
import { UNDERWRITER, BUSINESS, GUARDIAN_LAYERS } from "@/lib/data";
import Stat from "@/components/Stat";

export default function Underwriter() {
  const w = UNDERWRITER.walkthrough;
  return (
    <main className="wrap section-pad">
      <div className="eyebrow">Pillar 4 · Underwriter Cockpit</div>
      <h1 style={{ fontSize: 34, margin: "6px 0 2px" }}>Causal pricing against a holdout</h1>
      <p className="muted" style={{ maxWidth: "62ch" }}>
        {UNDERWRITER.account} · {UNDERWRITER.lives.toLocaleString("en-IN")} lives. Premiums move on a
        measured differential versus a matched control group — not on a marketing promise.
      </p>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", marginTop: 20 }}>
        <Stat value="90%→70%" label="ICR over 3 years" sub="Group claims ratio" accent="var(--mint)" />
        <Stat value="₹5.4 Cr" label="High-risk 20% claims" sub="Year-0 concentration" accent="var(--coral)" />
        <Stat value={`${UNDERWRITER.holdout.delta}%`} label="Holdout delta" sub="Participants vs control, Yr 1" accent="var(--blue)" />
        <Stat value="₹1.49 Cr" label="Claims avoided by Yr 3" sub="vs Year-0 baseline" accent="var(--teal)" />
      </div>

      <div className="two" style={{ marginTop: 18 }}>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 19, marginBottom: 4 }}>ICR walkthrough</h3>
          <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>Claims (₹ Cr) and ICR (%) over three years</p>
          <div style={{ height: 270 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={w} margin={{ top: 8, right: 12, left: -10, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF0EA" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#5C6B6A" }} />
                <YAxis yAxisId="l" domain={[4, 8]} tick={{ fontSize: 11, fill: "#5C6B6A" }} />
                <YAxis yAxisId="r" orientation="right" domain={[60, 95]} tick={{ fontSize: 11, fill: "#5C6B6A" }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #DAD6C8", fontSize: 13 }} />
                <Line yAxisId="l" type="monotone" dataKey="claims" name="Claims ₹Cr" stroke="#1560B4" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line yAxisId="r" type="monotone" dataKey="icr" name="ICR %" stroke="#0B7A5B" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ padding: 6 }}>
          <table className="data">
            <thead><tr><th>Year</th><th>Premium</th><th>Claims</th><th>ICR</th></tr></thead>
            <tbody>
              {w.map((r) => (
                <tr key={r.year}>
                  <td style={{ fontWeight: 600 }}>{r.year}<div className="muted" style={{ fontSize: 11.5, fontWeight: 400 }}>{r.note}</div></td>
                  <td className="mono">₹{r.premium}Cr</td>
                  <td className="mono">₹{r.claims}Cr</td>
                  <td><span className="tag" style={{
                    background: r.icr <= 75 ? "var(--mint-soft)" : r.icr <= 85 ? "var(--amber-soft)" : "var(--coral-soft)",
                    color: r.icr <= 75 ? "var(--mint)" : r.icr <= 85 ? "var(--amber)" : "var(--coral)",
                  }}>{r.icr}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>
        Strategic caveat: presented as a balanced 3-year path, not a Year-1 turnaround. Year-1 claims
        optimisation alone does not offset integration fees — the account carries a ~2.7× value case once
        premium adjustments and productivity gains are included.
      </p>

      {/* business roadmap */}
      <h3 style={{ fontSize: 21, margin: "28px 0 12px" }}>Pillar 5 · 5-year business roadmap</h3>
      <div className="two">
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 18, marginBottom: 4 }}>Revenue vector (₹ Cr)</h3>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BUSINESS.revenue} margin={{ top: 8, right: 8, left: -14, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF0EA" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#5C6B6A" }} />
                <YAxis tick={{ fontSize: 11, fill: "#5C6B6A" }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #DAD6C8", fontSize: 13 }} />
                <Bar dataKey="rev" name="Revenue ₹Cr" radius={[5, 5, 0, 0]} fill="#0B3B3C" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="row" style={{ marginTop: 6 }}>
            <span className="muted" style={{ fontSize: 12.5 }}>SAM ₹{BUSINESS.sam.toLocaleString("en-IN")} Cr</span>
            <span className="muted" style={{ fontSize: 12.5 }}>·  Year-5 SOM ₹{BUSINESS.som} Cr</span>
            <span className="muted" style={{ fontSize: 12.5 }}>·  LTV/CAC ~{BUSINESS.unit.ltvCac}×</span>
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 18, marginBottom: 10 }}>Employee activation funnel</h3>
          {BUSINESS.funnel.map((f, i) => (
            <div key={f.stage} style={{ marginBottom: 12 }}>
              <div className="between" style={{ fontSize: 13.5 }}>
                <span>{f.stage}</span>
                <span className="mono">{f.lives} · {f.pct}%</span>
              </div>
              <div className="bar-track" style={{ marginTop: 4 }}>
                <div className="bar-fill" style={{ width: `${f.pct}%`, background: ["#0B3B3C", "#12585A", "#1560B4", "#0B7A5B"][i] }} />
              </div>
            </div>
          ))}
          <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>
            Runs through existing Vidal corporate comms and on-site Health Saathi networks, keeping
            per-user acquisition cost near zero.
          </p>
        </div>
      </div>

      {/* guardian */}
      <h3 style={{ fontSize: 21, margin: "28px 0 12px" }}>Guardian · 5-layer hallucination-safety stack</h3>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))" }}>
        {GUARDIAN_LAYERS.map((l) => (
          <div key={l.n} className="card" style={{ padding: 16, borderTop: "4px solid var(--teal)" }}>
            <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>Layer {l.n}</span>
            <h4 style={{ fontSize: 15, margin: "4px 0 6px" }}>{l.name}</h4>
            <p className="muted" style={{ fontSize: 12.5, margin: 0 }}>{l.does}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
