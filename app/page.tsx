import Link from "next/link";
import { isAiEnabled } from "@/lib/ai";

const tools = [
  {
    href: "/tutor",
    emoji: "🧭",
    eyebrow: "SOCRATIC TUTOR",
    title: "答えを教えないAI家庭教師",
    body: "問題を貼ると、答えではなく『次の一手のヒント』だけを段階的に返す。考える力を奪わない設計。",
    accent: "from-accent to-accent-glow",
  },
  {
    href: "/mbti",
    emoji: "🧬",
    eyebrow: "TYPE × STUDY",
    title: "MBTI×学習法診断",
    body: "16タイプから、あなたの脳に合う勉強法・つまずきやすい罠・環境の作り方をAIが言語化する。",
    accent: "from-fuchsia-400 to-accent",
  },
  {
    href: "/tsumazuki",
    emoji: "🔍",
    eyebrow: "GAP FINDER",
    title: "つまずき診断",
    body: "間違えた問題を入れると『どこで理解が切れたか』を特定し、戻るべき一歩を指し示す。",
    accent: "from-lime to-emerald-400",
  },
];

export default function Home() {
  const live = isAiEnabled();

  return (
    <div>
      {/* Hero */}
      <section className="grid-bg relative overflow-hidden border-b border-white/5">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
              <span className="typing-dot" />
              AI × UX 設計の実験場
              <span className="text-slate-600">/</span>
              <span className={live ? "text-lime" : "text-slate-500"}>
                {live ? "Gemini 稼働中" : "デモモードで公開中"}
              </span>
            </span>
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl">
            <span className="text-gradient">学びが動く</span>瞬間を、
            <br />
            AIとUXでデザインする。
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            「答えを渡す」AIは、もう十分ある。
            <br className="hidden sm:block" />
            ここにあるのは、<span className="text-slate-200">人が自分で動き出す</span>ように設計された小さな学習ツール群。
            ログイン不要、そのまま触れます。
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/tutor"
              className="rounded-xl bg-gradient-to-r from-accent to-accent-glow px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:brightness-110"
            >
              まず1つ触ってみる →
            </Link>
            <a
              href="https://github.com/0720k-s"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
            >
              作者のGitHub
            </a>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-xl font-bold tracking-tight text-slate-100">3つの実験</h2>
          <span className="text-xs text-slate-500">全部ログイン不要・無料</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {tools.map((t, i) => (
            <Link
              key={t.href}
              href={t.href}
              className="group relative flex flex-col rounded-2xl border border-white/8 bg-ink-900/60 p-6 transition hover:-translate-y-1 hover:border-white/20 hover:bg-ink-800/70"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div
                className={`mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${t.accent} text-xl shadow-lg`}
              >
                {t.emoji}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {t.eyebrow}
              </span>
              <h3 className="mt-1 text-base font-bold text-slate-100">{t.title}</h3>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-400">{t.body}</p>
              <span className="mt-4 text-sm font-medium text-accent-soft opacity-0 transition group-hover:opacity-100">
                触ってみる →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-xl font-bold tracking-tight text-slate-100">なぜ「答えを渡さない」のか</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {[
              {
                n: "01",
                h: "行動の設計 > 情報の提供",
                b: "正解を渡すと、人は考えるのをやめる。UXの役割は『次の一歩を踏み出したくなる状態』を作ること。",
              },
              {
                n: "02",
                h: "AIは伴走者であって答案ではない",
                b: "家庭教師の現場で効くのは、詰めすぎず、突き放しすぎない絶妙な距離。それをプロンプトで再現する。",
              },
              {
                n: "03",
                h: "触れて初めて伝わる",
                b: "スライドより1回の体験。ログインもDBも挟まず、開いた瞬間に価値が伝わる導線にした。",
              },
            ].map((c) => (
              <div key={c.n} className="rounded-2xl border border-white/8 bg-ink-900/40 p-5">
                <div className="text-sm font-black text-accent-soft">{c.n}</div>
                <h3 className="mt-2 text-sm font-bold text-slate-100">{c.h}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
