import { NextResponse } from "next/server";
import { chatThreads, promptMatchers } from "@/data/seed";

const FALLBACK = `I can help explain trades, FSM transitions, risk, and strategy performance.

Try asking:
• "Why did the system reduce Tesla exposure?"
• "Walk me through trade TRD-20482."
• "Is our technology exposure too high?"

AI analyzes and explains — it does not blindly trade.`;

async function tryLlm(message: string): Promise<string | null> {
  const openaiKey = process.env.OPENAI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  const system = `You are AlphaForge AI, a trading intelligence copilot for a demo portfolio platform.
Be concise, professional, and cite seed entities when relevant (TRD-20482 NVDA, TRD-20491 TSLA, Decision #98271, Technology 42% exposure).
Never claim live brokerage execution. Remind that market data is simulated when appropriate.`;

  try {
    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
          messages: [
            { role: "system", content: system },
            { role: "user", content: message },
          ],
          temperature: 0.4,
          max_tokens: 500,
        }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      return data.choices?.[0]?.message?.content ?? null;
    }

    if (anthropicKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest",
          max_tokens: 500,
          system,
          messages: [{ role: "user", content: message }],
        }),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        content?: { type: string; text?: string }[];
      };
      return data.content?.find((c) => c.type === "text")?.text ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as { message?: string };
  const message = body.message?.trim() ?? "";

  if (!message) {
    return NextResponse.json({ reply: FALLBACK });
  }

  for (const m of promptMatchers) {
    if (m.pattern.test(message)) {
      const thread = chatThreads.find((t) => t.id === m.threadId);
      const reply = thread?.messages[m.responseIndex]?.content;
      if (reply) {
        return NextResponse.json({ reply, source: "seed" });
      }
    }
  }

  const llm = await tryLlm(message);
  if (llm) {
    return NextResponse.json({ reply: llm, source: "llm" });
  }

  return NextResponse.json({ reply: FALLBACK, source: "fallback" });
}
