"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRole } from "@/components/providers/RoleProvider";
import {
  getChatThread,
  getChatThreads,
  getStarterPrompts,
} from "@/lib/selectors";
import { PageHeader, Panel } from "@/components/ui/primitives";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/format";

function AssistantContent() {
  const { role } = useRole();
  const params = useSearchParams();
  const threads = getChatThreads(role);
  const initialThread = params.get("thread") ?? threads[0]?.id;
  const [activeId, setActiveId] = useState(initialThread);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    const t = getChatThread(activeId);
    setMessages(t?.messages ?? []);
  }, [activeId]);

  useEffect(() => {
    if (params.get("thread")) setActiveId(params.get("thread")!);
  }, [params]);

  const starters = useMemo(() => getStarterPrompts(role), [role]);

  async function send(text: string) {
    if (!text.trim() || streaming) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim(), role }),
      });
      const data = (await res.json()) as { reply: string };
      await streamAssistant(data.reply);
    } catch {
      await streamAssistant(
        "Unable to reach the assistant service. Please retry — seeded demo responses remain available for known prompts."
      );
    } finally {
      setStreaming(false);
    }
  }

  async function streamAssistant(full: string) {
    const id = `a-${Date.now()}`;
    setMessages((m) => [...m, { id, role: "assistant", content: "" }]);
    const words = full.split(/(\s+)/);
    let acc = "";
    for (const w of words) {
      acc += w;
      const content = acc;
      setMessages((m) =>
        m.map((msg) => (msg.id === id ? { ...msg, content } : msg))
      );
      await new Promise((r) => setTimeout(r, 12));
    }
  }

  return (
    <div className="flex h-[calc(100vh-7.5rem)] flex-col">
      <PageHeader
        title="AI Trading Assistant"
        description="Explain trades, summarize markets, and audit algorithm decisions."
      />
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[240px_1fr]">
        <Panel className="overflow-y-auto">
          <div className="border-b border-border px-3 py-2 text-xs text-ink-muted">
            Threads
          </div>
          <div className="p-2">
            {threads.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveId(t.id)}
                className={cn(
                  "mb-1 w-full rounded-sm px-3 py-2 text-left text-sm",
                  activeId === t.id
                    ? "bg-accent-soft text-ink"
                    : "text-ink-muted hover:bg-bg-elevated"
                )}
              >
                {t.title}
              </button>
            ))}
          </div>
        </Panel>

        <Panel className="flex min-h-0 flex-col" id="chat">
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-md px-4 py-3 text-sm leading-relaxed",
                  m.role === "user"
                    ? "ml-auto bg-accent-soft text-ink ring-1 ring-accent/20"
                    : "bg-bg-soft/80 text-ink-muted whitespace-pre-wrap ring-1 ring-border"
                )}
              >
                {m.content}
              </div>
            ))}
            {streaming && (
              <p className="text-xs text-accent">Analyzing…</p>
            )}
          </div>
          <div className="border-t border-border p-3">
            <div className="mb-2 flex flex-wrap gap-2">
              {starters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-sm border border-border px-2 py-1 text-[11px] text-ink-muted hover:border-accent/40 hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about trades, FSM states, risk…"
                className="flex-1 rounded-sm border border-border bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={streaming}
                className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-bg disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </div>
        </Panel>
      </div>
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense>
      <AssistantContent />
    </Suspense>
  );
}
