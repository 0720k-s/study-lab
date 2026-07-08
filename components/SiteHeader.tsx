import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-glow text-sm font-black text-white shadow-lg shadow-accent/20">
            AI
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100">
            学習ラボ
            <span className="ml-1.5 text-slate-500 group-hover:text-slate-400">/ study-lab</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/tutor" className="rounded-lg px-3 py-1.5 text-slate-400 hover:bg-white/5 hover:text-slate-100">
            AI家庭教師
          </Link>
          <Link href="/mbti" className="rounded-lg px-3 py-1.5 text-slate-400 hover:bg-white/5 hover:text-slate-100">
            MBTI診断
          </Link>
          <Link href="/tsumazuki" className="rounded-lg px-3 py-1.5 text-slate-400 hover:bg-white/5 hover:text-slate-100">
            つまずき診断
          </Link>
        </nav>
      </div>
    </header>
  );
}
