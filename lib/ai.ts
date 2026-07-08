/**
 * AI呼び出しの共通ラッパー。
 *
 * GEMINI_API_KEY が設定されていれば Google Gemini を叩く。
 * 未設定なら null を返し、各ツール側の「デモモード」フォールバックに切り替わる。
 * → APIキー無しでもリポジトリを clone した人がそのまま画面を触れる。
 */

const MODEL = "gemini-1.5-flash";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

export function isAiEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

export interface GenerateOptions {
  system: string;
  user: string;
  /** 0.0〜1.0。低いほど堅い出力 */
  temperature?: number;
}

/**
 * Geminiへ問い合わせてテキストを返す。
 * キー未設定・失敗時は null（呼び出し側でデモ応答にフォールバック）。
 */
export async function generate(opts: GenerateOptions): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(`${ENDPOINT}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: opts.system }] },
        contents: [{ role: "user", parts: [{ text: opts.user }] }],
        generationConfig: {
          temperature: opts.temperature ?? 0.7,
          maxOutputTokens: 1024,
        },
      }),
      // 公開デモ用に短めのタイムアウト
      signal: AbortSignal.timeout(20_000),
    });

    if (!res.ok) {
      console.error("Gemini API error:", res.status, await res.text());
      return null;
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch (err) {
    console.error("Gemini request failed:", err);
    return null;
  }
}
