"use client";
import { useState, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { TWIN_TRAJECTORY, WHATIF_DEFAULT } from "@/lib/data";

export default function Twin() {
  const [carbCut, setCarbCut] = useState(WHATIF_DEFAULT.carbCut);
  const [steps, setSteps] = useState(WHATIF_DEFAULT.extraSteps);

  // Front-end "simulation": more carb-cut + steps bend the optimized curve down further.
  const data = useMemo(() => {
    const potency = carbCut / 20 + steps / 3000; // ~2.0 at defaults
    return TWIN_TRAJECTORY.map((pt, i) => {
      const drift = i * 0.44; // baseline worsens over time
      const improve = i * 0.63 * (potency / 2);
      return {
        day: pt.day,
        baseline: +(TWIN_TRAJECTORY[0].baseline + drift).toFixed(1),
        optimized: +(TWIN_TRAJECTORY[0].baseline + drift - improve * 2).toFixed(1),
      };
    });
  }, [carbCut, steps]);

  const end = data[data.length - 1];
  const gap = +(end.baseline - end.optimized).toFixed(1);

  return (
    <main className="wrap section-pad">
      <div className="eyebrow">Pillar 2 · Digital Health Twin</div>
      <h1 style={{ fontSize: 34, margin: "6px 0 4px", maxWidth: "18ch" }}>What-If Studio</h1>
      <p className="muted" style={{ maxWidth: "60ch" }}>
        A personalised in-silico model projects your biological age across 90 days. Move the sliders to
        simulate a change; the engine recomputes instantly and serves the single most effective change as
        tomorrow’s quest.
      </p>

      <div className="two" style={{ marginTop: 22 }}>
        <div className="card" style={{ padding: 22 }}>
          <div className="between">
            <h3 style={{ fontSize: 19 }}>Biological-age trajectory</h3>
            <span className="tag" style={{ background: "var(--mint-soft)", color: "var(--mint)" }}>
              −{gap} yrs at day 90
            </span>
          </div>
          <div style={{ height: 300, marginTop: 12 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF0EA" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#5C6B6A" }} />
                <YAxis domain={[30, 37]} tick={{ fontSize: 12, fill: "#5C6B6A" }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #DAD6C8", fontSize: 13 }} />
                <Line type="monotone" dataKey="baseline" name="If nothing changes"
                  stroke="#C0392B" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="optimized" name="With your changes"
                  stroke="#0B7A5B" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="row" style={{ fontSize: 12.5, marginTop: 4 }}>
            <span><span style={{ color: "#C0392B", fontWeight: 700 }}>—</span> If nothing changes</span>
            <span><span style={{ color: "#0B7A5B", fontWeight: 700 }}>—</span> With your changes</span>
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: 19, marginBottom: 4 }}>Run a simulation</h3>
          <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>
            “What happens if I cut refined carbs and add steps?”
          </p>

          <label style={{ fontSize: 13.5, fontWeight: 600 }}>
            Cut refined carbs by <span className="mono">{carbCut}%</span>
          </label>
          <input type="range" min="0" max="40" step="5" value={carbCut}
            onChange={(e) => setCarbCut(+e.target.value)} />

          <label style={{ fontSize: 13.5, fontWeight: 600, display: "block", marginTop: 16 }}>
            Add <span className="mono">{steps.toLocaleString("en-IN")}</span> steps/day
          </label>
          <input type="range" min="0" max="6000" step="500" value={steps}
            onChange={(e) => setSteps(+e.target.value)} />

          <div style={{ marginTop: 20, padding: "14px 16px", background: "var(--paper)", borderRadius: 10 }}>
            <div className="muted" style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".08em" }}>
              Tomorrow’s recommended quest
            </div>
            <div style={{ fontWeight: 600, fontSize: 15, marginTop: 4 }}>
              {carbCut >= steps / 200
                ? "Swap one refined-carb meal for a millet/dal option"
                : `Add a ${Math.round(steps / 1000) * 10}-minute post-lunch walk`}
            </div>
            <div className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>
              Projected biological age at day 90: <strong>{end.optimized} yrs</strong> vs {end.baseline} on the current path.
            </div>
          </div>
        </div>
      </div>

      {/* generative content + safety */}
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", marginTop: 18 }}>
        {[
          { h: "CalmVoice", d: "If rPPG scans flag stress, one of 10 medically-approved grounding audio tracks is queued — no real-time generation, no hallucination risk.", tag: "Audio" },
          { h: "Avatar Coach", d: "A split render shows your current biological velocity beside an optimised future-self that reflects milestone adherence.", tag: "Visual" },
          { h: "FutureSelf", d: "Two-path visualisation makes the cost of drift and the payoff of change tangible, not abstract.", tag: "Visual" },
          { h: "Data-scarcity fallback", d: "No wearable? The engine hides exact numbers and shows directional trend regions with wider confidence bands until a baseline is built.", tag: "Safety" },
        ].map((c) => (
          <div key={c.h} className="card" style={{ padding: 18 }}>
            <span className="tag" style={{ background: "#ECEAF3", color: "#5B4B8A" }}>{c.tag}</span>
            <h4 style={{ fontSize: 16, margin: "8px 0 4px" }}>{c.h}</h4>
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>{c.d}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
