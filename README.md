# 🧪 AI学習ラボ（study-lab）

> AI × UX 設計で「**学びが動く**」瞬間をデザインする実験場。

「答えを渡すAI」はもう十分ある。ここに置いたのは、**人が自分で動き出す**ように設計した小さな学習ツール群です。ログイン不要・DB不要で、開いた瞬間に触れます。

**🔗 デモ（ログイン不要・即体験）:** https://study-lab-jade.vercel.app/

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google-Gemini-8e75ff?logo=googlegemini&logoColor=white)

---

## 収録している3つの実験

| ツール | パス | やること |
|---|---|---|
| 🧭 **答えを教えないAI家庭教師** | `/tutor` | 問題を貼ると、答えではなく「次の一手のヒント」だけを小出しに返すソクラテス式の伴走AI |
| 🧬 **MBTI×学習法診断** | `/mbti` | 16タイプから、脳に合う勉強法・ハマる罠・環境づくりをAIが言語化 |
| 🔍 **つまずき診断** | `/tsumazuki` | 間違えた問題から「どこで理解が切れたか」を特定し、戻るべき一歩を提示 |

### 設計思想
- **行動の設計 > 情報の提供** — 正解を渡すと人は考えるのをやめる。UXの役割は「次の一歩を踏み出したくなる状態」を作ること。
- **AIは伴走者であって答案ではない** — 詰めすぎず突き放しすぎない距離感を、システムプロンプトで再現。
- **触れて初めて伝わる** — 認証もDBも挟まず、開いた瞬間に価値が届く導線に。

---

## 技術スタック

- **Next.js 15**（App Router）+ **TypeScript**
- **Tailwind CSS**
- **Google Gemini API**（`gemini-1.5-flash`）をサーバー側（API Routes）から呼び出し
- ホスティング想定：**Vercel**

### デモモード（APIキー不要で動く）
`GEMINI_API_KEY` を設定しなくても、各ツールは**定型応答のデモモード**で動作します。
リポジトリをcloneした人がそのまま画面を触れるようにするための設計です。キーを設定すると自動でGemini稼働に切り替わります（画面右下のバッジで判別）。

---

## ローカル起動

```bash
git clone https://github.com/0720k-s/study-lab.git
cd study-lab
npm install

# （任意）AIを有効化する場合
cp .env.example .env.local
# .env.local に GEMINI_API_KEY を記入

npm run dev
# → http://localhost:3000
```

## デプロイ（Vercel）

1. このリポジトリをGitHubにpush
2. [Vercel](https://vercel.com) で **Import Project** → リポジトリを選択
3. Environment Variables に `GEMINI_API_KEY` を追加（省略時はデモモードで公開される）
4. Deploy → 発行されたURLをこのREADMEと[プロフィール](https://github.com/0720k-s)に掲載

---

## ディレクトリ構成

```
app/
├── page.tsx              # ランディング（3ツールへの導線）
├── tutor/page.tsx        # AI家庭教師（チャットUI）
├── mbti/page.tsx         # MBTI診断（16タイプ選択）
├── tsumazuki/page.tsx    # つまずき診断（フォーム）
└── api/
    ├── tutor/route.ts
    ├── mbti/route.ts
    └── tsumazuki/route.ts
components/                # 共通UI（Header / Footer / ToolShell）
lib/ai.ts                 # Gemini呼び出し + デモフォールバック
```

---

Made by **しゅんK** / [つなぐラボ](https://github.com/0720k-s) — AI×UXで「人が動く仕組み」をデザインしています。
