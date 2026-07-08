import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-500">
          <span className="font-semibold text-slate-300">AI学習ラボ</span> — AI×UX設計の実験場
          <div className="mt-1 text-xs text-slate-600">
            by しゅんK / つなぐラボ ・ Next.js + TypeScript + Gemini
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <a
            href="https://github.com/0720k-s"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 hover:text-accent-soft"
          >
            GitHub
          </a>
          <Link href="/tutor" className="text-slate-400 hover:text-accent-soft">
            触ってみる →
          </Link>
        </div>
      </div>
    </footer>
  );
}
