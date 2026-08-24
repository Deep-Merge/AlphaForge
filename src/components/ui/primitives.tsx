import { cn } from "@/lib/format";

export function Panel({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn("surface-panel rounded-md", className)}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border/80 px-5 py-3.5">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight text-ink">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function KpiStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "gain" | "loss" | "accent" | "default";
}) {
  const toneClass =
    tone === "gain"
      ? "text-gain"
      : tone === "loss"
        ? "text-loss"
        : tone === "accent"
          ? "text-accent"
          : "text-ink";
  return (
    <div className="surface-kpi rounded-md p-4 transition hover:border-border-strong">
      <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight",
          toneClass
        )}
      >
        {value}
      </p>
      {sub && <p className="mt-1.5 text-xs text-ink-muted">{sub}</p>}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "gain" | "loss" | "warn" | "info";
}) {
  const styles: Record<string, string> = {
    neutral: "bg-bg-soft/80 text-ink-muted border-border",
    accent: "bg-accent-soft text-accent border-accent/25",
    gain: "bg-gain/12 text-gain border-gain/25",
    loss: "bg-loss/12 text-loss border-loss/25",
    warn: "bg-warn/12 text-warn border-warn/25",
    info: "bg-info/12 text-info border-info/25",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide",
        styles[tone]
      )}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 animate-fade-up">
      <div>
        <h1 className="text-[1.65rem] font-semibold tracking-tight text-ink md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function ConfidenceMeter({ value }: { value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-ink-muted">AI Confidence</span>
        <span className="font-mono font-medium text-accent">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-bg/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function PnlText({ value, pct }: { value?: number; pct: number }) {
  const positive = pct >= 0;
  return (
    <span
      className={cn(
        "font-mono tabular-nums",
        positive ? "text-gain" : "text-loss"
      )}
    >
      {positive ? "+" : ""}
      {pct.toFixed(2)}%
      {value !== undefined && (
        <span className="ml-1 text-ink-muted">
          ({positive ? "+" : ""}
          {value.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          })}
          )
        </span>
      )}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-border/50", className)}
    />
  );
}
