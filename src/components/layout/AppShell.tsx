"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { TopStatusBar } from "@/components/layout/TopStatusBar";
import { DemoWalkthrough } from "@/components/demo/DemoWalkthrough";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="app-canvas flex min-w-0 flex-1 flex-col">
        <TopStatusBar />
        <main className="flex-1 overflow-y-auto p-5 md:p-7">{children}</main>
      </div>
      <DemoWalkthrough />
    </div>
  );
}
