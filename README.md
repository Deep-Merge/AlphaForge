# AlphaForge AI

**Intelligent Algorithmic Trading Platform** — portfolio demo.

> AI does not blindly trade. AI analyzes, explains, and assists human decision-making.

Premium dark terminal UI combining Bloomberg-style density with a modern SaaS shell. The crown jewel is an **FSM Decision Engine** that gates every trade lifecycle step and writes an auditable decision log.

## Demo vs real

| Layer | This demo |
|---|---|
| Market data | Simulated / seeded |
| AI assistant | Deterministic seeded answers (+ optional LLM if API key set) |
| Execution | Not connected to a brokerage |
| Backend | Next.js Route Handlers over TypeScript seed |

Do **not** present this as a live trading system. Present it as a productized intelligence layer for human-in-the-loop trading.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to the Command Center. Optional login: `/login`.

```bash
npm run build && npm start
```

### Optional LLM

Copy `.env.example` → `.env.local` and set either:

- `OPENAI_API_KEY` (optional `OPENAI_MODEL`)
- `ANTHROPIC_API_KEY` (optional `ANTHROPIC_MODEL`)

Seeded prompts always win for known demo questions (Tesla reduce, TRD-20482, tech concentration, etc.).

## 90-second walkthrough

Click **Start live demo** in the header, or follow manually:

1. **Dashboard** — $12.85M book, AI risk warning on Technology 42%
2. **Decision Engine** — NVDA Active Management; switch to TSLA Profit Protection
3. **Trade TRD-20482** — signal → risk → open → HOLD timeline
4. **Assistant** — “Why did the system reduce Tesla exposure?”
5. **Audit** — Decision **#98271** with full reason chain

## Roles

Use the header role switcher:

- **Sarah Mitchell** — Portfolio Manager
- **David Chen** — Quant Analyst
- **Michael Ross** — Trader

Nav emphasis and assistant starter prompts adapt per role.

## Screens

| Route | Purpose |
|---|---|
| `/dashboard` | Command Center |
| `/engine` | FSM Decision Engine |
| `/trades` · `/trades/[id]` | Live Trade Monitor |
| `/assistant` | AI Trading Assistant |
| `/audit` | Decision audit log |
| `/risk` | Risk Intelligence |
| `/strategies` | Strategy Lab + backtests |
| `/scanner` | Market Scanner |
| `/sentiment` | News & Sentiment |
| `/admin` | System Monitoring |
| `/login` | Demo persona entry |

## Architecture

```
Market Data Simulator (seed)
        │
Trading Intelligence Engine (selectors + UI)
        │
FSM Decision Engine
        │
AI Analysis Agent (seeded / optional LLM)
        │
Portfolio Dashboard + Audit
```

API surface (mock): `/api/portfolio`, `/api/trades`, `/api/decisions`, `/api/fsm`, `/api/strategies`, `/api/risk`, `/api/scanner`, `/api/sentiment`, `/api/system`, `POST /api/assistant`.

## Stack

- Next.js 15 (App Router) · TypeScript · Tailwind CSS
- Framer Motion · Recharts · Lucide icons
- IBM Plex Sans + IBM Plex Mono

## Seed universe

3 users · 3 funds · 50 symbols · 5 strategies · 15 open positions · 100+ trades · 150 decisions · linked FSM snapshots · chat threads · system health (including one degraded feed for drama).

Cross-links are intentional: the same `TRD-20491` / Decision `#98271` appears in Engine, Assistant, and Audit.

## Deploy

Deploy to Vercel from this repo. Set optional LLM env vars in the project settings. OG image: `/og`.

## Loom script (60–90s)

1. Open dashboard — call out KPIs and tech concentration alert  
2. Engine — pulse on Active Management; simulate next / switch to TSLA  
3. Trade detail — walk the timeline  
4. Ask the assistant the Tesla question — show Decision #98271 citation  
5. Land on Audit — close with “explainable AI, not a black box”

---

Built as a portfolio demonstration of **AI + financial systems + workflow/state engines**.
