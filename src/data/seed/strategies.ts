import type { Strategy } from "@/lib/types";

function buildEquityCurve(
  start: number,
  months: number,
  totalReturnPct: number
): { date: string; value: number }[] {
  const points: { date: string; value: number }[] = [];
  let value = start;
  const monthlyFactor = Math.pow(1 + totalReturnPct / 100, 1 / months);
  for (let i = 0; i <= months; i++) {
    const d = new Date(2024, 0, 1);
    d.setMonth(d.getMonth() + i);
    const noise = 1 + (Math.sin(i * 1.7) * 0.012 + Math.cos(i * 0.9) * 0.008);
    if (i > 0) value = value * monthlyFactor * noise;
    points.push({
      date: d.toISOString().slice(0, 7),
      value: Math.round(value),
    });
  }
  return points;
}

function buildDrawdown(
  equity: { date: string; value: number }[]
): { date: string; value: number }[] {
  let peak = equity[0].value;
  return equity.map((p) => {
    peak = Math.max(peak, p.value);
    return { date: p.date, value: Number((((p.value - peak) / peak) * 100).toFixed(2)) };
  });
}

function monthlyFromEquity(
  equity: { date: string; value: number }[]
): { month: string; value: number }[] {
  const out: { month: string; value: number }[] = [];
  for (let i = 1; i < equity.length; i++) {
    const prev = equity[i - 1].value;
    const curr = equity[i].value;
    out.push({
      month: equity[i].date,
      value: Number((((curr - prev) / prev) * 100).toFixed(2)),
    });
  }
  return out;
}

const momentumEquity = buildEquityCurve(1_000_000, 24, 38.4);
const meanEquity = buildEquityCurve(1_000_000, 24, 18.6);
const volEquity = buildEquityCurve(800_000, 24, 12.4);
const incomeEquity = buildEquityCurve(1_200_000, 24, 9.8);
const sectorEquity = buildEquityCurve(900_000, 24, 22.1);

export const strategies: Strategy[] = [
  {
    id: "strat-momentum",
    name: "AI Momentum Alpha",
    status: "ACTIVE",
    capital: 3_200_000,
    returnPct: 14.8,
    aiScore: 92,
    market: "NASDAQ",
    entryRules: ["RSI < 30 OR momentum breakout", "Volume increase > 20%", "AI sentiment positive"],
    exitRules: ["Profit target 8%", "Risk score > 80", "FSM → ExitRecovery"],
    description: "Multi-factor momentum with AI sentiment confirmation and FSM risk gates.",
    backtest: {
      period: "Jan 2024 – Dec 2025",
      totalReturn: 38.4,
      winRate: 68,
      maxDrawdown: 8.2,
      trades: 1248,
      sharpe: 2.14,
      equityCurve: momentumEquity,
      drawdownCurve: buildDrawdown(momentumEquity),
      monthlyReturns: monthlyFromEquity(momentumEquity),
    },
  },
  {
    id: "strat-mean",
    name: "Mean Reversion Engine",
    status: "MONITORING",
    capital: 1_800_000,
    returnPct: 5.4,
    aiScore: 74,
    market: "S&P 500",
    entryRules: ["Z-score < -2", "Support confluence", "VIX < 22"],
    exitRules: ["Mean reversion complete", "Stop -3.5%", "Volatility spike"],
    description: "Statistical mean reversion with volatility regime filters.",
    backtest: {
      period: "Jan 2024 – Dec 2025",
      totalReturn: 18.6,
      winRate: 61,
      maxDrawdown: 6.4,
      trades: 892,
      sharpe: 1.68,
      equityCurve: meanEquity,
      drawdownCurve: buildDrawdown(meanEquity),
      monthlyReturns: monthlyFromEquity(meanEquity),
    },
  },
  {
    id: "strat-vol",
    name: "Volatility Harvest",
    status: "ACTIVE",
    capital: 1_450_000,
    returnPct: 9.2,
    aiScore: 81,
    market: "Multi-Asset",
    entryRules: ["IV rank > 70", "Skew favorable", "Event calendar clear"],
    exitRules: ["IV crush", "Delta breach", "Max hold 21 days"],
    description: "Options-aware volatility harvesting with event risk controls.",
    backtest: {
      period: "Jan 2024 – Dec 2025",
      totalReturn: 12.4,
      winRate: 58,
      maxDrawdown: 5.1,
      trades: 456,
      sharpe: 1.42,
      equityCurve: volEquity,
      drawdownCurve: buildDrawdown(volEquity),
      monthlyReturns: monthlyFromEquity(volEquity),
    },
  },
  {
    id: "strat-income",
    name: "Defensive Quality Income",
    status: "ACTIVE",
    capital: 2_100_000,
    returnPct: 4.1,
    aiScore: 78,
    market: "DJIA / Dividend Aristocrats",
    entryRules: ["Dividend yield > 2.5%", "Quality score > 80", "Drawdown < 12%"],
    exitRules: ["Dividend cut risk", "Quality score drop", "Rebalance quarterly"],
    description: "Low-turnover quality income with AI downside screens.",
    backtest: {
      period: "Jan 2024 – Dec 2025",
      totalReturn: 9.8,
      winRate: 72,
      maxDrawdown: 4.2,
      trades: 186,
      sharpe: 1.55,
      equityCurve: incomeEquity,
      drawdownCurve: buildDrawdown(incomeEquity),
      monthlyReturns: monthlyFromEquity(incomeEquity),
    },
  },
  {
    id: "strat-sector",
    name: "Sector Rotation AI",
    status: "PAUSED",
    capital: 980_000,
    returnPct: -1.2,
    aiScore: 62,
    market: "Sector ETFs",
    entryRules: ["Relative strength leadership", "Macro regime match", "Flow confirmation"],
    exitRules: ["Leadership reverse", "Regime change", "Max sector weight"],
    description: "AI-ranked sector rotation currently paused pending regime clarity.",
    backtest: {
      period: "Jan 2024 – Dec 2025",
      totalReturn: 22.1,
      winRate: 55,
      maxDrawdown: 11.4,
      trades: 312,
      sharpe: 1.21,
      equityCurve: sectorEquity,
      drawdownCurve: buildDrawdown(sectorEquity),
      monthlyReturns: monthlyFromEquity(sectorEquity),
    },
  },
];
