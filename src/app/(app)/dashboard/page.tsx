import Link from "next/link";
import {
  getCanonicalExposure,
  getDecisions,
  getPortfolioOverview,
  getRiskWarnings,
  getSentiment,
  getStrategies,
} from "@/lib/selectors";
import { formatPct, formatUsd } from "@/lib/format";
import {
  Badge,
  ConfidenceMeter,
  KpiStat,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import { ChartAllocation } from "@/components/charts/Charts";

export default function DashboardPage() {
  const overview = getPortfolioOverview();
  const strategies = getStrategies().filter((s) => s.status !== "PAUSED");
  const decisions = getDecisions(5);
  const exposure = getCanonicalExposure();
  const warnings = getRiskWarnings();
  const sentiment = getSentiment().slice(0, 3);

  return (
    <div>
      <PageHeader
        title="AI Trading Command Center"
        description="Live portfolio intelligence with explainable AI oversight."
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiStat
          label="Total Portfolio Value"
          value={formatUsd(overview.totalValue)}
        />
        <KpiStat
          label="Today's P&L"
          value={`${overview.todayPnl >= 0 ? "+" : ""}${formatUsd(overview.todayPnl)}`}
          sub={formatPct(overview.todayPnlPct)}
          tone="gain"
        />
        <KpiStat
          label="Monthly Return"
          value={formatPct(overview.monthlyReturn)}
          tone="gain"
        />
        <KpiStat
          label="Sharpe Ratio"
          value={overview.sharpe.toFixed(2)}
          tone="accent"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            title="AI Market Intelligence"
            subtitle="Synthesized from flows, vol regime, and sector leadership"
          />
          <div className="space-y-4 p-4">
            <p className="text-sm leading-relaxed text-ink">
              {overview.aiIntelligence.summary}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <ConfidenceMeter value={overview.aiIntelligence.confidence} />
              <div className="flex flex-wrap gap-2">
                <Badge tone="gain">{overview.aiIntelligence.bias} Bias</Badge>
                <Badge tone="warn">{overview.aiIntelligence.risk}</Badge>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs text-ink-muted">Supporting indicators</p>
                <ul className="space-y-1">
                  {overview.aiIntelligence.indicators.map((i) => (
                    <li key={i} className="text-sm text-ink-muted">
                      · {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs text-ink-muted">Risk factors</p>
                <ul className="space-y-1">
                  {overview.aiIntelligence.riskFactors.map((i) => (
                    <li key={i} className="text-sm text-ink-muted">
                      · {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Panel>

        <Panel id="risk-warning">
          <PanelHeader title="AI Risk Alerts" />
          <div className="space-y-3 p-4">
            {warnings.map((w) => (
              <div
                key={w.id}
                className="rounded-sm border border-border bg-bg-elevated p-3"
              >
                <Badge
                  tone={
                    w.severity === "critical"
                      ? "loss"
                      : w.severity === "warning"
                        ? "warn"
                        : "info"
                  }
                >
                  {w.severity}
                </Badge>
                <p className="mt-2 text-sm text-ink">{w.message}</p>
                <Link
                  href={w.ctaHref}
                  className="mt-2 inline-block text-xs text-accent hover:underline"
                >
                  {w.ctaLabel} →
                </Link>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader title="Active Trading Strategies" />
          <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {strategies.map((s) => (
              <Link
                key={s.id}
                href="/strategies"
                className="rounded-sm border border-border bg-bg-elevated p-3 transition hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-ink">{s.name}</p>
                  <Badge tone={s.status === "ACTIVE" ? "gain" : "warn"}>
                    {s.status}
                  </Badge>
                </div>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  Capital {formatUsd(s.capital)}
                </p>
                <p className="mt-1 font-mono text-sm text-gain">
                  {formatPct(s.returnPct)}
                </p>
                <p className="mt-1 text-xs text-accent">AI Score {s.aiScore}%</p>
              </Link>
            ))}
          </div>
        </Panel>

        <Panel>
          <PanelHeader
            title="Sector Exposure"
            action={
              <Link href="/risk" className="text-xs text-accent">
                Full risk →
              </Link>
            }
          />
          <div className="p-4">
            <ChartAllocation data={exposure} />
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel>
          <PanelHeader
            title="Latest AI Decisions"
            action={
              <Link href="/audit" className="text-xs text-accent">
                Audit log →
              </Link>
            }
          />
          <div className="divide-y divide-border">
            {decisions.map((d) => (
              <div key={d.id} className="flex items-start justify-between gap-3 px-4 py-3">
                <div>
                  <p className="font-mono text-xs text-ink-muted">
                    #{d.number} · {d.symbol}
                  </p>
                  <p className="text-sm text-ink">{d.action.replace(/_/g, " ")}</p>
                </div>
                <span className="font-mono text-xs text-accent">{d.confidence}%</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <PanelHeader
            title="Sentiment Snapshot"
            action={
              <Link href="/sentiment" className="text-xs text-accent">
                All sentiment →
              </Link>
            }
          />
          <div className="space-y-3 p-4">
            {sentiment.map((s) => (
              <div key={s.symbol} className="rounded-sm border border-border bg-bg-elevated p-3">
                <div className="flex justify-between">
                  <span className="font-mono text-sm text-ink">{s.symbol}</span>
                  <span className="text-xs text-gain">{s.positive}% pos</span>
                </div>
                <p className="mt-1 text-xs text-ink-muted line-clamp-2">{s.summary}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
