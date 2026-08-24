import Link from "next/link";
import {
  getCanonicalExposure,
  getOpenTrades,
  getRiskWarnings,
} from "@/lib/selectors";
import { formatUsd } from "@/lib/format";
import {
  Badge,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import { ChartAllocation } from "@/components/charts/Charts";

export default function RiskPage() {
  const exposure = getCanonicalExposure();
  const warnings = getRiskWarnings();
  const opens = getOpenTrades().slice(0, 8);
  const riskScore = 62;

  return (
    <div>
      <PageHeader
        title="Portfolio Risk Intelligence"
        description="AI Risk Manager — exposure, concentration, and actionable warnings."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader title="Exposure Analysis" />
          <div className="p-4">
            <ChartAllocation data={exposure} />
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-ink-muted">
                  <tr>
                    <th className="pb-2 font-medium">Sector</th>
                    <th className="pb-2 font-medium">Weight</th>
                    <th className="pb-2 font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {exposure.map((e) => (
                    <tr key={e.sector} className="border-t border-border">
                      <td className="py-2 text-ink">{e.sector}</td>
                      <td className="py-2 font-mono text-ink">{e.pct}%</td>
                      <td className="py-2 font-mono text-ink-muted">
                        {formatUsd(e.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Panel>

        <Panel>
          <PanelHeader title="Portfolio Risk Score" />
          <div className="flex flex-col items-center p-6">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-4 border-warn/40">
              <div className="text-center">
                <p className="font-mono text-3xl font-semibold text-warn">
                  {riskScore}
                </p>
                <p className="text-xs text-ink-muted">/ 100</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-ink-muted">
              Medium risk — driven by technology concentration and single-name
              vol in TSLA.
            </p>
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="AI Warnings" />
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

        <Panel>
          <PanelHeader title="Concentration — Open Positions" />
          <div className="divide-y divide-border">
            {opens.map((t) => (
              <Link
                key={t.id}
                href={`/trades/${t.id}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-bg-elevated"
              >
                <div>
                  <p className="font-mono text-sm text-ink">{t.symbol}</p>
                  <p className="text-xs text-ink-muted">{t.id}</p>
                </div>
                <p className="font-mono text-sm text-ink-muted">
                  {formatUsd(t.current * t.quantity)}
                </p>
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
