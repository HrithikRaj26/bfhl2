"use client";
import { useState } from "react";
import {
  PERSONAS, TIERS, TODAY_QUEST, REPORT_DEBRIEF, DAILY_PILLARS, SQUADS,
} from "@/lib/data";

const STATUS = {
  low: { c: "var(--coral)", s: "var(--coral-soft)", t: "Low" },
  watch: { c: "var(--amber)", s: "var(--amber-soft)", t: "Watch" },
  ok: { c: "var(--mint)", s: "var(--mint-soft)", t: "OK" },
};

export default function EmployeeApp() {
  const [pid, setPid] = useState("rahul");
  const [done, setDone] = useState(false);
  const [claimed, setClaimed] = useState([]);
  const p = PERSONAS.find((x) => x.id === pid);
  const tier = TIERS[p.tier];
  const coins = p.coins + (done ? TODAY_QUEST.reward : 0) +
    claimed.reduce((a, i) => a + TODAY_QUEST.bonus[i].reward, 0);

  return (
    <main className="wrap section-pad">
      {/* persona switcher */}
      <div className="eyebrow">The employee app · pick a persona</div>
      <div className="row" style={{ margin: "10px 0 22px" }}>
        {PERSONAS.map((x) => {
          const active = x.id === pid;
          const t = TIERS[x.tier];
          return (
            <button key={x.id} onClick={() => { setPid(x.id); setDone(false); setClaimed([]); }}
              className="card" style={{
                padding: "10px 14px", display: "flex", gap: 10, alignItems: "center",
                border: active ? `2px solid ${t.color}` : "1px solid var(--rule)",
                background: active ? t.soft : "#fff",
              }}>
              <span style={{
                width: 34, height: 34, borderRadius: "50%", background: t.color, color: "#fff",
                display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13,
              }}>{x.avatar}</span>
              <span style={{ textAlign: "left" }}>
                <span style={{ fontWeight: 600, fontSize: 13.5, display: "block" }}>{x.name}</span>
                <span className="muted" style={{ fontSize: 12 }}>{x.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* persona banner */}
      <div className="card" style={{ padding: 20, marginBottom: 18, borderTop: `4px solid ${tier.color}` }}>
        <div className="between" style={{ flexWrap: "wrap" }}>
          <div>
            <span className="tag" style={{ background: tier.soft, color: tier.color }}>{tier.label}</span>
            <h2 style={{ fontSize: 24, margin: "8px 0 2px" }}>{p.name}</h2>
            <div className="muted" style={{ fontSize: 13.5 }}>{p.context} · {p.mode} · {p.hardware}</div>
            <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>Core loop: {p.loop}</div>
          </div>
          <div className="row">
            <div style={{ textAlign: "center" }}>
              <div className="kpi" style={{ color: "var(--amber)" }}>{coins.toLocaleString("en-IN")}</div>
              <div className="muted" style={{ fontSize: 12 }}>Health Coins</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="kpi" style={{ color: "var(--mint)" }}>{p.streak}🔥</div>
              <div className="muted" style={{ fontSize: 12 }}>day streak</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="kpi">{p.bioAge}</div>
              <div className="muted" style={{ fontSize: 12 }}>bio-age (chrono {p.chronoAge})</div>
            </div>
          </div>
        </div>
      </div>

      {/* tier-1 clinical override */}
      {p.tier === 1 && (
        <div className="card" style={{ padding: 18, marginBottom: 18, background: "var(--coral-soft)", borderColor: "var(--coral)" }}>
          <strong style={{ color: "var(--coral)" }}>Clinical pathway active — gamification paused.</strong>
          <p style={{ margin: "6px 0 0", fontSize: 14 }}>
            Suresh sits in the high-risk decile, so the wellness game is bypassed. His surface prioritises
            a mandatory diagnostic follow-up, home health support, and a human care manager — the opt-out
            clinical axis that actually moves the group loss ratio.
          </p>
        </div>
      )}

      <div className="two">
        {/* One Thing Today */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow">One Thing Today</div>
          <h3 style={{ fontSize: 21, margin: "6px 0 4px" }}>{TODAY_QUEST.title}</h3>
          <p className="muted" style={{ marginTop: 0 }}>{TODAY_QUEST.why}</p>
          <button className="btn" disabled={done} onClick={() => setDone(true)}
            style={{ background: done ? "var(--mint)" : "var(--teal)" }}>
            {done ? "✓ Done — +15 coins banked" : `Mark done · +${TODAY_QUEST.reward} coins`}
          </button>
          <div style={{ marginTop: 18 }}>
            <div className="muted" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".08em" }}>Optional bonus cards</div>
            {TODAY_QUEST.bonus.map((b, i) => {
              const got = claimed.includes(i);
              return (
                <div key={i} className="between" style={{ padding: "10px 0", borderTop: "1px solid #EEF0EA" }}>
                  <span style={{ fontSize: 14 }}>{b.label}</span>
                  <button className="btn ghost" disabled={got}
                    onClick={() => setClaimed((c) => [...c, i])}
                    style={{ padding: "6px 12px", color: got ? "var(--mint)" : "var(--teal)" }}>
                    {got ? "✓ claimed" : `+${b.reward}`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Report Debrief */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow">ReportDecoder · 90-second debrief</div>
          <h3 style={{ fontSize: 21, margin: "6px 0 12px" }}>Your last lab, in plain language</h3>
          {REPORT_DEBRIEF.findings.map((f) => {
            const st = STATUS[f.status] || STATUS.ok;
            return (
              <div key={f.marker} className="between" style={{ padding: "9px 0", borderTop: "1px solid #EEF0EA" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{f.marker} · <span className="mono">{f.value}</span></div>
                  <div className="muted" style={{ fontSize: 12.5 }}>{f.note}</div>
                </div>
                <span className="tag" style={{ background: st.s, color: st.c }}>{st.t}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 14, padding: "12px 14px", background: "var(--mint-soft)", borderRadius: 10 }}>
            <div className="muted" style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".08em" }}>Your one action</div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{REPORT_DEBRIEF.action}</div>
          </div>
        </div>
      </div>

      {/* Three daily pillars */}
      <h3 style={{ fontSize: 21, margin: "26px 0 12px" }}>Today across three pillars</h3>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
        {DAILY_PILLARS.map((d) => {
          const priv = d.layer === "Private";
          return (
            <div key={d.key} className="card" style={{ padding: 18 }}>
              <div className="between">
                <strong style={{ fontSize: 15 }}>{d.key}</strong>
                <span className="tag" style={{
                  background: priv ? "#ECEAF3" : "var(--mint-soft)",
                  color: priv ? "#5B4B8A" : "var(--mint)",
                }}>{priv ? "🔒 Private" : "Social"}</span>
              </div>
              <div className="kpi" style={{ fontSize: 22, margin: "8px 0 4px" }}>{d.metric}</div>
              <div className="muted" style={{ fontSize: 12.5, marginBottom: 10 }}>{d.detail}</div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(d.value / d.target) * 100}%`, background: priv ? "#7C6BB0" : "var(--mint)" }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>
        Structural privacy rule: activity and eating are social; mind &amp; sleep are compared only to your
        past self and never shown to HR or teammates.
      </p>

      {/* Squad leaderboard */}
      <h3 style={{ fontSize: 21, margin: "26px 0 12px" }}>SquadFit · size-normalized, most-improved</h3>
      <div className="card" style={{ padding: 6 }}>
        <table className="data">
          <thead><tr><th>Squad</th><th>Members</th><th>Team score</th><th>Trend</th><th>Rising star</th></tr></thead>
          <tbody>
            {SQUADS.map((s) => (
              <tr key={s.name}>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td className="mono">{s.members}</td>
                <td>
                  <div className="between" style={{ gap: 8 }}>
                    <div className="bar-track" style={{ flex: 1, maxWidth: 120 }}>
                      <div className="bar-fill" style={{ width: `${s.score}%`, background: "var(--teal)" }} />
                    </div>
                    <span className="mono">{s.score}</span>
                  </div>
                </td>
                <td>{s.trend === "up" ? "▲" : s.trend === "down" ? "▼" : "■"}</td>
                <td className="muted">{s.rising}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>
        Groups are 10–25 members for k-anonymity; rankings use aggregate team activity, and Rising Stars
        surfaces the most-improved so fit users can’t lock the top ranks. “Anon-4417” is a teammate in
        anonymous participation mode.
      </p>
    </main>
  );
}
