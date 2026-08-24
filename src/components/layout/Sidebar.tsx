"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  ClipboardList,
  LayoutDashboard,
  LineChart,
  Newspaper,
  Radar,
  Server,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/format";
import { useRole } from "@/components/providers/RoleProvider";
import type { UserRole } from "@/lib/types";

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
};

const primaryNav: NavItem[] = [
  {
    href: "/dashboard",
    label: "Command Center",
    icon: LayoutDashboard,
    roles: ["portfolio_manager", "quant_analyst", "trader"],
  },
  {
    href: "/engine",
    label: "Decision Engine",
    icon: Workflow,
    roles: ["portfolio_manager", "quant_analyst", "trader"],
  },
  {
    href: "/trades",
    label: "Trade Monitor",
    icon: Activity,
    roles: ["portfolio_manager", "trader", "quant_analyst"],
  },
  {
    href: "/assistant",
    label: "AI Assistant",
    icon: Bot,
    roles: ["portfolio_manager", "quant_analyst", "trader"],
  },
  {
    href: "/audit",
    label: "Audit Log",
    icon: ClipboardList,
    roles: ["portfolio_manager", "quant_analyst", "trader"],
  },
];

const intelligenceNav: NavItem[] = [
  {
    href: "/risk",
    label: "Risk Intel",
    icon: ShieldAlert,
    roles: ["portfolio_manager", "quant_analyst"],
  },
  {
    href: "/strategies",
    label: "Strategy Lab",
    icon: LineChart,
    roles: ["quant_analyst", "portfolio_manager"],
  },
  {
    href: "/scanner",
    label: "Market Scanner",
    icon: Radar,
    roles: ["trader", "quant_analyst", "portfolio_manager"],
  },
  {
    href: "/sentiment",
    label: "Sentiment",
    icon: Newspaper,
    roles: ["portfolio_manager", "trader"],
  },
];

const systemNav: NavItem[] = [
  {
    href: "/admin",
    label: "System",
    icon: Server,
    roles: ["portfolio_manager", "quant_analyst", "trader"],
  },
];

function NavSection({
  label,
  items,
  pathname,
  role,
}: {
  label: string;
  items: NavItem[];
  pathname: string;
  role: UserRole;
}) {
  return (
    <div className="mb-5">
      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </p>
      <div className="space-y-0.5">
        {items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const forRole = item.roles.includes(role);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] transition-all duration-200",
                active
                  ? "bg-gradient-to-r from-accent/18 to-accent/5 text-ink shadow-soft"
                  : "text-ink-muted hover:bg-white/[0.04] hover:text-ink"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-accent" />
              )}
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-md transition",
                  active
                    ? "bg-accent/20 text-accent"
                    : "bg-white/[0.03] text-ink-faint group-hover:text-ink-muted"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1 font-medium tracking-tight">
                {item.label}
              </span>
              {forRole && !active && (
                <span
                  className="h-1 w-1 shrink-0 rounded-full bg-accent/50"
                  title="Recommended for your role"
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { role, user } = useRole();

  return (
    <aside className="relative flex w-[16.25rem] shrink-0 flex-col border-r border-white/[0.06] bg-[#0d1628]/95 backdrop-blur-xl">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "linear-gradient(180deg, rgba(62,207,190,0.06) 0%, transparent 28%, transparent 72%, rgba(212,165,116,0.04) 100%)",
        }}
      />

      <div className="relative border-b border-white/[0.06] px-5 py-5">
        <Link href="/dashboard" className="flex items-center gap-3">
          <Image
            src="/icon.png"
            alt="AlphaForge AI"
            width={36}
            height={36}
            className="h-9 w-9 rounded-md object-cover"
            priority
          />
          <span>
            <span className="block text-[15px] font-semibold tracking-tight text-ink">
              AlphaForge
              <span className="text-accent"> AI</span>
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
              Intelligence Desk
            </span>
          </span>
        </Link>
      </div>

      <nav className="relative flex-1 overflow-y-auto px-3 py-4">
        <NavSection
          label="Workspace"
          items={primaryNav}
          pathname={pathname}
          role={role}
        />
        <NavSection
          label="Intelligence"
          items={intelligenceNav}
          pathname={pathname}
          role={role}
        />
        <NavSection
          label="Platform"
          items={systemNav}
          pathname={pathname}
          role={role}
        />
      </nav>

      <div className="relative border-t border-white/[0.06] p-4">
        <div className="rounded-md border border-white/[0.06] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-ink">{user.name}</p>
              <p className="mt-0.5 truncate text-[10px] text-ink-faint">
                {user.title}
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/15 font-mono text-[10px] font-semibold text-accent">
              {user.initials}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/[0.06] pt-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gain opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gain" />
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-ink-muted">
              Engine <span className="text-gain">Live</span>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
