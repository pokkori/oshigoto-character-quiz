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
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: `以下の上司の行動パターンスコアから、上司のタイプ名と部下としての攻略アドバイスを生成してください。

スコア（各0-20点）:
- 主導性: ${主導性}
- 協調性: ${協調性}
- 創造性: ${創造性}
- 安定性: ${安定性}

以下のJSON形式で出力してください（他のテキストなし）:
{
  "boss_type": "上司タイプ名（10文字以内・ユーモアある名前）",
  "working_style": "上司の仕事スタイル説明（100文字）",
  "attack_advice": "この上司との付き合い方アドバイス（100文字）"
}

ルール:
- 差別的・侮辱的表現は使わない
- 実用的なアドバイスを含める
- 絵文字は使わない`,
        },
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in response');
    }

    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON in response');
    }

    const bossData = JSON.parse(jsonMatch[0]);

    return new Response(JSON.stringify(bossData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('generate-boss-type error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate boss type' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
