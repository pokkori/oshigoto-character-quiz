import Anthropic from 'npm:@anthropic-ai/sdk@0.27.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { scores } = await req.json();
    const { 主導性, 協調性, 創造性, 安定性 } = scores;

    const anthropic = new Anthropic({
      apiKey: Deno.env.get('ANTHROPIC_API_KEY'),
    });

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `あなたは職場キャラクター診断の専門家です。以下の診断スコアから、ユニークで記憶に残るキャラクター名と説明文を生成してください。

診断スコア（各0-20点）:
- 主導性: ${主導性}
- 協調性: ${協調性}
- 創造性: ${創造性}
- 安定性: ${安定性}

以下のJSON形式で出力してください（他のテキストなし）:
{
  "character_name": "職場キャラ名（漢字・カタカナを含む独自のキャラ名・10文字以内）",
  "short_description": "キャッチフレーズ（30文字以内）",
  "long_description": "職場での特徴説明（150文字）",
  "strengths": ["強み1（15文字以内）", "強み2（15文字以内）", "強み3（15文字以内）"],
  "weaknesses": ["弱み1（15文字以内）", "弱み2（15文字以内）"],
  "best_role": "最も輝くポジション（20文字以内）",
  "compatible_types": "相性の良い同僚タイプ（30文字以内）"
}

ルール:
- キャラクター名は職場文脈で使えるユーモアある名前
- 否定的すぎない・傷つけない表現
- ビジネスシーンで共有できる内容
- 厳禁: 差別的表現・外見に関する言及・絵文字の使用`,
        },
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in response');
    }

    // JSON抽出
    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON in response');
    }

    const characterData = JSON.parse(jsonMatch[0]);

    return new Response(JSON.stringify(characterData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('generate-character error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate character' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
