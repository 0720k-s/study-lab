"use client";

import { useState } from "react";
import { ToolShell, ModeBadge } from "@/components/ToolShell";

interface GapResult {
  gap: string;
  cause: string;
  backStep: string;
  nextAction: string;
}

const SUBJECTS = ["数学", "英語", "国語", "理科", "社会"];

export default function TsumazukiPage() {
  const [subject, setSubject] = useState("");
  const [problem, setProblem] = useState("");
  const [myAnswer, setMyAnswer] = useState("");
  const [result, setResult] = useState<GapResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"ai" | "demo" | null>(null);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!problem.trim() || loading) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch("/api/tsumazuki", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, problem, myAnswer }),
      });
      const data = await res.json();
      if (data.result) {
        setResult(data.result);
        setMode(data.mode ?? null);
      } else {
        setError(data.error ?? "診断に失敗しました");
      }
    } catch {
      setError("通信エラーが起きました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolShell
      eyebrow="Gap Finder"
      title="つまずき診断"
      description="間違えた問題を入れると、表面のミスではなく『どこで理解が切れたか』を特定し、戻るべき一歩を指し示します。"
      accent="from-lime to-emerald-400"
    >
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-white/8 bg-ink-900/50 p-5">
        <div>
          <label className="text-xs font-semibold text-slate-400">教科</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s === subject ? "" : s)}
                className={`rounded-full border px-3 py-1.5 text-[13px] transition ${
                  subject === s
                    ? "border-lime/50 bg-lime/15 text-lime"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-400">
            間違えた問題 <span className="text-rose-400">*</span>
          </label>
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            rows={3}
            placeholder="例： y=2x+3 のグラフとx軸の交点を求めよ、で符号を間違えた"
            className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-lime/50"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-400">自分の答え（任意）</label>
          <input
            value={myAnswer}
            onChange={(e) => setMyAnswer(e.target.value)}
            placeholder="どう解いて、何と答えたか"
            className="mt-2 w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-lime/50"
          />
        </div>

        {error && <p className="text-sm text-rose-400">{error}</p>}

        <button
          type="submit"
          disabled={loading || !problem.trim()}
          className="w-full rounded-xl bg-gradient-to-r from-lime to-emerald-400 px-4 py-3 text-sm font-bold text-ink-950 transition hover:brightness-105 disabled:opacity-40"
        >
          {loading ? "診断中…" : "つまずきを診断する"}
        </button>
      </form>

      {result && !loading && (
        <div className="mt-6 animate-fade-up space-y-3">
          {[
            { icon: "🔍", label: "理解が切れている場所", value: result.gap, color: "text-lime" },
            { icon: "🌱", label: "つまずきの根っこ", value: result.cause, color: "text-emerald-400" },
            { icon: "↩️", label: "戻るべき一歩", value: result.backStep, color: "text-accent-soft" },
            { icon: "🎯", label: "今日やること", value: result.nextAction, color: "text-white" },
          ].map((row) => (
            <div key={row.label} className="rounded-2xl border border-white/8 bg-ink-900/50 p-5">
              <div className={`text-xs font-bold uppercase tracking-widest ${row.color}`}>
                {row.icon} {row.label}
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{row.value}</p>
            </div>
          ))}
          <ModeBadge mode={mode} />
        </div>
      )}
    </ToolShell>
  );
}
