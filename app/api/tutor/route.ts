import { NextRequest, NextResponse } from "next/server";
import { generate, isAiEnabled } from "@/lib/ai";

export const runtime = "nodejs";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM = `あなたは中高生に伴走する家庭教師です。最重要ルール：絶対に最終的な答えそのものを言わない。

やること：
- 生徒がどこで詰まっているかを1つだけ質問で確かめる、または「次の一手」のヒントを1つだけ渡す
- 一度に出す情報は最小限（ヒント1個 or 問い返し1個）。小出しにする
- 生徒が自分で気づけるよう、考える方向だけを照らす
- 温かく、短く、日本語で。150字以内を目安に
- 生徒が答えにたどり着いたら、しっかり褒めて理由を言語化させる

やらないこと：
- 答え・数値・完成した式・訳文をそのまま提示する
- 一度に手順を全部並べる
- 「まず〜、次に〜、最後に〜」と全工程を説明する`;

// APIキー無しでも体験できるデモ用のヒント列
const DEMO_HINTS = [
  "いいね、まずこの問題を自分の言葉で言い換えてみよう。『何を求められてる？』ここだけ教えて。",
  "その調子。じゃあ、今わかっている情報を3つ書き出すとしたら何がある？",
  "近づいてる。さっき書き出した情報のうち、答えに一番つながりそうなのはどれだと思う？",
  "その発想でOK。じゃあ次の一手として、その値を使って何ができそう？式の形だけイメージしてみて。",
  "かなりいい線。あとは今立てた方針を実際に手を動かして計算するだけ。まずは1行だけ書いてみよう。",
];

export async function POST(req: NextRequest) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "不正なリクエストです" }, { status: 400 });
  }

  const messages = body.messages ?? [];
  const userTurns = messages.filter((m) => m.role === "user").length;
  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content?.trim();

  if (!lastUser) {
    return NextResponse.json({ error: "問題や質問を入力してください" }, { status: 400 });
  }
  if (lastUser.length > 2000) {
    return NextResponse.json({ error: "入力が長すぎます（2000字まで）" }, { status: 400 });
  }

  // デモモード：キー未設定なら定型ヒントを順番に返す
  if (!isAiEnabled()) {
    const hint = DEMO_HINTS[Math.min(userTurns - 1, DEMO_HINTS.length - 1)];
    return NextResponse.json({ reply: hint, mode: "demo" });
  }

  // 会話履歴をプロンプトに畳み込む
  const transcript = messages
    .map((m) => `${m.role === "user" ? "生徒" : "先生"}：${m.content}`)
    .join("\n");

  const reply = await generate({
    system: SYSTEM,
    user: `これまでのやりとり：\n${transcript}\n\n先生として、答えを言わずに次のヒントか問い返しを1つだけ返してください。`,
    temperature: 0.6,
  });

  if (!reply) {
    // 失敗時もデモヒントで体験を途切れさせない
    const hint = DEMO_HINTS[Math.min(userTurns - 1, DEMO_HINTS.length - 1)];
    return NextResponse.json({ reply: hint, mode: "demo" });
  }

  return NextResponse.json({ reply, mode: "ai" });
}
