"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { demoSteps, type DemoStep } from "@/lib/demo-script";

interface DemoContextValue {
  active: boolean;
  stepIndex: number;
  step: DemoStep | null;
  start: () => void;
  next: () => void;
  prev: () => void;
  exit: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const start = useCallback(() => {
    setActive(true);
    setStepIndex(0);
    router.push(demoSteps[0].href);
  }, [router]);

  const next = useCallback(() => {
    setStepIndex((i) => {
      const n = i + 1;
      if (n >= demoSteps.length) {
        setActive(false);
        return 0;
      }
      router.push(demoSteps[n].href);
      return n;
    });
  }, [router]);

  const prev = useCallback(() => {
    setStepIndex((i) => {
      const n = Math.max(0, i - 1);
      router.push(demoSteps[n].href);
      return n;
    });
  }, [router]);

  const exit = useCallback(() => {
    setActive(false);
    setStepIndex(0);
  }, []);

  const value = useMemo(
    () => ({
      active,
      stepIndex,
      step: active ? demoSteps[stepIndex] : null,
      start,
      next,
      prev,
      exit,
    }),
    [active, stepIndex, start, next, prev, exit]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
