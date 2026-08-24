import type { ChatThread } from "@/lib/types";

export const chatThreads: ChatThread[] = [
  {
    id: "chat-tsla",
    title: "Why reduce Tesla exposure?",
    roleHint: "all",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Why did the system reduce Tesla exposure?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "The FSM engine moved TSLA (TRD-20491) from **Active Management** to **Profit Protection / Risk Control**.\n\n**Decision #98271** (confidence 89%):\n1. Volatility increased 18%\n2. Momentum weakened on the 4H timeframe\n3. Portfolio exposure exceeded the sector threshold\n\nAI does not blindly exit — it reduced risk while preserving the short thesis until a full exit trigger fires. Open the Engine view for the live state diagram, or Audit log for the full reason chain.",
      },
    ],
  },
  {
    id: "chat-nvda",
    title: "NVDA hold rationale",
    roleHint: "portfolio_manager",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Why is NVDA still a HOLD with tech already overweight?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "NVDA (TRD-20482) remains in **Active Management** with Decision #98260 — HOLD at 91% confidence.\n\nConditions met: trend confirmed, institutional accumulation, risk score 42 (inside band). The Risk module correctly flags **Technology at 42%** as above the 35% guideline — that is a portfolio-level warning, not an automatic single-name exit.\n\nRecommended path: trim lower-conviction semiconductor beta (e.g. monitor AVGO OpportunityDetection) before touching the NVDA core.",
      },
    ],
  },
  {
    id: "chat-market",
    title: "Market summary today",
    roleHint: "trader",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Summarize the market and our book right now.",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Market status **OPEN**. S&P +0.82%, Nasdaq +1.21%, VIX 14.8 — constructive risk-on with contained vol.\n\n**Book:** $12,845,920 · Today +$84,230 (+0.65%) · Monthly +6.42% · Sharpe 2.18.\n\nAI brief: bullish momentum, semiconductor institutional accumulation, volatility supportive of maintaining tech exposure — with the caveat that tech concentration needs active management.\n\nWatch list: TSLA profit protection, AMD signal validation, AVGO opportunity detection.",
      },
    ],
  },
  {
    id: "chat-fsm",
    title: "Explain FSM states",
    roleHint: "quant_analyst",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Explain how the FSM trading engine decides state transitions.",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "The FSM is a gated lifecycle, not a black-box order blaster:\n\n1. **Market Monitoring** — scan regimes & flows\n2. **Opportunity Detection** — rank setups (see Scanner)\n3. **Signal Validation** — confirm volume, risk, correlation\n4. **Position Opening** — size & execute\n5. **Active Management** — hold with continuous checks\n6. **Profit Protection** — trail / reduce when risk rises\n7. **Exit / Recovery** — close and learn\n\nEvery transition writes an audit decision with reasons + confidence. Humans can approve, override, or query via this assistant.",
      },
    ],
  },
  {
    id: "chat-risk",
    title: "Tech concentration",
    roleHint: "portfolio_manager",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Is our technology exposure too high?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Yes — Technology is **42%** of the book vs a recommended **35%** band. Healthcare 18%, Finance 15%, Energy 10%, Cash 15%.\n\nAI Risk Manager warning (also on Dashboard / Risk):\n> Technology exposure increased above recommended allocation. Consider reducing semiconductor positions.\n\nActionable: review AVGO (OpportunityDetection, not yet full size) and AMD (SignalValidation) before cutting NVDA/MSFT core holds.",
      },
    ],
  },
  {
    id: "chat-strategy",
    title: "Momentum Alpha performance",
    roleHint: "quant_analyst",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "How is AI Momentum Alpha performing in backtest and live?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "**AI Momentum Alpha** is **ACTIVE** with $3.2M capital, live return **+14.8%**, AI score **92**.\n\nBacktest (Jan 2024 – Dec 2025): total return **+38.4%**, win rate **68%**, max drawdown **8.2%**, 1,248 trades, Sharpe **2.14**.\n\nEntry stack: RSI/momentum breakout + volume + AI sentiment. Exits: 8% target, risk score > 80, or FSM ExitRecovery. Open Strategy Lab for equity and drawdown curves.",
      },
    ],
  },
  {
    id: "chat-trade",
    title: "TRD-20482 timeline",
    roleHint: "trader",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Walk me through trade TRD-20482.",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "**TRD-20482 — NVDA Long**\n\n- Opened: 2026-07-10 · Entry $120.00 · Current $134.20 · P/L **+11.83%**\n- Size: 12,000 shares · Market value **$1,610,400**\n- FSM: **Active Management** · AI: HOLD · Confidence 91%\n\nDecision timeline:\n- 10:32 BUY SIGNAL GENERATED (#98241)\n- 10:40 Risk Validation Passed (#98242)\n- 10:40 Position Opened (#98240)\n- Today HOLD reaffirmed (#98260)\n\nOpen Trade Monitor for the full interactive timeline.",
      },
    ],
  },
  {
    id: "chat-system",
    title: "System health check",
    roleHint: "all",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Any system issues I should know about?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "AI Engine **ONLINE**, Strategy Engine **RUNNING**, Execution Queue **12 pending** (within soft limit).\n\n**Watch:** Market Data Feed is **DEGRADED** — secondary vendor latency elevated, failover in progress, ETA ~4 minutes. Trading continues on cached + secondary ticks.\n\nAlso: critical risk alert on Technology concentration 42%. See Admin for component cards and Risk for exposure detail.",
      },
    ],
  },
  {
    id: "chat-scanner",
    title: "Top opportunities",
    roleHint: "trader",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "What are the top AI scanner opportunities?",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Top scores right now:\n1. **NVDA 94/100** — earnings momentum, institutional flow\n2. **MSFT 87/100** — AI sector growth, stable trend\n3. **AVGO 85/100** — breakout forming\n4. **LLY 84/100** — pipeline catalysts\n5. **META 82/100** — ad recovery\n\nTSLA scores **48** (bearish / risk) — aligns with Profit Protection on TRD-20491.",
      },
    ],
  },
  {
    id: "chat-report",
    title: "Generate PM briefing",
    roleHint: "portfolio_manager",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Generate a short PM briefing for the investment committee.",
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "**AlphaForge IC Brief — 18 Jul 2026**\n\nPortfolio value **$12.85M** · Day **+$84.2k (+0.65%)** · MTD **+6.42%** · Sharpe **2.18**.\n\n**Stance:** Risk-on with contained VIX (14.8). AI confidence **87%**, bullish bias, medium risk.\n\n**Actions:**\n- Maintain NVDA/MSFT/META core holds\n- TSLA short in profit protection (Decision #98271)\n- Address tech concentration (42% vs 35% band)\n- Monitor degraded market-data feed (ETA 4m)\n\nAI assists — it does not blindly trade. All material moves are FSM-gated and auditable.",
      },
    ],
  },
];

/** Match freeform user prompts to seeded answers */
export const promptMatchers: { pattern: RegExp; threadId: string; responseIndex: number }[] = [
  { pattern: /tesla|tsla|reduce.*exposure/i, threadId: "chat-tsla", responseIndex: 1 },
  { pattern: /nvda|nvidia|hold/i, threadId: "chat-nvda", responseIndex: 1 },
  { pattern: /summarize|market|book|right now/i, threadId: "chat-market", responseIndex: 1 },
  { pattern: /fsm|state machine|transition/i, threadId: "chat-fsm", responseIndex: 1 },
  { pattern: /technology|concentration|exposure.*high|risk/i, threadId: "chat-risk", responseIndex: 1 },
  { pattern: /momentum alpha|backtest|strategy/i, threadId: "chat-strategy", responseIndex: 1 },
  { pattern: /trd-20482|timeline|walk me through/i, threadId: "chat-trade", responseIndex: 1 },
  { pattern: /system|health|degraded|issues/i, threadId: "chat-system", responseIndex: 1 },
  { pattern: /scanner|opportunit/i, threadId: "chat-scanner", responseIndex: 1 },
  { pattern: /briefing|committee|report/i, threadId: "chat-report", responseIndex: 1 },
];
