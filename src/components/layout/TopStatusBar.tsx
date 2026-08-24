"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { useRole } from "@/components/providers/RoleProvider";
import { useDemo } from "@/components/providers/DemoProvider";
import { getPortfolioOverview } from "@/lib/selectors";
import { cn, formatPct } from "@/lib/format";

export function TopStatusBar() {
  const overview = getPortfolioOverview();
  const { user, users, setUserId } = useRole();
  const { start, active } = useDemo();
  const [indices, setIndices] = useState(overview.indices);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setIndices((prev) =>
        prev.map((idx) => {
          const jitter = (Math.random() - 0.5) * 0.04;
          return {
            ...idx,
            changePct: Number((idx.changePct + jitter).toFixed(2)),
            value: Number((idx.value * (1 + jitter / 100)).toFixed(2)),
          };
        })
      );
      setFlash(String(Date.now()));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border/80 bg-bg-elevated/75 px-5 backdrop-blur-md">
      <div className="flex items-center gap-2.5 overflow-hidden">
        <StatusChip label="Market" value={overview.marketStatus} tone="gain" />
        <StatusChip label="AI Engine" value={overview.aiEngine} tone="accent" />
        <StatusChip label="Risk" value={overview.riskLevel} tone="info" />
        <div className="ml-2 hidden items-center gap-2 border-l border-border pl-4 md:flex">
          {indices.map((idx) => (
            <div
              key={idx.symbol}
              className={cn(
                "rounded-sm px-2 py-1 font-mono text-xs",
                flash ? "animate-ticker-flash" : ""
              )}
            >
              <span className="text-ink-muted">{idx.name}</span>{" "}
              <span
                className={
                  idx.changePct >= 0 ? "font-medium text-gain" : "font-medium text-loss"
                }
              >
                {formatPct(idx.changePct)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {!active && (
          <button
            type="button"
            onClick={start}
            className="hidden items-center gap-1.5 rounded-sm bg-accent px-3.5 py-2 text-xs font-semibold text-bg shadow-soft transition hover:bg-accent-dim sm:inline-flex"
          >
            <Play className="h-3 w-3" />
            Start live demo
          </button>
        )}
        <label className="flex items-center gap-2 text-xs text-ink-muted">
          <span className="hidden sm:inline">Role</span>
          <select
            value={user.id}
            onChange={(e) => setUserId(e.target.value)}
            className="rounded-sm border border-border bg-bg-panel/90 px-2.5 py-2 text-xs text-ink outline-none transition focus:border-accent focus:shadow-focus"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} · {u.title}
              </option>
            ))}
          </select>
        </label>
        <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-gradient-to-br from-accent/30 to-accent-warm/20 font-mono text-xs font-medium text-accent ring-1 ring-accent/20">
          {user.initials}
        </div>
      </div>
    </header>
  );
}

function StatusChip({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "gain" | "accent" | "info";
}) {
  const styles = {
    gain: "bg-gain/10 text-gain ring-gain/20",
    accent: "bg-accent-soft text-accent ring-accent/20",
    info: "bg-info/10 text-info ring-info/20",
  };
  return (
    <div
      className={cn(
        "hidden items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs ring-1 sm:inline-flex",
        styles[tone]
      )}
    >
      <span className="text-ink-muted">{label}</span>
      <span className="font-mono font-semibold">{value}</span>
    </div>
  );
}
