"use client";

import { useState } from "react";
import { ToolShell, ModeBadge } from "@/components/ToolShell";

interface StudyResult {
  summary: string;
  methods: string[];
  pitfalls: string[];
  tip: string;
}

const TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP",
];

export default function MbtiPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<StudyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);

  async function diagnose(type: string) {
    setSelected(type);
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/mbti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      const data = await res.json();
      setResult(data.result ?? null);
      setMode(data.mode ?? null);
    } catch {
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolShell
      eyebrow="Type × Study"
      title="MBTI×学習法診断"
      description="16タイプから、あなたの脳に合う勉強法・ハマりやすい罠・続けるための環境づくりをAIが言語化します。既存のMBTI診断Botの発想をWebで再構築。"
      accent="from-fuchsia-400 to-accent"
    >
      {/* タイプ選択 */}
      <div className="grid grid-cols-4 gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => diagnose(t)}
            className={`rounded-xl border px-2 py-3 text-sm font-bold tracking-wide transition ${
              selected === t
                ? "border-accent bg-accent/15 text-white"
                : "border-white/8 bg-ink-900/50 text-slate-400 hover:border-white/20 hover:text-slate-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading && (
        <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
          <span className="typing-dot" />
          <span className="typing-dot" style={{ animationDelay: "0.2s" }} />
          <span className="typing-dot" style={{ animationDelay: "0.4s" }} />
          <span className="ml-1">{selected} の学習スタイルを分析中…</span>
        </div>
      )}

      {result && !loading && (
        <div className="mt-8 animate-fade-up space-y-5">
          <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 to-transparent p-5">
            <div className="text-xs font-bold uppercase tracking-widest text-accent-soft">{selected}</div>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-100">{result.summary}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-ink-900/50 p-5">
              <h3 className="text-sm font-bold text-lime">✅ 合う勉強法</h3>
              <ul className="mt-3 space-y-2">
                {result.methods.map((m, i) => (
                  <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-slate-300">
                    <span className="text-lime">›</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/8 bg-ink-900/50 p-5">
              <h3 className="text-sm font-bold text-rose-400">⚠️ ハマりやすい罠</h3>
              <ul className="mt-3 space-y-2">
                {result.pitfalls.map((p, i) => (
                  <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-slate-300">
                    <span className="text-rose-400">›</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-ink-800/40 p-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">続けるコツ</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">💡 {result.tip}</p>
          </div>

          <ModeBadge mode={mode} />
        </div>
      )}
    </ToolShell>
  );
}
