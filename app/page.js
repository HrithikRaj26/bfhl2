import Link from "next/link";
import Ecg from "@/components/Ecg";
import Stat from "@/components/Stat";
import { TIERS, METRICS } from "@/lib/data";

const PILLARS = [
  { n: "Pillar 1", h: "Personalization & Gamification", href: "/employee",
    d: "Reads raw lab PDFs, compresses them into One Thing Today, and runs most-improved leaderboards that recruit the sedentary — not the already-fit." },
  { n: "Pillar 2", h: "Digital Health Twin", href: "/twin",
    d: "Projects a 30–90 day biomarker trajectory and lets employees run What-If simulations before problems appear." },
  { n: "Pillar 3", h: "Enterprise Analytics", href: "/chro",
    d: "A CHRO command center with a chronic-trend radar, a burnout index, and a hard ROI calculator — all k≥10 anonymised." },
  { n: "Pillar 4", h: "Underwriter Cockpit", href: "/underwriter",
    d: "Causal pricing against a built-in holdout: a 5,000-life account walked from 90% to 70% ICR over three years." },
  { n: "Pillar 5", h: "Trust & Guardian Safety", href: "/underwriter",
    d: "A 5-layer hallucination-safety stack and a north-star metric that is a claims number, not a vanity DAU." },
];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="eyebrow">Bajaj Finserv Health · GenAI risk engine</div>
        <h1>Turn daily health behaviour into measured, priceable risk.</h1>
        <p className="lede">
          Aarogya AI is not a wellness app. It is a balance-sheet risk-reduction business —
          engagement is only the instrument that makes clinical risk visible early enough to
          change its trajectory. Explore the three live surfaces below.
        </p>
        <div className="row" style={{ marginTop: 22 }}>
          <Link className="btn" href="/employee">Open the employee app →</Link>
          <Link className="btn ghost" href="/chro">See the CHRO command center</Link>
        </div>
      </section>

      <div className="wrap"><Ecg /></div>

      <section className="wrap section-pad">
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))" }}>
          <Stat value="<10%→41%" label="Monthly engagement" sub="Baseline → WAEU in pilot" accent="var(--mint)" />
          <Stat value="90%→70%" label="Group ICR over 3 yrs" sub="5,000-life account" accent="var(--blue)" />
          <Stat value="44%" label="Risk-Adjusted Reach" sub="Top-risk decile engaged" accent="var(--amber)" />
          <Stat value="₹300 Cr" label="Year-5 SOM" sub="1,000 clients · ~1M lives" accent="var(--teal)" />
        </div>
      </section>

      <section className="wrap section-pad">
        <div className="eyebrow">Four pillars around one spine</div>
        <h2 style={{ fontSize: 30, margin: "6px 0 4px" }}>The closed loop, surface by surface</h2>
        <p className="muted" style={{ maxWidth: "60ch" }}>
          Report Debrief → Risk Stratify → Intervene → Verify → Reprice. Four of the five stages
          run on assets Bajaj already owns; only the measurement layer is new.
        </p>
        <div className="pillars">
          {PILLARS.map((p) => (
            <Link key={p.h} href={p.href} className="card pcard">
              <span className="n">{p.n}</span>
              <h3>{p.h}</h3>
              <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>{p.d}</p>
              <span className="pilllink" style={{ marginTop: "auto" }}>Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section-pad">
        <div className="two">
          <div className="card" style={{ padding: 22 }}>
            <div className="eyebrow">Three operational risk tiers</div>
            <h3 style={{ fontSize: 22, margin: "6px 0 14px" }}>Not everyone plays the same game</h3>
            {Object.values(TIERS).map((t) => (
              <div key={t.key} style={{ display: "flex", gap: 12, padding: "11px 0", borderTop: "1px solid #EEF0EA" }}>
                <span className="tag" style={{ background: t.soft, color: t.color, whiteSpace: "nowrap", alignSelf: "flex-start" }}>{t.label}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{t.share}</div>
                  <div className="muted" style={{ fontSize: 13 }}>{t.blurb}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 22 }}>
            <div className="eyebrow">How we keep ourselves honest</div>
            <h3 style={{ fontSize: 22, margin: "6px 0 14px" }}>Metrics that resist gaming</h3>
            <div className="tag" style={{ background: "var(--mint-soft)", color: "var(--mint)" }}>North star</div>
            <p style={{ fontWeight: 600, margin: "6px 0 14px" }}>{METRICS.northStar}</p>
            {METRICS.leading.map((m) => (
              <div key={m.k} className="between" style={{ padding: "7px 0", borderTop: "1px solid #EEF0EA" }}>
                <span style={{ fontSize: 13.5 }}>{m.k}<br /><span className="muted" style={{ fontSize: 12 }}>{m.note}</span></span>
                <span className="mono" style={{ fontWeight: 600 }}>{m.v}</span>
              </div>
            ))}
            {METRICS.guardrails.map((m) => (
              <div key={m.k} className="between" style={{ padding: "7px 0", borderTop: "1px solid #EEF0EA" }}>
                <span style={{ fontSize: 13.5 }}>{m.k}<br /><span className="muted" style={{ fontSize: 12 }}>{m.note}</span></span>
                <span className="mono" style={{ fontWeight: 600 }}>{m.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
