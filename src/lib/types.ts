export type UserRole = "portfolio_manager" | "quant_analyst" | "trader";

export type StrategyStatus = "ACTIVE" | "MONITORING" | "PAUSED";

export type PositionSide = "Long" | "Short";

export type FsmState =
  | "MarketMonitoring"
  | "OpportunityDetection"
  | "SignalValidation"
  | "PositionOpening"
  | "ActiveManagement"
  | "ProfitProtection"
  | "ExitRecovery";

export type DecisionAction =
  | "BUY_SIGNAL"
  | "SELL_SIGNAL"
  | "HOLD"
  | "REDUCE_POSITION"
  | "INCREASE_POSITION"
  | "EXIT"
  | "RISK_VALIDATION"
  | "OPEN_POSITION";

export type AssetClass = "Stock" | "ETF" | "Crypto" | "Options";

export type EventType = "earnings" | "fed" | "volatility" | "macro" | "company";

export type SystemStatus = "CONNECTED" | "ONLINE" | "RUNNING" | "DEGRADED" | "OFFLINE";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  email: string;
  initials: string;
}

export interface Fund {
  id: string;
  name: string;
  aum: number;
  strategy: string;
  riskProfile: "Aggressive" | "Balanced" | "Conservative";
}

export interface SymbolInfo {
  symbol: string;
  name: string;
  sector: string;
  assetClass: AssetClass;
  price: number;
}

export interface Strategy {
  id: string;
  name: string;
  status: StrategyStatus;
  capital: number;
  returnPct: number;
  aiScore: number;
  market: string;
  entryRules: string[];
  exitRules: string[];
  description: string;
  backtest: BacktestResult;
}

export interface BacktestResult {
  period: string;
  totalReturn: number;
  winRate: number;
  maxDrawdown: number;
  trades: number;
  sharpe: number;
  equityCurve: { date: string; value: number }[];
  drawdownCurve: { date: string; value: number }[];
  monthlyReturns: { month: string; value: number }[];
}

export interface Position {
  id: string;
  tradeId: string;
  symbol: string;
  fundId: string;
  strategyId: string;
  side: PositionSide;
  entry: number;
  current: number;
  quantity: number;
  openedAt: string;
  fsmState: FsmState;
  aiDecision: string;
  confidence: number;
}

export interface Trade {
  id: string;
  symbol: string;
  fundId: string;
  strategyId: string;
  side: PositionSide;
  entry: number;
  exit: number | null;
  current: number;
  quantity: number;
  pnlPct: number;
  pnlAbs: number;
  status: "OPEN" | "CLOSED";
  fsmState: FsmState;
  openedAt: string;
  closedAt: string | null;
}

export interface FsmCondition {
  label: string;
  met: boolean;
}

export interface FsmSnapshot {
  positionId: string;
  tradeId: string;
  symbol: string;
  currentState: FsmState;
  aiDecision: string;
  confidence: number;
  entryConditions: FsmCondition[];
  exitConditions: FsmCondition[];
  notes: string;
}

export interface Decision {
  id: string;
  number: number;
  tradeId: string;
  symbol: string;
  action: DecisionAction;
  reasons: string[];
  fsmFrom: FsmState;
  fsmTo: FsmState;
  confidence: number;
  timestamp: string;
  summary: string;
}

export interface ScannerOpportunity {
  id: string;
  symbol: string;
  score: number;
  assetClass: AssetClass;
  reasons: string[];
  bias: "Bullish" | "Bearish" | "Neutral";
}

export interface SentimentItem {
  symbol: string;
  positive: number;
  neutral: number;
  negative: number;
  summary: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  summary: string;
  symbol: string | null;
  type: EventType;
  timestamp: string;
  impact: "High" | "Medium" | "Low";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface ChatThread {
  id: string;
  title: string;
  roleHint: UserRole | "all";
  messages: ChatMessage[];
}

export interface SystemComponent {
  name: string;
  status: SystemStatus;
  detail: string;
  latencyMs?: number;
}

export interface SystemAlert {
  id: string;
  severity: "info" | "warning" | "critical";
  message: string;
  timestamp: string;
}

export interface SystemHealth {
  components: SystemComponent[];
  queuePending: number;
  alerts: SystemAlert[];
  logs: { id: string; timestamp: string; message: string }[];
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  changePct: number;
}

export interface PortfolioOverview {
  totalValue: number;
  todayPnl: number;
  todayPnlPct: number;
  monthlyReturn: number;
  sharpe: number;
  marketStatus: "OPEN" | "CLOSED";
  aiEngine: "ACTIVE" | "IDLE";
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  indices: MarketIndex[];
  aiIntelligence: {
    summary: string;
    confidence: number;
    bias: string;
    risk: string;
    indicators: string[];
    riskFactors: string[];
  };
}

export interface SectorExposure {
  sector: string;
  pct: number;
  value: number;
}

export interface RiskWarning {
  id: string;
  severity: "info" | "warning" | "critical";
  message: string;
  ctaLabel: string;
  ctaHref: string;
}
