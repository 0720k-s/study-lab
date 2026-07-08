import { NextRequest, NextResponse } from "next/server";
import { generate, isAiEnabled } from "@/lib/ai";

export const runtime = "nodejs";

interface GapResult {
  gap: string;        // どこで理解が切れているか
  cause: string;      // つまずきの根っこ
  backStep: string;   // 戻るべき一歩
  nextAction: string; // 次にやること
}

const SYSTEM = `あなたは学習のつまずきを診断する専門家です。生徒が間違えた問題から、表面のミスではなく「理解が切れている根っこ」を特定します。
必ず次のJSON形式のみで返答（前置き・コードブロック不要）：
{
  "gap": "どこで理解が切れているかを1文で。日本語",
  "cause": "つまずきの根本原因を1〜2文で",
  "backStep": "どの単元・概念まで戻ると解消するかを具体的に1文で",
  "nextAction": "今日やる具体的な次の一歩を1文で"
}
答えそのものは書かず、あくまで「どこを埋めれば自力で解けるか」を示すこと。`;

function demoResult(subject: string): GapResult {
  return {
    gap: `${subject || "この問題"}では、公式や手順は覚えていても「どの場面で使うか」の判断でつまずいている可能性が高いです。`,
    cause: "解法を『暗記』で処理していて、問題文の条件と解法を結びつける手がかりが定着していない状態です。",
    backStep: "一つ前の基本例題に戻り、『なぜこの解法を選ぶのか』を声に出して説明できるか確認しましょう。",
    nextAction: "同じタイプの基本問題を3問、解法を選んだ理由を一言メモしながら解いてみてください。",
  };
}

export async function POST(req: NextRequest) {
  let body: { subject?: string; problem?: string; myAnswer?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "不正なリクエストです" }, { status: 400 });
  }

  const subject = (body.subject ?? "").slice(0, 40);
  const problem = (body.problem ?? "").trim();
  const myAnswer = (body.myAnswer ?? "").trim();

  if (!problem) {
    return NextResponse.json({ error: "間違えた問題を入力してください" }, { status: 400 });
  }
  if (problem.length > 2000) {
    return NextResponse.json({ error: "入力が長すぎます（2000字まで）" }, { status: 400 });
  }

  if (!isAiEnabled()) {
    return NextResponse.json({ result: demoResult(subject), mode: "demo" });
  }

  const raw = await generate({
    system: SYSTEM,
    user: `教科：${subject || "未指定"}\n間違えた問題：${problem}\n生徒の答え（任意）：${myAnswer || "なし"}\n\nこの生徒のつまずきを指定JSON形式で診断してください。`,
    temperature: 0.5,
  });

  if (raw) {
    try {
      const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim()) as GapResult;
      if (parsed.gap && parsed.backStep) {
        return NextResponse.json({ result: parsed, mode: "ai" });
      }
    } catch {
      // fallthrough
    }
  }

  return NextResponse.json({ result: demoResult(subject), mode: "demo" });
}
