// ============================================================================
// Aarogya AI — dummy data layer (front-end only, no backend).
// All figures below are illustrative and drawn from the PRD spec.
// ============================================================================

export const PERSONAS = [
  {
    id: "rahul", name: "Rahul Mehta", role: "Co-located · IT", tier: 3,
    context: "Corporate HQ, Bengaluru", mode: "Social-Competitive",
    hardware: "Smartwatch + modern phone", coins: 1240, streak: 18,
    bioAge: 34, chronoAge: 32, avatar: "RM",
    loop: "Office leaderboards, department challenges, public badges",
  },
  {
    id: "meera", name: "Meera Iyer", role: "Remote · Designer", tier: 2,
    context: "Fully remote, asynchronous", mode: "Self-Improvement",
    hardware: "Mid-tier phone", coins: 860, streak: 9,
    bioAge: 29, chronoAge: 30, avatar: "MI",
    loop: "What-If Studio, personal streaks, twin health-age",
  },
  {
    id: "suresh", name: "Suresh Kumar", role: "On-site · Factory", tier: 1,
    context: "Blue-collar factory floor", mode: "Team-Cooperative",
    hardware: "Low-end phone, no wearable", coins: 430, streak: 4,
    bioAge: 47, chronoAge: 41, avatar: "SK",
    loop: "WhatsApp micro-surveys, group CSR goals, family rewards",
  },
];

export const TIERS = {
  1: { key: "Manage", label: "Tier 1 · Manage", share: "8–12% of base",
       color: "#C0392B", soft: "#FBE7E4",
       blurb: "Chronic conditions or elevated biomarker risk. Bypassed around the wellness game, into an intensive opt-out clinical pathway." },
  2: { key: "Intervene", label: "Tier 2 · Intervene", share: "25–35% of base",
       color: "#B8860B", soft: "#FBF0D9",
       blurb: "Borderline profiles enter time-boxed 12-week micro-programs designed to shift them back across safe clinical lines." },
  3: { key: "Maintain", label: "Tier 3 · Maintain", share: "Healthy majority",
       color: "#0B7A5B", soft: "#DDF1EA",
       blurb: "The gamified social engine runs exclusively here, keeping low-cost behavioural data moving at scale." },
};

// ---- Employee "One Thing Today" ----
export const TODAY_QUEST = {
  title: "Take a 12-minute walk after lunch",
  why: "Your post-meal glucose has been spiking. A short walk blunts the curve.",
  reward: 15,
  bonus: [
    { label: "Log dinner with a green veg", reward: 8 },
    { label: "2-minute breathing reset", reward: 5 },
  ],
};

// ReportDecoder — 90-second debrief (three findings + one action)
export const REPORT_DEBRIEF = {
  findings: [
    { marker: "Haemoglobin", value: "9.8 g/dL", status: "low",
      note: "Mild anaemia. Iron-rich foods will help." },
    { marker: "Fasting glucose", value: "108 mg/dL", status: "watch",
      note: "Pre-diabetic range. Worth keeping an eye on." },
    { marker: "Vitamin D", value: "18 ng/mL", status: "low",
      note: "Deficient. Morning sun + supplementation." },
  ],
  action: "Book a teleconsult to review your iron and glucose together",
};

// Three daily pillars
export const DAILY_PILLARS = [
  { key: "Daily Activity", layer: "Social", metric: "8,240 steps",
    detail: "Steps · gym geofence · verified sports", target: 10000, value: 8240 },
  { key: "Healthy Eating", layer: "Social", metric: "iron gap flagged",
    detail: "Macros + micros vs your lab deficiencies", target: 100, value: 62 },
  { key: "Mind & Sleep", layer: "Private", metric: "WHO-5 · past-self only",
    detail: "Never shown to HR or teammates", target: 100, value: 74 },
];

// Digital twin trajectory (30/60/90-day)
export const TWIN_TRAJECTORY = [
  { day: "Today", baseline: 34.0, optimized: 34.0 },
  { day: "Day 30", baseline: 34.4, optimized: 33.5 },
  { day: "Day 60", baseline: 34.9, optimized: 32.8 },
  { day: "Day 90", baseline: 35.3, optimized: 32.1 },
];

export const WHATIF_DEFAULT = { carbCut: 20, extraSteps: 3000 };

// ---- Squad leaderboard (k-anonymised, size-normalized) ----
export const SQUADS = [
  { name: "Bengaluru Blues", members: 22, score: 91, trend: "up", rising: "Priya S." },
  { name: "Pune Pacers", members: 18, score: 88, trend: "up", rising: "Anon-4417" },
  { name: "Delhi Dynamos", members: 25, score: 84, trend: "flat", rising: "Rahul M." },
  { name: "Chennai Chargers", members: 15, score: 79, trend: "down", rising: "Vikram R." },
];

// ============================================================================
// CHRO Command Center — Aarogya IQ (all aggregated, k>=10, no individuals)
// ============================================================================
export const CHRO = {
  company: "Acme Technologies Pvt Ltd",
  employees: 5000,
  enrolled: 3120,
  waeu: 0.41, // weekly active engaged users
  burnoutIndex: 42, // vs national 55
  nationalBurnout: 55,
  riskAdjustedReach: 0.44, // % of top-risk decile engaged
  chronicRadar: [
    { condition: "Pre-diabetes", now: 14.2, proj24: 19.1 },
    { condition: "Hypertension", now: 11.8, proj24: 15.0 },
    { condition: "Metabolic synd.", now: 9.1, proj24: 12.7 },
    { condition: "Anxiety / burnout", now: 16.4, proj24: 18.2 },
  ],
  departments: [
    { dept: "Engineering", risk: 68, burnout: 51, headcount: 1400 },
    { dept: "Sales", risk: 61, burnout: 58, headcount: 900 },
    { dept: "Operations", risk: 74, burnout: 44, headcount: 1100 },
    { dept: "Support", risk: 55, burnout: 62, headcount: 800 },
    { dept: "Corporate", risk: 48, burnout: 39, headcount: 800 },
  ],
  insights: [
    "Operations carries the highest composite risk (74) — driven by shift patterns and low activity reach.",
    "Support shows the highest burnout (62 vs 55 national) despite lower physical risk.",
    "Engineering's pre-diabetes trend is projecting +4.9pts over 24 months without intervention.",
  ],
};

// ---- Hard ROI calculator (front-end compute) ----
export function computeROI({ employees, months }) {
  // Illustrative model from the PRD's ROI dashboard.
  const absenteeismPerEmpYr = 5111; // ~₹23L / 450 emp scaled
  const premiumOptPerEmpYr = 4000;  // ~₹18L / 450 emp scaled
  const factor = months / 12;
  return {
    absenteeism: Math.round(employees * absenteeismPerEmpYr * factor),
    premium: Math.round(employees * premiumOptPerEmpYr * factor),
  };
}

// ============================================================================
// Underwriter Cockpit — 5,000-employee account, 3-year ICR walkthrough
// ============================================================================
export const UNDERWRITER = {
  account: "Acme Technologies — Group Mediclaim",
  lives: 5000,
  walkthrough: [
    { year: "Year 0", premium: 7.5, claims: 6.75, icr: 90, note: "Baseline. High-risk 20% ≈ ₹5.4 Cr of claims." },
    { year: "Year 1", premium: 7.5, claims: 6.08, icr: 81, note: "35% of high-risk cohort engaged." },
    { year: "Year 2", premium: 7.5, claims: 5.54, icr: 74, note: "Habit formation sustains." },
    { year: "Year 3", premium: 7.5, claims: 5.26, icr: 70, note: "Mature risk containment." },
  ],
  holdout: { participants: 6.08, control: 6.71, delta: 9.4 }, // ₹ Cr yr1, delta %
};

// ---- 5-year business model ----
export const BUSINESS = {
  sam: 8437, // ₹ Cr
  som: 300,  // ₹ Cr
  revenue: [
    { year: "Y1", rev: 25 }, { year: "Y2", rev: 52 }, { year: "Y3", rev: 112 },
    { year: "Y4", rev: 203 }, { year: "Y5", rev: 300 },
  ],
  unit: {
    saasRevenue: 2500000, grossMargin: 1500000, coinOutflow: -162000,
    cac: 600000, contractLife: 4, ltvCac: 9,
  },
  funnel: [
    { stage: "Corporate roster", lives: 1000, pct: 100 },
    { stage: "Onboarded", lives: 480, pct: 48 },
    { stage: "Week-1 active", lives: 288, pct: 28.8 },
    { stage: "Sustained active", lives: 300, pct: 30 },
  ],
};

// ---- Guardian safety stack ----
export const GUARDIAN_LAYERS = [
  { n: 1, name: "Scope hard-limit firewall", does: "Bounces non-wellness queries; blocks diagnosis of acute symptoms." },
  { n: 2, name: "Retrieval-grounded generation", does: "Restricts lookup to the ICMR-NIN / Bajaj clinical corpus only." },
  { n: 3, name: "Deterministic red-flag classifier", does: "Scans for chest pain, self-harm, unsafe deficits → routes to a live MD." },
  { n: 4, name: "Decoupled logic (math vs. translation)", does: "Risk maths runs on verified models; the LLM only narrates." },
  { n: 5, name: "Continuous clinical audit registry", does: "Immutable logs; weekly medical review reported as an SLA metric." },
];

export const METRICS = {
  northStar: "Claims cost per covered life vs. the holdout",
  leading: [
    { k: "Risk-Adjusted Reach", v: "44%", note: "Top-risk decile actively engaged" },
    { k: "Behaviour-to-Biomarker", v: "38%", note: "High-risk users improving at 6 months" },
  ],
  guardrails: [
    { k: "Silence Budget Ratio", v: "0.62", note: "How often the engine chooses to stay quiet" },
    { k: "Consent Withdrawal Velocity", v: "0.4%/mo", note: "Early signal of surveillance anxiety" },
  ],
};
