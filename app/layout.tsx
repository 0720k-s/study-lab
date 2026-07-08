import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "AI学習ラボ — AI×UXで『学びが動く』瞬間をつくる",
  description:
    "答えを教えないAI家庭教師、MBTI×学習法診断、つまずき診断。AI×UX設計で「人が動く仕組み」を試せる実験場。by しゅんK / つなぐラボ",
  metadataBase: new URL("https://study-lab.example.com"),
  openGraph: {
    title: "AI学習ラボ",
    description: "AI×UX設計で「学びが動く」瞬間をデザインする実験場",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI学習ラボ",
    description: "AI×UX設計で「学びが動く」瞬間をデザインする実験場",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
