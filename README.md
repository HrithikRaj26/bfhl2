# Aarogya AI — GenAI Corporate Risk-Reduction & Wellness Engine

A front-end demonstration of the Aarogya AI product spec (PS_BFHL). Built with **Next.js 14**
(App Router) and **Recharts**. No backend, no database, no API keys — every surface runs on
illustrative dummy data in `lib/data.js`.

## What's inside

| Route | Surface |
|-------|---------|
| `/` | Overview — the five pillars, the three risk tiers, the metrics spine |
| `/employee` | The employee app — persona switcher, "One Thing Today", ReportDecoder debrief, three daily pillars, SquadFit leaderboard |
| `/twin` | Digital Health Twin — interactive What-If Studio with a live biological-age trajectory |
| `/chro` | CHRO Command Center (Aarogya IQ) — dept risk heatmap, chronic-trend radar, GenAI insights, hard ROI calculator |
| `/underwriter` | Underwriter Cockpit — 3-year ICR walkthrough, 5-year business roadmap, Guardian safety stack |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import the repo.
3. Framework preset auto-detects as **Next.js**. No environment variables are required.
4. Click **Deploy**.

That's it — the app is fully static-friendly and needs no server configuration.

## Notes

- All numbers are illustrative, drawn from the product spec, and clearly labelled as such in-app.
- The design system lives in `app/globals.css`; data lives in `lib/data.js`.
- Fonts (Fraunces, Space Grotesk, IBM Plex Mono) load from Google Fonts.
