-- オシゴトキャラ診断 Supabase スキーマ

-- 診断結果テーブル
CREATE TABLE IF NOT EXISTS diagnosis_results (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users,
  result_type     text NOT NULL DEFAULT 'self',  -- 'self' / 'boss'
  character_name  text NOT NULL,
  short_desc      text NOT NULL,
  long_desc       text NOT NULL,
  strengths       text[],
  weaknesses      text[],
  best_role       text,
  score_主導性    int NOT NULL DEFAULT 0,
  score_協調性    int NOT NULL DEFAULT 0,
  score_創造性    int NOT NULL DEFAULT 0,
  score_安定性    int NOT NULL DEFAULT 0,
  character_id    text,
  ai_raw_response jsonb,
  created_at      timestamptz DEFAULT now()
);

-- チーム診断テーブル（B2B法人プラン）
CREATE TABLE IF NOT EXISTS team_diagnosis (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id     uuid NOT NULL DEFAULT gen_random_uuid(),
  owner_id    uuid REFERENCES auth.users NOT NULL,
  team_name   text NOT NULL,
  invite_code text UNIQUE NOT NULL,
  created_at  timestamptz DEFAULT now()
);

-- チームメンバーテーブル
CREATE TABLE IF NOT EXISTS team_members (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id     uuid REFERENCES team_diagnosis NOT NULL,
  user_id     uuid REFERENCES auth.users NOT NULL,
  result_id   uuid REFERENCES diagnosis_results,
  joined_at   timestamptz DEFAULT now()
);

-- キャラタイプ別集計ビュー（ランキング用）
CREATE OR REPLACE VIEW character_ranking AS
SELECT
  character_id,
  COUNT(*) as count,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 1) as percent
FROM diagnosis_results
WHERE result_type = 'self'
  AND character_id IS NOT NULL
GROUP BY character_id
ORDER BY count DESC;

-- RLS (Row Level Security) 設定
ALTER TABLE diagnosis_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_diagnosis ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- 自分のデータのみ参照・更新可能
CREATE POLICY "Users can manage own diagnosis results"
  ON diagnosis_results
  FOR ALL
  USING (auth.uid() = user_id);

-- character_ranking は全員参照可能
CREATE POLICY "Anyone can view character ranking"
  ON diagnosis_results
  FOR SELECT
  USING (true);
