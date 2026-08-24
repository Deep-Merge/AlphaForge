"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRole } from "@/components/providers/RoleProvider";

export default function LoginPage() {
  const router = useRouter();
  const { users, setUserId } = useRole();

  function enter(userId: string) {
    setUserId(userId);
    router.push("/dashboard");
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% -15%, rgba(62,207,190,0.22), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 80%, rgba(212,165,116,0.12), transparent 50%), linear-gradient(rgba(168,190,220,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(168,190,220,0.035) 1px, transparent 1px)",
          backgroundSize: "auto, auto, 56px 56px, 56px 56px",
        }}
      />
      <div className="relative z-10 w-full max-w-md text-center">
        <Image
          src="/icon.png"
          alt="AlphaForge AI"
          width={88}
          height={88}
          className="mx-auto h-[88px] w-[88px] rounded-2xl object-cover shadow-soft"
          priority
        />
        <p className="mt-6 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          AlphaForge<span className="text-accent"> AI</span>
        </p>
        <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
          AI does not blindly trade. AI analyzes, explains, and assists human
          decision-making.
        </p>

        <div className="mt-10 space-y-3 text-left">
          {users.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => enter(u.id)}
              className="surface-panel flex w-full items-center gap-3.5 rounded-md px-4 py-3.5 text-left transition duration-200 hover:border-accent/35 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-gradient-to-br from-accent/25 to-accent-warm/15 font-mono text-sm font-medium text-accent ring-1 ring-accent/20">
                {u.initials}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {u.name}
                </span>
                <span className="mt-0.5 block text-xs text-ink-muted">
                  {u.title} · {u.email}
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs text-ink-faint">
          Demo credentials — no password. Simulated market data.
        </p>
      </div>
    </div>
  );
}
