# オシゴトキャラ診断 - BGM・効果音ファイル

以下のMP3ファイルを配置してください（Soundrawで生成推奨）:

## BGM
- bgm_quiz.mp3 - 診断中BGM（60秒ループ）
  - ジャンル: Upbeat Pop / Corporate Casual
  - BPM: 110, ムード: Fun, Exciting, Professional
- bgm_result.mp3 - 結果発表BGM（盛り上がる曲）
  - ジャンル: Fanfare / Celebratory, BPM: 130

## 効果音
- se_select.mp3 - 選択肢タップ時（軽快なクリック音）
- se_next.mp3 - 次の問いへ進む時
- se_reveal.mp3 - キャラクター結果が出る瞬間（ドラムロール+ファンファーレ）
- se_share.mp3 - シェアボタン押下時
- se_streak.mp3 - ストリーク達成時

配置後、hooks/useAudio.ts のコメントアウト部分を有効化してください。
