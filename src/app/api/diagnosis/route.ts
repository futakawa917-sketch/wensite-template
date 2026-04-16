import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { propertyType, prefecture, city, area, age, condition } = body;

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `あなたは不動産買取業者の査定AIです。以下の物件情報から、買取価格の概算を算出してください。

## 物件情報
- 物件種別: ${propertyType}
- 所在地: ${prefecture} ${city}
- 面積: ${area}㎡
- 築年数: ${age}年
- 物件の状態: ${condition}

## 算出ルール
- 実際の不動産取引データに基づいた現実的な価格を算出すること
- 買取価格は市場価格の60〜80%程度で算出する（買取業者のため）
- 築年数が古いほど、状態が悪いほど安くなる
- 地方は都市部より安い
- 結果は以下のJSON形式で返答すること（JSON以外のテキストは一切出力しないでください）

\`\`\`json
{
  "minPrice": 最低買取価格（万円、数値のみ）,
  "maxPrice": 最高買取価格（万円、数値のみ）,
  "averagePrice": 中央買取価格（万円、数値のみ）,
  "pricePerTsubo": 坪単価（万円、数値のみ）,
  "marketPrice": 市場相場（万円、数値のみ）,
  "factors": [価格に影響した要因を3つ、文字列の配列],
  "recommendation": "売主へのアドバイス（100文字以内）"
}
\`\`\``,
        },
      ],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "査定結果の解析に失敗しました" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "査定処理中にエラーが発生しました" }, { status: 500 });
  }
}
