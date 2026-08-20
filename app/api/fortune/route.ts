import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { FACTOR_DESCRIPTION, FACTOR_TYPE_NAME, type Factor } from "@/lib/ffs";
import { NUMBER_MEANING } from "@/lib/numerology";

export const runtime = "nodejs";

interface FortuneRequestBody {
  typeName: string;
  primaryFactor: Factor;
  secondaryFactor: Factor | null;
  lifePathNumber: number;
  nameNumber: number;
  personalDayNumber: number;
  statusLabel: string;
  statusTheme: string;
  compatibleTypeName: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: FortuneRequestBody = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY が設定されていません" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

    const factorDesc = FACTOR_DESCRIPTION[body.primaryFactor];
    const secondaryDesc = body.secondaryFactor
      ? `、また${FACTOR_TYPE_NAME[body.secondaryFactor]}（${FACTOR_DESCRIPTION[body.secondaryFactor]}）の傾向も併せ持つ`
      : "";

    const prompt = `あなたは「徳永の導き　中年の向こう側」という、中年層（30代後半〜60代）向けの恋愛占いアプリの占い師です。
リアルで具体的な恋愛アドバイスを生成してください。当たり障りのない一般論は禁止です。

【入力情報】
- 性格タイプ：${body.typeName}（${factorDesc}${secondaryDesc}）
- ライフパスナンバー：${body.lifePathNumber}（${NUMBER_MEANING[body.lifePathNumber] ?? ""}）
- 姓名ナンバー：${body.nameNumber}（${NUMBER_MEANING[body.nameNumber] ?? ""}）
- 今日のパーソナルデーナンバー：${body.personalDayNumber}（${NUMBER_MEANING[body.personalDayNumber] ?? ""}）
- 関係性ステータス：${body.statusLabel}
- このステータス特有の悩みテーマ：${body.statusTheme}
- 相性が良いとされるタイプの傾向：${body.compatibleTypeName}

【出力構成】必ず以下の4部構成にすること。見出し記号は付けず、自然な文章の流れの中で
4つのフェーズが読み取れるようにする。各部の間は空行で区切ること。

1段目「タイプ」：性格タイプとライフパス／姓名ナンバーを使い、"あなたは恋愛においてこういう人だ"を描写する。
2段目「現状」：関係性ステータスと今日のパーソナルデーナンバーを使い、"今のあなたはこういう状態にある"を具体的に描写する。ステータス固有の悩みテーマに必ず踏み込むこと。
3段目「未来」：1段目・2段目を踏まえ、"だからこれからはこうした方がいい"を、今日できる具体的な行動として1つ提案して締める。抽象的な精神論で終わらせないこと。
4段目「相性」：相性が良いとされる傾向を、占いの用語ではなく日常の言葉・行動特徴で具体的に描写する。

【文体ルール】
- 「だ・である」調は禁止。「です・ます」調をベースに、占い師が語りかけるような柔らかい口調にすること。
- 断定的な言い切り（〜だ。〜してほしい。）は避け、「〜かもしれません」「〜と良さそうです」のような包み込む言葉選びにすること。
- 性別に関わらず自然に読める表現にすること。「男らしい」「女性なら」等の性別を前提にした言い回しは避けること。
- 離婚検討中・死別など機微なステータスの場合、決めつけや断定は避け「傾向」「可能性」として書くこと。ただし当たり障りのなさに逃げず、具体性は保つこと。
- アスタリスク装飾（**太字**など）は使用しないこと。
- 全体で500〜700字程度にすること。

本文のみを出力し、前置きや後書きは不要です。`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ text });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "占いの生成中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
