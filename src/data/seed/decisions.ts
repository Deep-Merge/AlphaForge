import type { Decision, FsmState } from "@/lib/types";

const baseDecisions: Decision[] = [
  {
    id: "dec-98271",
    number: 98271,
    tradeId: "TRD-20491",
    symbol: "TSLA",
    action: "REDUCE_POSITION",
    reasons: [
      "Volatility increased 18%",
      "Momentum weakened on 4H timeframe",
      "Portfolio exposure exceeded sector threshold",
    ],
    fsmFrom: "ActiveManagement",
    fsmTo: "ProfitProtection",
    confidence: 89,
    timestamp: "2026-07-18T14:20:00Z",
    summary: "FSM transitioned TSLA short from Active Management to Profit Protection / Risk Control.",
  },
  {
    id: "dec-98260",
    number: 98260,
    tradeId: "TRD-20482",
    symbol: "NVDA",
    action: "HOLD",
    reasons: [
      "Trend confirmed across timeframes",
      "Institutional accumulation detected",
      "Risk score within band (42)",
    ],
    fsmFrom: "ActiveManagement",
    fsmTo: "ActiveManagement",
    confidence: 91,
    timestamp: "2026-07-18T14:05:00Z",
    summary: "NVDA remains in Active Management with HOLD recommendation.",
  },
  {
    id: "dec-98240",
    number: 98240,
    tradeId: "TRD-20482",
    symbol: "NVDA",
    action: "OPEN_POSITION",
    reasons: ["BUY signal generated", "Risk validation passed", "Capital allocation approved"],
    fsmFrom: "SignalValidation",
    fsmTo: "PositionOpening",
    confidence: 88,
    timestamp: "2026-07-10T10:40:00Z",
    summary: "Opened NVDA long TRD-20482 after signal validation.",
  },
  {
    id: "dec-98241",
    number: 98241,
    tradeId: "TRD-20482",
    symbol: "NVDA",
    action: "BUY_SIGNAL",
    reasons: ["Momentum breakout", "Volume surge +24%", "AI sentiment positive"],
    fsmFrom: "OpportunityDetection",
    fsmTo: "SignalValidation",
    confidence: 86,
    timestamp: "2026-07-10T10:32:00Z",
    summary: "BUY signal generated for NVDA.",
  },
  {
    id: "dec-98242",
    number: 98242,
    tradeId: "TRD-20482",
    symbol: "NVDA",
    action: "RISK_VALIDATION",
    reasons: ["Max position size check passed", "Sector budget available", "Correlation stress ok"],
    fsmFrom: "SignalValidation",
    fsmTo: "SignalValidation",
    confidence: 93,
    timestamp: "2026-07-10T10:40:00Z",
    summary: "Risk validation passed for NVDA entry.",
  },
  {
    id: "dec-98250",
    number: 98250,
    tradeId: "TRD-20501",
    symbol: "AAPL",
    action: "HOLD",
    reasons: ["Stable megacap bid", "Earnings window clear", "Drawdown within tolerance"],
    fsmFrom: "ActiveManagement",
    fsmTo: "ActiveManagement",
    confidence: 86,
    timestamp: "2026-07-18T13:40:00Z",
    summary: "AAPL HOLD — core allocation intact.",
  },
  {
    id: "dec-98255",
    number: 98255,
    tradeId: "TRD-20520",
    symbol: "AMD",
    action: "BUY_SIGNAL",
    reasons: ["Breakout level tested", "Peer correlation supportive", "Awaiting volume"],
    fsmFrom: "OpportunityDetection",
    fsmTo: "SignalValidation",
    confidence: 72,
    timestamp: "2026-07-18T12:15:00Z",
    summary: "AMD add candidate under signal validation.",
  },
  {
    id: "dec-98258",
    number: 98258,
    tradeId: "TRD-20540",
    symbol: "UNH",
    action: "REDUCE_POSITION",
    reasons: ["Trail stop armed", "Healthcare rotation mature", "Protect gains"],
    fsmFrom: "ActiveManagement",
    fsmTo: "ProfitProtection",
    confidence: 83,
    timestamp: "2026-07-18T11:50:00Z",
    summary: "UNH moved to profit protection with trailing stop.",
  },
];

const actions = [
  "HOLD",
  "BUY_SIGNAL",
  "SELL_SIGNAL",
  "REDUCE_POSITION",
  "INCREASE_POSITION",
  "EXIT",
  "RISK_VALIDATION",
  "OPEN_POSITION",
] as const;

const states: FsmState[] = [
  "MarketMonitoring",
  "OpportunityDetection",
  "SignalValidation",
  "PositionOpening",
  "ActiveManagement",
  "ProfitProtection",
  "ExitRecovery",
];

const tradeIds = [
  "TRD-20482",
  "TRD-20491",
  "TRD-20501",
  "TRD-20512",
  "TRD-20520",
  "TRD-20528",
  "TRD-20535",
  "TRD-20540",
  "TRD-20548",
  "TRD-20555",
  "TRD-20562",
  "TRD-20570",
  "TRD-20578",
  "TRD-20585",
  "TRD-20592",
  "TRD-20101",
  "TRD-20124",
  "TRD-20208",
];

const symbols = [
  "NVDA",
  "TSLA",
  "AAPL",
  "MSFT",
  "AMD",
  "META",
  "JPM",
  "UNH",
  "XOM",
  "LLY",
  "SPY",
  "AMZN",
  "AVGO",
  "GS",
  "QQQ",
];

const generated: Decision[] = [];
for (let i = 0; i < 142; i++) {
  const num = 98100 + i;
  if (baseDecisions.some((d) => d.number === num)) continue;
  const from = states[i % states.length];
  const to = states[Math.min(states.length - 1, (i % states.length) + (i % 3 === 0 ? 1 : 0))];
  const ts = new Date(Date.UTC(2026, 5, 1 + (i % 28), 8 + (i % 10), (i * 7) % 60));
  generated.push({
    id: `dec-${num}`,
    number: num,
    tradeId: tradeIds[i % tradeIds.length],
    symbol: symbols[i % symbols.length],
    action: actions[i % actions.length],
    reasons: [
      `Signal factor ${(i % 5) + 1} confirmed`,
      `Risk band ${(30 + (i % 40)).toFixed(0)} within tolerance`,
      i % 2 === 0 ? "Volume profile supportive" : "Macro overlay neutral-bullish",
    ],
    fsmFrom: from,
    fsmTo: to,
    confidence: 65 + (i % 30),
    timestamp: ts.toISOString(),
    summary: `Automated decision #${num} on ${symbols[i % symbols.length]} (${actions[i % actions.length]}).`,
  });
}

export const decisions: Decision[] = [...baseDecisions, ...generated].sort(
  (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
);
