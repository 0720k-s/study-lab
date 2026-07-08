import Link from "next/link";

interface ToolShellProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string; // tailwind gradient classes
  children: React.ReactNode;
}

export function ToolShell({
  eyebrow,
  title,
  description,
  accent = "from-accent to-accent-glow",
  children,
}: ToolShellProps) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300"
      >
        ← ラボのトップに戻る
      </Link>

      <div className="animate-fade-up">
        <span
          className={`inline-block bg-gradient-to-r ${accent} bg-clip-text text-xs font-bold uppercase tracking-widest text-transparent`}
        >
          {eyebrow}
        </span>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-50 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-400">
          {description}
        </p>
      </div>

      <div className="mt-8">{children}</div>
    </div>
  );
}

/** AI稼働中 / デモモード の表示バッジ */
export function ModeBadge({ mode }: { mode: "ai" | "demo" | null }) {
  if (!mode) return null;
  if (mode === "ai") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 text-xs font-medium text-lime">
        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
        Gemini 稼働中
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-400">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
      デモモード（APIキー未設定）
    </span>
  );
}
