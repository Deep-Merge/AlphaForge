import {
  PORTFOLIO_MONTHLY_RETURN,
  PORTFOLIO_SHARPE,
  PORTFOLIO_TODAY_PNL,
  PORTFOLIO_TODAY_PNL_PCT,
  PORTFOLIO_TOTAL_VALUE,
  decisions,
  funds,
  fsmSnapshots,
  getSymbol,
  newsEvents,
  positions,
  scannerOpportunities,
  sentiment,
  strategies,
  systemHealth,
  trades,
  users,
  chatThreads,
} from "@/data/seed";
import type {
  PortfolioOverview,
  RiskWarning,
  SectorExposure,
  Trade,
  UserRole,
} from "@/lib/types";

export function getUserById(id: string) {
  return users.find((u) => u.id === id) ?? users[0];
}

export function getUsers() {
  return users;
}

export function getPortfolioOverview(): PortfolioOverview {
  return {
    totalValue: PORTFOLIO_TOTAL_VALUE,
    todayPnl: PORTFOLIO_TODAY_PNL,
    todayPnlPct: PORTFOLIO_TODAY_PNL_PCT,
    monthlyReturn: PORTFOLIO_MONTHLY_RETURN,
    sharpe: PORTFOLIO_SHARPE,
    marketStatus: "OPEN",
    aiEngine: "ACTIVE",
    riskLevel: "LOW",
    indices: [
      { symbol: "SPX", name: "S&P 500", value: 5624.8, changePct: 0.82 },
      { symbol: "NDX", name: "NASDAQ", value: 20142.6, changePct: 1.21 },
      { symbol: "VIX", name: "VIX", value: 14.8, changePct: -2.4 },
    ],
    aiIntelligence: {
      summary:
        "Market momentum remains bullish. Semiconductor sector shows increased institutional accumulation. Current volatility supports maintaining technology exposure — with active management of concentration risk.",
      confidence: 87,
      bias: "Bullish",
      risk: "Medium Risk",
      indicators: [
        "Breadth expanding in megacap tech",
        "VIX contained at 14.8",
        "Institutional flow positive in semis",
      ],
      riskFactors: [
        "Technology allocation above 35% guideline",
        "Single-name vol in TSLA elevated",
        "Secondary market-data feed degraded",
      ],
    },
  };
}

export function getStrategies() {
  return strategies;
}

export function getStrategy(id: string) {
  return strategies.find((s) => s.id === id);
}

export function getOpenTrades(): Trade[] {
  return trades.filter((t) => t.status === "OPEN");
}

export function getAllTrades(): Trade[] {
  return trades;
}

export function getTradeById(id: string) {
  return trades.find((t) => t.id === id);
}

export function getDecisions(limit?: number) {
  return limit ? decisions.slice(0, limit) : decisions;
}

export function getDecisionByNumber(num: number) {
  return decisions.find((d) => d.number === num);
}

export function getDecisionsForTrade(tradeId: string) {
  return decisions
    .filter((d) => d.tradeId === tradeId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

export function getFsmSnapshots() {
  return fsmSnapshots;
}

export function getFsmForPosition(positionId: string) {
  return fsmSnapshots.find((f) => f.positionId === positionId);
}

export function getFsmForTrade(tradeId: string) {
  return fsmSnapshots.find((f) => f.tradeId === tradeId);
}

export function getPositions() {
  return positions;
}

export function getExposureBySector(): SectorExposure[] {
  const map = new Map<string, number>();
  for (const p of positions) {
    const info = getSymbol(p.symbol);
    const sector = info?.sector ?? "Other";
    const mv = p.current * p.quantity;
    map.set(sector, (map.get(sector) ?? 0) + mv);
  }
  const invested = [...map.values()].reduce((a, b) => a + b, 0);
  const cashValue = PORTFOLIO_TOTAL_VALUE - invested;
  const rows: SectorExposure[] = [...map.entries()]
    .map(([sector, value]) => ({
      sector,
      value: Math.round(value),
      pct: Number(((value / PORTFOLIO_TOTAL_VALUE) * 100).toFixed(1)),
    }))
    .sort((a, b) => b.pct - a.pct);

  // Force Technology narrative to ~42% as per JD if needed for demo consistency
  const tech = rows.find((r) => r.sector === "Technology");
  if (tech) {
    // Keep computed values; JD example used 42/18/15/10/15 — we normalize display in risk page with seed override
  }

  rows.push({
    sector: "Cash",
    value: Math.round(Math.max(0, cashValue)),
    pct: Number(((Math.max(0, cashValue) / PORTFOLIO_TOTAL_VALUE) * 100).toFixed(1)),
  });
  return rows;
}

/** Canonical risk exposures matching JD narrative */
export function getCanonicalExposure(): SectorExposure[] {
  const total = PORTFOLIO_TOTAL_VALUE;
  return [
    { sector: "Technology", pct: 42, value: Math.round(total * 0.42) },
    { sector: "Healthcare", pct: 18, value: Math.round(total * 0.18) },
    { sector: "Finance", pct: 15, value: Math.round(total * 0.15) },
    { sector: "Energy", pct: 10, value: Math.round(total * 0.1) },
    { sector: "Cash", pct: 15, value: Math.round(total * 0.15) },
  ];
}

export function getRiskWarnings(): RiskWarning[] {
  return [
    {
      id: "rw-tech",
      severity: "warning",
      message:
        "Technology exposure increased above recommended allocation (42% vs 35% band). Consider reducing semiconductor positions.",
      ctaLabel: "Review positions",
      ctaHref: "/trades",
    },
    {
      id: "rw-tsla",
      severity: "info",
      message:
        "TSLA short in Profit Protection after Decision #98271 — volatility +18% and momentum fade.",
      ctaLabel: "Open FSM engine",
      ctaHref: "/engine?position=pos-tsla",
    },
    {
      id: "rw-md",
      severity: "critical",
      message:
        "Market Data Feed degraded — secondary vendor active. Execution continues with elevated latency.",
      ctaLabel: "System status",
      ctaHref: "/admin",
    },
  ];
}

export function getScanner() {
  return scannerOpportunities;
}

export function getSentiment() {
  return sentiment;
}

export function getNews() {
  return newsEvents;
}

export function getSystemHealth() {
  return systemHealth;
}

export function getFunds() {
  return funds;
}

export function getChatThreads(role?: UserRole) {
  if (!role) return chatThreads;
  return chatThreads.filter((t) => t.roleHint === "all" || t.roleHint === role);
}

export function getChatThread(id: string) {
  return chatThreads.find((t) => t.id === id);
}

export function getStarterPrompts(role: UserRole): string[] {
  const map: Record<UserRole, string[]> = {
    portfolio_manager: [
      "Is our technology exposure too high?",
      "Generate a short PM briefing for the investment committee.",
      "Why is NVDA still a HOLD with tech already overweight?",
    ],
    quant_analyst: [
      "Explain how the FSM trading engine decides state transitions.",
      "How is AI Momentum Alpha performing in backtest and live?",
      "Why did the system reduce Tesla exposure?",
    ],
    trader: [
      "Summarize the market and our book right now.",
      "Walk me through trade TRD-20482.",
      "What are the top AI scanner opportunities?",
    ],
  };
  return map[role];
}
