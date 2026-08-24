import Link from "next/link";
import { getSystemHealth } from "@/lib/selectors";
import { formatTime } from "@/lib/format";
import {
  Badge,
  KpiStat,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import type { SystemStatus } from "@/lib/types";

function statusTone(
  status: SystemStatus
): "gain" | "accent" | "warn" | "loss" | "info" {
  if (status === "DEGRADED") return "warn";
  if (status === "OFFLINE") return "loss";
  if (status === "RUNNING" || status === "ONLINE" || status === "CONNECTED")
    return "gain";
  return "info";
}

export default function AdminPage() {
  const health = getSystemHealth();

  return (
    <div>
      <PageHeader
        title="Admin / System Monitoring"
        description="Enterprise health — AI models, data pipelines, strategy execution, and alerts."
      />

      <div className="mb-4">
        <KpiStat
          label="Execution Queue"
          value={`${health.queuePending} pending`}
          sub="Soft limit 25"
          tone="accent"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {health.components.map((c) => (
          <Panel key={c.name}>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-ink">{c.name}</p>
                <Badge tone={statusTone(c.status)}>{c.status}</Badge>
              </div>
              <p className="mt-2 text-xs text-ink-muted">{c.detail}</p>
              {c.latencyMs !== undefined && (
                <p className="mt-2 font-mono text-xs text-ink-faint">
                  Latency {c.latencyMs}ms
                </p>
              )}
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="System Alerts" />
          <div className="space-y-3 p-4">
            {health.alerts.map((a) => (
              <div
                key={a.id}
                className="rounded-sm border border-border bg-bg-elevated p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    tone={
                      a.severity === "critical"
                        ? "loss"
                        : a.severity === "warning"
                          ? "warn"
                          : "info"
                    }
                  >
                    {a.severity}
                  </Badge>
                  <span className="font-mono text-[10px] text-ink-faint">
                    {formatTime(a.timestamp)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink">{a.message}</p>
                {a.message.includes("Technology") && (
                  <Link
                    href="/risk"
                    className="mt-2 inline-block text-xs text-accent hover:underline"
                  >
                    Open Risk Intelligence →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <PanelHeader title="Strategy Execution Logs" />
          <div className="divide-y divide-border">
            {health.logs.map((l) => (
              <div key={l.id} className="px-4 py-3">
                <p className="font-mono text-[10px] text-ink-faint">
                  {formatTime(l.timestamp)}
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">{l.message}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
