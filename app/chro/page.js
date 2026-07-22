"use client";
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { CHRO, computeROI } from "@/lib/data";
import Stat from "@/components/Stat";

function riskColor(v) {
  if (v >= 70) return "#C0392B";
  if (v >= 60) return "#B8860B";
  return "#0B7A5B";
}

export default function ChroPage() {
  const [emp, setEmp] = useState(450);
  const [months, setMonths] = useState(6);
  const roi = computeROI({ employees: emp, months });

  return (
    <main className="wrap section-pad">
      <div className="eyebrow">Pillar 3 · Aarogya IQ</div>
      <div className="between" style={{ flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: 34, margin: "6px 0 2px" }}>CHRO Command Center</h1>
          <p className="muted" style={{ margin: 0 }}>{CHRO.company} · {CHRO.employees.toLocaleString("en-IN")} employees · fully anonymised (k≥10)</p>
        </div>
        <span className="tag" style={{ background: "var(--mint-soft)", color: "var(--mint)", alignSelf: "center" }}>
          No individual records — aggregates only
        </span>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", marginTop: 20 }}>
        <Stat value={`${Math.round(CHRO.enrolled / CHRO.employees * 100)}%`} label="Enrolled" sub={`${CHRO.enrolled.toLocaleString("en-IN")} of ${CHRO.employees.toLocaleString("en-IN")}`} accent="var(--teal)" />
        <Stat value={`${Math.round(CHRO.waeu * 100)}%`} label="Weekly active engaged" sub="WAEU" accent="var(--mint)" />
        <Stat value={CHRO.burnoutIndex} label="Burnout index" sub={`vs ${CHRO.nationalBurnout} national`} accent="var(--amber)" />
        <Stat value={`${Math.round(CHRO.riskAdjustedReach * 100)}%`} label="Risk-Adjusted Reach" sub="Top-risk decile engaged" accent="var(--blue)" />
      </div>

      <div className="two" style={{ marginTop: 18 }}>
        {/* dept risk */}
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 19, marginBottom: 4 }}>Department risk heatmap</h3>
          <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>Composite lifestyle-risk score by department</p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHRO.departments} margin={{ top: 8, right: 8, left: -14, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF0EA" />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: "#5C6B6A" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#5C6B6A" }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #DAD6C8", fontSize: 13 }} />
                <Bar dataKey="risk" radius={[5, 5, 0, 0]}>
                  {CHRO.departments.map((d, i) => <Cell key={i} fill={riskColor(d.risk)} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* chronic radar */}
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 19, marginBottom: 4 }}>Chronic Trend Radar</h3>
          <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>Prevalence now vs projected in 24 months</p>
          <table className="data">
            <thead><tr><th>Condition</th><th>Now</th><th>24-mo proj.</th><th>Δ</th></tr></thead>
            <tbody>
              {CHRO.chronicRadar.map((c) => {
                const delta = +(c.proj24 - c.now).toFixed(1);
                return (
                  <tr key={c.condition}>
                    <td style={{ fontWeight: 600 }}>{c.condition}</td>
                    <td className="mono">{c.now}%</td>
                    <td className="mono">{c.proj24}%</td>
                    <td><span className="tag" style={{ background: "var(--coral-soft)", color: "var(--coral)" }}>+{delta}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* GenAI insight + ROI */}
      <div className="two" style={{ marginTop: 18 }}>
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow">GenAI Insight Generator</div>
          <h3 style={{ fontSize: 19, margin: "6px 0 10px" }}>Plain-English answers, drafted for leadership</h3>
          <div style={{ padding: "10px 14px", background: "var(--paper)", borderRadius: 10, fontSize: 13.5 }}>
            <span className="mono muted">Query:</span> “What’s the primary driving health risk for our Bangalore engineering team?”
          </div>
          <ul style={{ margin: "12px 0 0", paddingLeft: 18 }}>
            {CHRO.insights.map((i) => (
              <li key={i} style={{ fontSize: 13.5, marginBottom: 7 }}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow">Hard ROI calculator</div>
          <h3 style={{ fontSize: 19, margin: "6px 0 10px" }}>What this returns to the CFO</h3>
          <label style={{ fontSize: 13.5, fontWeight: 600 }}>Active employees: <span className="mono">{emp.toLocaleString("en-IN")}</span></label>
          <input type="range" min="100" max="5000" step="50" value={emp} onChange={(e) => setEmp(+e.target.value)} />
          <label style={{ fontSize: 13.5, fontWeight: 600, display: "block", marginTop: 14 }}>Engagement window: <span className="mono">{months}</span> months</label>
          <input type="range" min="3" max="24" step="1" value={months} onChange={(e) => setMonths(+e.target.value)} />
          <div className="row" style={{ marginTop: 18 }}>
            <div className="card" style={{ padding: "14px 16px", flex: 1, borderLeft: "4px solid var(--mint)" }}>
              <div className="kpi" style={{ fontSize: 24, color: "var(--mint)" }}>₹{(roi.absenteeism / 100000).toFixed(1)}L</div>
              <div className="muted" style={{ fontSize: 12.5 }}>Reduced absenteeism</div>
            </div>
            <div className="card" style={{ padding: "14px 16px", flex: 1, borderLeft: "4px solid var(--blue)" }}>
              <div className="kpi" style={{ fontSize: 24, color: "var(--blue)" }}>₹{(roi.premium / 100000).toFixed(1)}L</div>
              <div className="muted" style={{ fontSize: 12.5 }}>Premium optimisation</div>
            </div>
          </div>
          <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>
            Illustrative. Premium optimisation is realised from measured drops in the claims ratio, not
            promised up front — and never double-counted against SaaS margin.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 18, marginTop: 18, background: "var(--coral-soft)", borderColor: "var(--coral)" }}>
        <strong style={{ color: "var(--coral)" }}>Privacy attack blocked.</strong>{" "}
        <span style={{ fontSize: 14 }}>
          Attempting to filter this dashboard down to an individual returns nothing — the data layer enforces
          a minimum group size of k≥10 with differential-privacy noise, and progress scores are never exposed
          to management.
        </span>
      </div>
    </main>
  );
}
