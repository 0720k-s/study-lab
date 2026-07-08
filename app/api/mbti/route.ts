import { NextRequest, NextResponse } from "next/server";
import { generate, isAiEnabled } from "@/lib/ai";

export const runtime = "nodejs";

const TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP",
];

interface StudyResult {
  summary: string;
  methods: string[];
  pitfalls: string[];
  tip: string;
}

const SYSTEM = `あなたはMBTIと学習科学に詳しい学習コーチです。与えられたMBTIタイプに合わせて、勉強法を具体的に提案します。
必ず次のJSON形式のみで返答してください（前置き・コードブロック不要）：
{
  "summary": "そのタイプの学習スタイルを1〜2文で。日本語",
  "methods": ["合う勉強法を具体的に3つ。各30字程度"],
  "pitfalls": ["ハマりやすい落とし穴を2つ。各30字程度"],
  "tip": "環境づくり・続け方のコツを1文で"
}`;

// デモ用：4軸の特性から機械的に組み立てる簡易ロジック
function demoResult(type: string): StudyResult {
  const [ie, ns, tf, jp] = type.split("");
  const methods: string[] = [];
  const pitfalls: string[] = [];

  methods.push(ie === "I" ? "静かな環境で一人集中する時間を固定する" : "友達や勉強会で話しながら覚える");
  methods.push(ns === "N" ? "全体像・つながりを先に掴んでから細部へ" : "具体例と手を動かす反復から入る");
  methods.push(tf === "T" ? "『なぜそうなるか』を理屈で納得させる" : "意味や自分ごと化で腹落ちさせる");

  pitfalls.push(jp === "J" ? "計画を完璧に作りすぎて動けなくなる" : "気分次第で計画が崩れやすい");
  pitfalls.push(ns === "N" ? "面白い脱線に飛んで基礎の反復を飛ばす" : "暗記に頼り応用でつまずく");

  return {
    summary: `${type}は「${ie === "I" ? "内向的にじっくり" : "外向的に発信しながら"}${ns === "N" ? "概念から" : "具体から"}」学ぶと伸びやすいタイプ。`,
    methods,
    pitfalls,
    tip: jp === "J"
      ? "計画は7割で走り出し、走りながら直すと続きやすい。"
      : "時間割より『やる場所とトリガー』を固定すると安定する。",
  };
}

export async function POST(req: NextRequest) {
  let body: { type?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "不正なリクエストです" }, { status: 400 });
  }

  const type = (body.type ?? "").toUpperCase();
  if (!TYPES.includes(type)) {
    return NextResponse.json({ error: "MBTIタイプを選んでください" }, { status: 400 });
  }

  if (!isAiEnabled()) {
    return NextResponse.json({ result: demoResult(type), mode: "demo" });
  }

  const raw = await generate({
    system: SYSTEM,
    user: `MBTIタイプ：${type}\nこのタイプに最適な勉強法を、指定のJSON形式で返してください。`,
    temperature: 0.7,
  });

  if (raw) {
    try {
      const cleaned = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned) as StudyResult;
      if (parsed.summary && Array.isArray(parsed.methods)) {
        return NextResponse.json({ result: parsed, mode: "ai" });
      }
    } catch {
      // パース失敗はデモにフォールバック
    }
  }

  return NextResponse.json({ result: demoResult(type), mode: "demo" });
}
