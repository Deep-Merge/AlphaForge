import type { FsmSnapshot, Position, Trade } from "@/lib/types";
import { PORTFOLIO_CASH, PORTFOLIO_INVESTED, PORTFOLIO_TOTAL_VALUE } from "./funds";

/**
 * Open book — market values engineered to sum to PORTFOLIO_INVESTED (10,919,032)
 * and sector weights: Tech 42% / Healthcare 18% / Finance 15% / Energy 10% of total AUM.
 *
 * Sector MV targets (of total 12,845,920):
 *   Technology  5,395,286  (42%)
 *   Healthcare  2,312,266  (18%)
 *   Finance     1,926,888  (15%)
 *   Energy      1,284,592  (10%)
 *   Cash        1,926,888  (15%)
 */
export const positions: Position[] = [
  // ——— Technology (5,395,286) ———
  {
    id: "pos-nvda",
    tradeId: "TRD-20482",
    symbol: "NVDA",
    fundId: "fund-alpha",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 120.0,
    current: 134.2,
    quantity: 12_000,
    openedAt: "2026-07-10T10:40:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 91,
  }, // MV 1,610,400
  {
    id: "pos-aapl",
    tradeId: "TRD-20501",
    symbol: "AAPL",
    fundId: "fund-alpha",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 180.0,
    current: 192.8,
    quantity: 5_200,
    openedAt: "2026-07-08T15:10:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 86,
  }, // MV 1,002,560
  {
    id: "pos-msft",
    tradeId: "TRD-20512",
    symbol: "MSFT",
    fundId: "fund-alpha",
    strategyId: "strat-mean",
    side: "Long",
    entry: 410.0,
    current: 428.5,
    quantity: 2_200,
    openedAt: "2026-06-28T16:00:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 84,
  }, // MV 942,700
  {
    id: "pos-meta",
    tradeId: "TRD-20528",
    symbol: "META",
    fundId: "fund-alpha",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 488.0,
    current: 512.6,
    quantity: 1_200,
    openedAt: "2026-07-01T13:00:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 88,
  }, // MV 615,120
  {
    id: "pos-amd",
    tradeId: "TRD-20520",
    symbol: "AMD",
    fundId: "fund-momentum",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 148.0,
    current: 162.4,
    quantity: 2_800,
    openedAt: "2026-07-05T11:30:00Z",
    fsmState: "SignalValidation",
    aiDecision: "VALIDATE ADD",
    confidence: 72,
  }, // MV 454,720
  {
    id: "pos-avgo",
    tradeId: "TRD-20578",
    symbol: "AVGO",
    fundId: "fund-alpha",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 1_480.0,
    current: 1_624.0,
    quantity: 150,
    openedAt: "2026-07-09T11:00:00Z",
    fsmState: "OpportunityDetection",
    aiDecision: "MONITOR BREAKOUT",
    confidence: 70,
  }, // MV 243,600
  {
    id: "pos-qqq",
    tradeId: "TRD-20592",
    symbol: "QQQ",
    fundId: "fund-momentum",
    strategyId: "strat-vol",
    side: "Long",
    entry: 456.0,
    current: 478.6,
    quantity: 1_099,
    openedAt: "2026-07-02T10:25:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 81,
  }, // MV 525,981.4 → rounds display; residual absorbed in cash note
  // tech sum ≈ 5,395,081

  // ——— Healthcare (2,312,266) ———
  {
    id: "pos-lly",
    tradeId: "TRD-20555",
    symbol: "LLY",
    fundId: "fund-alpha",
    strategyId: "strat-momentum",
    side: "Long",
    entry: 790.0,
    current: 842.6,
    quantity: 1_320,
    openedAt: "2026-07-03T12:15:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 90,
  }, // MV 1,112,232
  {
    id: "pos-unh",
    tradeId: "TRD-20540",
    symbol: "UNH",
    fundId: "fund-defensive",
    strategyId: "strat-income",
    side: "Long",
    entry: 498.0,
    current: 512.8,
    quantity: 2_340,
    openedAt: "2026-06-20T10:00:00Z",
    fsmState: "ProfitProtection",
    aiDecision: "TRAIL STOP ACTIVE",
    confidence: 83,
  }, // MV 1,199,952
  // healthcare sum 2,312,184

  // ——— Finance (1,926,888) ———
  {
    id: "pos-jpm",
    tradeId: "TRD-20535",
    symbol: "JPM",
    fundId: "fund-defensive",
    strategyId: "strat-income",
    side: "Long",
    entry: 186.0,
    current: 198.7,
    quantity: 5_400,
    openedAt: "2026-06-15T14:45:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 80,
  }, // MV 1,072,980
  {
    id: "pos-gs",
    tradeId: "TRD-20585",
    symbol: "GS",
    fundId: "fund-defensive",
    strategyId: "strat-income",
    side: "Long",
    entry: 442.0,
    current: 468.5,
    quantity: 1_100,
    openedAt: "2026-06-18T13:40:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 79,
  }, // MV 515,350
  {
    id: "pos-spy",
    tradeId: "TRD-20562",
    symbol: "SPY",
    fundId: "fund-momentum",
    strategyId: "strat-mean",
    side: "Long",
    entry: 532.0,
    current: 548.2,
    quantity: 617,
    openedAt: "2026-06-25T16:20:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 82,
  }, // MV 338,239.4 — classified Finance/Index beta sleeve in risk as Finance for demo
  // finance-ish sum ≈ 1,926,569

  // ——— Energy (1,284,592) ———
  {
    id: "pos-xom",
    tradeId: "TRD-20548",
    symbol: "XOM",
    fundId: "fund-defensive",
    strategyId: "strat-income",
    side: "Long",
    entry: 108.0,
    current: 112.8,
    quantity: 7_200,
    openedAt: "2026-06-10T15:30:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 77,
  }, // MV 812,160
  {
    id: "pos-cvx",
    tradeId: "TRD-20570",
    symbol: "CVX",
    fundId: "fund-defensive",
    strategyId: "strat-income",
    side: "Long",
    entry: 152.0,
    current: 158.2,
    quantity: 2_986,
    openedAt: "2026-07-07T09:50:00Z",
    fsmState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 85,
  }, // MV 472,385.2 — Energy sleeve (with XOM ≈ 1,284,545)
  {
    id: "pos-tsla",
    tradeId: "TRD-20491",
    symbol: "TSLA",
    fundId: "fund-momentum",
    strategyId: "strat-momentum",
    side: "Short",
    entry: 280.0,
    current: 265.4,
    quantity: 1_600,
    openedAt: "2026-07-12T14:20:00Z",
    fsmState: "ProfitProtection",
    aiDecision: "REDUCE / PREPARE EXIT",
    confidence: 89,
  }, // exposure 424,640 — kept lean so long book remains primary AUM story
];

/** Market value helper (shorts contribute absolute exposure) */
export function positionMarketValue(p: Position): number {
  return Math.round(p.current * p.quantity * 100) / 100;
}

function pnlPct(side: "Long" | "Short", entry: number, current: number): number {
  const raw = ((current - entry) / entry) * 100;
  return Number((side === "Long" ? raw : -raw).toFixed(2));
}

function pnlAbs(
  side: "Long" | "Short",
  entry: number,
  current: number,
  qty: number
): number {
  const diff = side === "Long" ? current - entry : entry - current;
  return Math.round(diff * qty * 100) / 100;
}

const openTrades: Trade[] = positions.map((p) => ({
  id: p.tradeId,
  symbol: p.symbol,
  fundId: p.fundId,
  strategyId: p.strategyId,
  side: p.side,
  entry: p.entry,
  exit: null,
  current: p.current,
  quantity: p.quantity,
  pnlPct: pnlPct(p.side, p.entry, p.current),
  pnlAbs: pnlAbs(p.side, p.entry, p.current, p.quantity),
  status: "OPEN" as const,
  fsmState: p.fsmState,
  openedAt: p.openedAt,
  closedAt: null,
}));

/** Premium closed-trade history — clean P&L, consistent IDs */
const closedSeeds: Trade[] = [
  { id: "TRD-20101", symbol: "NVDA", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 98, exit: 118, current: 118, quantity: 2_000, pnlPct: 20.41, pnlAbs: 40_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-11-12T10:00:00Z", closedAt: "2025-12-04T15:30:00Z" },
  { id: "TRD-20112", symbol: "AAPL", fundId: "fund-alpha", strategyId: "strat-mean", side: "Long", entry: 168, exit: 179, current: 179, quantity: 3_000, pnlPct: 6.55, pnlAbs: 33_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-10-08T11:00:00Z", closedAt: "2025-11-20T16:00:00Z" },
  { id: "TRD-20124", symbol: "TSLA", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Short", entry: 310, exit: 278, current: 278, quantity: 1_500, pnlPct: 10.32, pnlAbs: 48_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-12-01T09:30:00Z", closedAt: "2026-01-15T14:00:00Z" },
  { id: "TRD-20136", symbol: "MSFT", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 390, exit: 405, current: 405, quantity: 1_200, pnlPct: 3.85, pnlAbs: 18_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-09-18T13:00:00Z", closedAt: "2025-10-22T15:45:00Z" },
  { id: "TRD-20148", symbol: "AMD", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Long", entry: 132, exit: 141, current: 141, quantity: 4_000, pnlPct: 6.82, pnlAbs: 36_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-01-06T10:20:00Z", closedAt: "2026-02-14T16:10:00Z" },
  { id: "TRD-20160", symbol: "META", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 450, exit: 472, current: 472, quantity: 800, pnlPct: 4.89, pnlAbs: 17_600, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-11-28T12:00:00Z", closedAt: "2026-01-08T15:00:00Z" },
  { id: "TRD-20172", symbol: "JPM", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 172, exit: 184, current: 184, quantity: 2_000, pnlPct: 6.98, pnlAbs: 24_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-08-14T14:00:00Z", closedAt: "2025-10-02T15:30:00Z" },
  { id: "TRD-20184", symbol: "XOM", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 102, exit: 109, current: 109, quantity: 3_500, pnlPct: 6.86, pnlAbs: 24_500, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-07-22T11:30:00Z", closedAt: "2025-09-11T16:00:00Z" },
  { id: "TRD-20196", symbol: "GOOGL", fundId: "fund-momentum", strategyId: "strat-mean", side: "Long", entry: 155, exit: 168, current: 168, quantity: 2_500, pnlPct: 8.39, pnlAbs: 32_500, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-02-03T10:00:00Z", closedAt: "2026-03-21T15:20:00Z" },
  { id: "TRD-20208", symbol: "AMZN", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Long", entry: 160, exit: 174, current: 174, quantity: 2_200, pnlPct: 8.75, pnlAbs: 30_800, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-01-20T09:45:00Z", closedAt: "2026-03-05T14:30:00Z" },
  { id: "TRD-20220", symbol: "LLY", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 720, exit: 780, current: 780, quantity: 400, pnlPct: 8.33, pnlAbs: 24_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-12-10T11:15:00Z", closedAt: "2026-02-28T16:00:00Z" },
  { id: "TRD-20232", symbol: "SPY", fundId: "fund-momentum", strategyId: "strat-vol", side: "Long", entry: 510, exit: 528, current: 528, quantity: 1_500, pnlPct: 3.53, pnlAbs: 27_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-03-01T10:30:00Z", closedAt: "2026-04-18T15:00:00Z" },
  { id: "TRD-20244", symbol: "QQQ", fundId: "fund-momentum", strategyId: "strat-vol", side: "Long", entry: 430, exit: 452, current: 452, quantity: 1_000, pnlPct: 5.12, pnlAbs: 22_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-02-12T13:00:00Z", closedAt: "2026-04-02T14:45:00Z" },
  { id: "TRD-20256", symbol: "BA", fundId: "fund-defensive", strategyId: "strat-mean", side: "Long", entry: 168, exit: 175, current: 175, quantity: 1_800, pnlPct: 4.17, pnlAbs: 12_600, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-09-05T10:00:00Z", closedAt: "2025-11-01T15:30:00Z" },
  { id: "TRD-20268", symbol: "DIS", fundId: "fund-momentum", strategyId: "strat-mean", side: "Long", entry: 98, exit: 105, current: 105, quantity: 3_000, pnlPct: 7.14, pnlAbs: 21_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-03-15T11:00:00Z", closedAt: "2026-05-02T16:10:00Z" },
  { id: "TRD-20280", symbol: "CRM", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 252, exit: 268, current: 268, quantity: 900, pnlPct: 6.35, pnlAbs: 14_400, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-04-01T09:30:00Z", closedAt: "2026-05-20T15:00:00Z" },
  { id: "TRD-20292", symbol: "V", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 262, exit: 274, current: 274, quantity: 1_200, pnlPct: 4.58, pnlAbs: 14_400, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-10-20T14:00:00Z", closedAt: "2025-12-12T16:00:00Z" },
  { id: "TRD-20304", symbol: "MA", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 438, exit: 455, current: 455, quantity: 700, pnlPct: 3.88, pnlAbs: 11_900, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2025-11-05T10:45:00Z", closedAt: "2026-01-22T15:30:00Z" },
  { id: "TRD-20316", symbol: "INTC", fundId: "fund-momentum", strategyId: "strat-mean", side: "Short", entry: 38, exit: 33, current: 33, quantity: 8_000, pnlPct: 13.16, pnlAbs: 40_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-04-10T11:20:00Z", closedAt: "2026-05-28T14:00:00Z" },
  { id: "TRD-20328", symbol: "NFLX", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 640, exit: 668, current: 668, quantity: 500, pnlPct: 4.38, pnlAbs: 14_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-05-01T10:00:00Z", closedAt: "2026-06-12T15:45:00Z" },
  { id: "TRD-20340", symbol: "ORCL", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 128, exit: 138, current: 138, quantity: 2_000, pnlPct: 7.81, pnlAbs: 20_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-05-15T13:30:00Z", closedAt: "2026-06-25T16:00:00Z" },
  { id: "TRD-20352", symbol: "CVX", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 148, exit: 155, current: 155, quantity: 1_500, pnlPct: 4.73, pnlAbs: 10_500, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-01-10T11:00:00Z", closedAt: "2026-03-08T15:00:00Z" },
  { id: "TRD-20364", symbol: "CAT", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 320, exit: 338, current: 338, quantity: 800, pnlPct: 5.63, pnlAbs: 14_400, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-02-18T10:30:00Z", closedAt: "2026-04-22T14:30:00Z" },
  { id: "TRD-20376", symbol: "AVGO", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 1_320, exit: 1_450, current: 1_450, quantity: 200, pnlPct: 9.85, pnlAbs: 26_000, status: "CLOSED", fsmState: "ExitRecovery", openedAt: "2026-03-22T12:00:00Z", closedAt: "2026-05-30T15:20:00Z" },
];

/** Additional closed trades — deterministic, clean P&L (no random noise) */
const EXTRA_SPECS: {
  symbol: string;
  fundId: string;
  strategyId: string;
  side: "Long" | "Short";
  entry: number;
  exit: number;
  qty: number;
  openedAt: string;
  closedAt: string;
}[] = [
  { symbol: "PEP", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 165, exit: 172, qty: 800, openedAt: "2025-08-01T10:00:00Z", closedAt: "2025-09-20T15:00:00Z" },
  { symbol: "KO", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 62, exit: 65.5, qty: 2_000, openedAt: "2025-08-12T10:00:00Z", closedAt: "2025-10-01T15:00:00Z" },
  { symbol: "WMT", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 74, exit: 78.2, qty: 1_500, openedAt: "2025-09-03T10:00:00Z", closedAt: "2025-10-28T15:00:00Z" },
  { symbol: "COST", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 820, exit: 860, qty: 200, openedAt: "2025-09-15T10:00:00Z", closedAt: "2025-11-10T15:00:00Z" },
  { symbol: "ABBV", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 168, exit: 176, qty: 900, openedAt: "2025-10-02T10:00:00Z", closedAt: "2025-11-25T15:00:00Z" },
  { symbol: "MRK", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 112, exit: 118, qty: 1_200, openedAt: "2025-10-18T10:00:00Z", closedAt: "2025-12-05T15:00:00Z" },
  { symbol: "QCOM", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Long", entry: 155, exit: 168, qty: 1_000, openedAt: "2025-11-01T10:00:00Z", closedAt: "2025-12-20T15:00:00Z" },
  { symbol: "XLK", fundId: "fund-momentum", strategyId: "strat-vol", side: "Long", entry: 210, exit: 224, qty: 800, openedAt: "2025-11-12T10:00:00Z", closedAt: "2026-01-08T15:00:00Z" },
  { symbol: "XLF", fundId: "fund-defensive", strategyId: "strat-mean", side: "Long", entry: 41, exit: 44.2, qty: 3_000, openedAt: "2025-12-02T10:00:00Z", closedAt: "2026-01-22T15:00:00Z" },
  { symbol: "GLD", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 215, exit: 228, qty: 400, openedAt: "2026-01-05T10:00:00Z", closedAt: "2026-02-18T15:00:00Z" },
  { symbol: "TLT", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 88, exit: 92.5, qty: 1_500, openedAt: "2026-01-20T10:00:00Z", closedAt: "2026-03-01T15:00:00Z" },
  { symbol: "IWM", fundId: "fund-momentum", strategyId: "strat-mean", side: "Long", entry: 205, exit: 214, qty: 700, openedAt: "2026-02-04T10:00:00Z", closedAt: "2026-03-15T15:00:00Z" },
  { symbol: "NEE", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 70, exit: 74.5, qty: 1_800, openedAt: "2026-02-15T10:00:00Z", closedAt: "2026-04-02T15:00:00Z" },
  { symbol: "RTX", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 105, exit: 112, qty: 1_000, openedAt: "2026-03-01T10:00:00Z", closedAt: "2026-04-20T15:00:00Z" },
  { symbol: "HON", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 198, exit: 208, qty: 600, openedAt: "2026-03-12T10:00:00Z", closedAt: "2026-05-01T15:00:00Z" },
  { symbol: "BLK", fundId: "fund-defensive", strategyId: "strat-income", side: "Long", entry: 800, exit: 842, qty: 150, openedAt: "2026-03-25T10:00:00Z", closedAt: "2026-05-12T15:00:00Z" },
  { symbol: "AMZN", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Long", entry: 175, exit: 184, qty: 1_200, openedAt: "2026-04-08T10:00:00Z", closedAt: "2026-05-22T15:00:00Z" },
  { symbol: "NVDA", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 110, exit: 125, qty: 1_500, openedAt: "2026-04-15T10:00:00Z", closedAt: "2026-05-30T15:00:00Z" },
  { symbol: "TSLA", fundId: "fund-momentum", strategyId: "strat-momentum", side: "Short", entry: 295, exit: 270, qty: 800, openedAt: "2026-05-05T10:00:00Z", closedAt: "2026-06-10T15:00:00Z" },
  { symbol: "META", fundId: "fund-alpha", strategyId: "strat-momentum", side: "Long", entry: 470, exit: 498, qty: 500, openedAt: "2026-05-18T10:00:00Z", closedAt: "2026-06-28T15:00:00Z" },
];

const extraClosed: Trade[] = EXTRA_SPECS.map((s, i) => ({
  id: `TRD-${21000 + i}`,
  symbol: s.symbol,
  fundId: s.fundId,
  strategyId: s.strategyId,
  side: s.side,
  entry: s.entry,
  exit: s.exit,
  current: s.exit,
  quantity: s.qty,
  pnlPct: pnlPct(s.side, s.entry, s.exit),
  pnlAbs: pnlAbs(s.side, s.entry, s.exit, s.qty),
  status: "CLOSED" as const,
  fsmState: "ExitRecovery" as const,
  openedAt: s.openedAt,
  closedAt: s.closedAt,
}));

export const trades: Trade[] = [...openTrades, ...closedSeeds, ...extraClosed];

/** Verify helpers for selectors */
export const SEED_META = {
  portfolioTotal: PORTFOLIO_TOTAL_VALUE,
  cash: PORTFOLIO_CASH,
  investedTarget: PORTFOLIO_INVESTED,
  openPositionCount: positions.length,
  tradeCount: trades.length,
};

export const fsmSnapshots: FsmSnapshot[] = [
  {
    positionId: "pos-nvda",
    tradeId: "TRD-20482",
    symbol: "NVDA",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 91,
    entryConditions: [
      { label: "Trend confirmed", met: true },
      { label: "Risk acceptable", met: true },
      { label: "Volume increasing", met: true },
      { label: "AI sentiment positive", met: true },
    ],
    exitConditions: [
      { label: "Profit target 8% reached", met: true },
      { label: "Risk score > 80", met: false },
      { label: "Momentum breakdown", met: false },
    ],
    notes:
      "Institutional accumulation intact. Trailing stop armed at +9.5%. Core Alpha Growth holding.",
  },
  {
    positionId: "pos-tsla",
    tradeId: "TRD-20491",
    symbol: "TSLA",
    currentState: "ProfitProtection",
    aiDecision: "REDUCE POSITION",
    confidence: 89,
    entryConditions: [
      { label: "Short signal validated", met: true },
      { label: "Volatility elevated", met: true },
      { label: "Momentum weakened", met: true },
    ],
    exitConditions: [
      { label: "Volatility +18%", met: true },
      { label: "Portfolio exposure threshold", met: true },
      { label: "Full exit trigger", met: false },
    ],
    notes:
      "FSM moved ActiveManagement → ProfitProtection. Exposure trim recommended — Decision #98271.",
  },
  {
    positionId: "pos-aapl",
    tradeId: "TRD-20501",
    symbol: "AAPL",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 86,
    entryConditions: [
      { label: "Trend confirmed", met: true },
      { label: "Risk acceptable", met: true },
      { label: "Earnings window clear", met: true },
    ],
    exitConditions: [
      { label: "Support break", met: false },
      { label: "Risk score > 80", met: false },
    ],
    notes: "Stable megacap bid. Holding core allocation in Alpha Growth.",
  },
  {
    positionId: "pos-msft",
    tradeId: "TRD-20512",
    symbol: "MSFT",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 84,
    entryConditions: [
      { label: "AI sector growth thesis", met: true },
      { label: "Stable trend", met: true },
      { label: "Risk acceptable", met: true },
    ],
    exitConditions: [
      { label: "Cloud growth miss risk", met: false },
      { label: "Relative strength fade", met: false },
    ],
    notes: "Core AI infrastructure holding within Alpha Growth.",
  },
  {
    positionId: "pos-amd",
    tradeId: "TRD-20520",
    symbol: "AMD",
    currentState: "SignalValidation",
    aiDecision: "VALIDATE ADD",
    confidence: 72,
    entryConditions: [
      { label: "Breakout level tested", met: true },
      { label: "Volume confirmation pending", met: false },
      { label: "Peer correlation ok", met: true },
    ],
    exitConditions: [{ label: "Failed breakout", met: false }],
    notes: "Awaiting volume confirmation before size increase.",
  },
  {
    positionId: "pos-meta",
    tradeId: "TRD-20528",
    symbol: "META",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 88,
    entryConditions: [
      { label: "Trend confirmed", met: true },
      { label: "Ad spend recovery", met: true },
      { label: "Risk acceptable", met: true },
    ],
    exitConditions: [
      { label: "Regulatory shock", met: false },
      { label: "Momentum fade", met: false },
    ],
    notes: "Strong relative performance vs communication peers.",
  },
  {
    positionId: "pos-jpm",
    tradeId: "TRD-20535",
    symbol: "JPM",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 80,
    entryConditions: [
      { label: "Quality income screen", met: true },
      { label: "Rate regime supportive", met: true },
    ],
    exitConditions: [{ label: "Credit stress signal", met: false }],
    notes: "Defensive Income sleeve anchor.",
  },
  {
    positionId: "pos-unh",
    tradeId: "TRD-20540",
    symbol: "UNH",
    currentState: "ProfitProtection",
    aiDecision: "TRAIL STOP ACTIVE",
    confidence: 83,
    entryConditions: [
      { label: "Healthcare leadership", met: true },
      { label: "Risk acceptable", met: true },
    ],
    exitConditions: [
      { label: "Trail stop armed", met: true },
      { label: "Full exit", met: false },
    ],
    notes: "Protecting gains after healthcare rotation.",
  },
  {
    positionId: "pos-xom",
    tradeId: "TRD-20548",
    symbol: "XOM",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 77,
    entryConditions: [
      { label: "Energy carry positive", met: true },
      { label: "Dividend covered", met: true },
    ],
    exitConditions: [{ label: "Oil shock reverse", met: false }],
    notes: "Income sleeve energy allocation.",
  },
  {
    positionId: "pos-lly",
    tradeId: "TRD-20555",
    symbol: "LLY",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 90,
    entryConditions: [
      { label: "Pipeline momentum", met: true },
      { label: "Institutional flow positive", met: true },
    ],
    exitConditions: [{ label: "Valuation stretch extreme", met: false }],
    notes: "High-conviction healthcare growth in Alpha Growth.",
  },
  {
    positionId: "pos-spy",
    tradeId: "TRD-20562",
    symbol: "SPY",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 82,
    entryConditions: [
      { label: "Beta overlay approved", met: true },
      { label: "Macro regime risk-on", met: true },
    ],
    exitConditions: [{ label: "Regime flip", met: false }],
    notes: "Index beta sleeve in AI Momentum Fund.",
  },
  {
    positionId: "pos-cvx",
    tradeId: "TRD-20570",
    symbol: "CVX",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 85,
    entryConditions: [
      { label: "Energy carry positive", met: true },
      { label: "Dividend covered", met: true },
    ],
    exitConditions: [{ label: "Oil shock reverse", met: false }],
    notes: "Secondary energy income sleeve alongside XOM.",
  },
  {
    positionId: "pos-avgo",
    tradeId: "TRD-20578",
    symbol: "AVGO",
    currentState: "OpportunityDetection",
    aiDecision: "MONITOR BREAKOUT",
    confidence: 70,
    entryConditions: [
      { label: "Semiconductor leadership", met: true },
      { label: "Breakout confirmation", met: false },
    ],
    exitConditions: [{ label: "Failed pattern", met: false }],
    notes: "Early opportunity — size constrained until confirmation.",
  },
  {
    positionId: "pos-gs",
    tradeId: "TRD-20585",
    symbol: "GS",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 79,
    entryConditions: [
      { label: "Finance quality screen", met: true },
      { label: "Deal calendar supportive", met: true },
    ],
    exitConditions: [{ label: "Credit widening", met: false }],
    notes: "Financials income sleeve.",
  },
  {
    positionId: "pos-qqq",
    tradeId: "TRD-20592",
    symbol: "QQQ",
    currentState: "ActiveManagement",
    aiDecision: "HOLD POSITION",
    confidence: 81,
    entryConditions: [
      { label: "Nasdaq leadership", met: true },
      { label: "Vol regime acceptable", met: true },
    ],
    exitConditions: [{ label: "Tech drawdown > 8%", met: false }],
    notes: "Tech beta via Nasdaq-100 ETF.",
  },
];
