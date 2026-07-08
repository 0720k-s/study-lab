"use client";

import { useRef, useState } from "react";
import { ToolShell, ModeBadge } from "@/components/ToolShell";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const EXAMPLES = [
  "2次方程式 x²-5x+6=0 の解き方がわからない",
  "英語の関係代名詞 which と that の使い分けがわからない",
  "電気回路の並列合成抵抗の求め方でつまずいてる",
];

export default function TutorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (data.reply) {
        setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
        setMode(data.mode ?? null);
      } else {
        setMessages((m) => [
          ...m,
          { role: "assistant", content: "うまく応答できませんでした。もう一度試してみて。" },
        ]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "通信エラーが起きました。少し待って再送してね。" },
      ]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }));
    }
  }

  return (
    <ToolShell
      eyebrow="Socratic Tutor"
      title="答えを教えないAI家庭教師"
      description="問題を貼ると、答えではなく『次の一手のヒント』だけを小出しに返します。自分で解けるまで、方向だけを照らす伴走型AI。"
    >
      <div className="rounded-2xl border border-white/8 bg-ink-900/50">
        {/* チャット領域 */}
        <div className="max-h-[52vh] min-h-[280px] space-y-4 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-400">つまずいている問題を書いてみよう。</p>
              <div className="mt-5 flex flex-col items-center gap-2">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    onClick={() => send(ex)}
                    className="max-w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-left text-[13px] text-slate-300 transition hover:border-accent/40 hover:text-white"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-gradient-to-br from-accent to-accent-glow text-white"
                    : "border border-white/10 bg-ink-800 text-slate-200"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-white/10 bg-ink-800 px-4 py-3">
                <span className="typing-dot" />
                <span className="typing-dot ml-1" style={{ animationDelay: "0.2s" }} />
                <span className="typing-dot ml-1" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* 入力 */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-white/8 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="問題や、今わかっているところを書いてみて…"
            className="flex-1 rounded-xl border border-white/10 bg-ink-950/60 px-4 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-accent/50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-xl bg-gradient-to-r from-accent to-accent-glow px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
          >
            送る
          </button>
        </form>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <ModeBadge mode={mode} />
        {messages.length > 0 && (
          <button
            onClick={() => {
              setMessages([]);
              setMode(null);
            }}
            className="text-xs text-slate-500 hover:text-slate-300"
          >
            最初からやり直す
          </button>
        )}
      </div>
    </ToolShell>
  );
}
