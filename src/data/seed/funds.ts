import type { Fund } from "@/lib/types";

/** Single source of truth for portfolio KPIs */
export const PORTFOLIO_TOTAL_VALUE = 12_845_920;
export const PORTFOLIO_CASH = 1_926_888; // exactly 15.00%
export const PORTFOLIO_INVESTED = PORTFOLIO_TOTAL_VALUE - PORTFOLIO_CASH; // 10,919,032
export const PORTFOLIO_TODAY_PNL = 84_230;
export const PORTFOLIO_TODAY_PNL_PCT = 0.66; // rounded display of 84,230 / 12,845,920
export const PORTFOLIO_MONTHLY_RETURN = 6.42;
export const PORTFOLIO_SHARPE = 2.18;

/**
 * Fund AUMs sum exactly to PORTFOLIO_TOTAL_VALUE.
 * Invested sleeves + cash sleeves are documented in positions seed.
 */
export const funds: Fund[] = [
  {
    id: "fund-alpha",
    name: "Alpha Growth Fund",
    aum: 5_420_000,
    strategy: "AI-augmented growth equities with momentum overlay",
    riskProfile: "Aggressive",
  },
  {
    id: "fund-momentum",
    name: "AI Momentum Fund",
    aum: 4_180_000,
    strategy: "Systematic momentum + mean-reversion blend",
    riskProfile: "Balanced",
  },
  {
    id: "fund-defensive",
    name: "Defensive Income Fund",
    aum: 3_245_920,
    strategy: "Quality dividend equities with downside screens",
    riskProfile: "Conservative",
  },
];
