export type ScoreAxis = '主導性' | '協調性' | '創造性' | '安定性';

export interface QuizOption {
  label: string;
  score: Partial<Record<ScoreAxis, number>>;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: [QuizOption, QuizOption];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: '会議で新しいアイデアが出たとき、あなたはどちらに近い？',
    options: [
      { label: 'まず「やってみよう！」と動き出す', score: { 主導性: 2 } },
      { label: '周りの反応を見てから判断する', score: { 協調性: 2 } },
    ],
  },
  {
    id: 2,
    text: '締め切りが迫ったプロジェクト、あなたのスタンスは？',
    options: [
      { label: '自分でどんどん進めて巻き取る', score: { 主導性: 2 } },
      { label: 'チームで手分けして確実に仕上げる', score: { 協調性: 2 } },
    ],
  },
  {
    id: 3,
    text: '問題が起きたとき、最初に取る行動は？',
    options: [
      { label: '原因より解決策を先に考える', score: { 創造性: 2 } },
      { label: 'まずは現状把握・事実確認をする', score: { 安定性: 2 } },
    ],
  },
  {
    id: 4,
    text: '新しいメンバーが入ってきたとき、あなたは？',
    options: [
      { label: '率先して話しかけて輪に引き込む', score: { 協調性: 2 } },
      { label: '本人のペースに合わせてそっと見守る', score: { 安定性: 2 } },
    ],
  },
  {
    id: 5,
    text: '業務改善のアイデアが浮かんだとき、どうする？',
    options: [
      { label: '上司にすぐ提案・実行に移す', score: { 主導性: 2 } },
      { label: 'まず同僚に相談して意見を集める', score: { 協調性: 2 } },
    ],
  },
  {
    id: 6,
    text: '仕事のやり方は？',
    options: [
      { label: '毎回新しいやり方を試したい', score: { 創造性: 2 } },
      { label: '確実な方法を積み上げていく方が好き', score: { 安定性: 2 } },
    ],
  },
  {
    id: 7,
    text: '職場でのあなたの立ち位置は？',
    options: [
      { label: '意見を引っ張るリード役が多い', score: { 主導性: 2 } },
      { label: 'みんなの気持ちをつなぐ潤滑油タイプ', score: { 協調性: 2 } },
    ],
  },
  {
    id: 8,
    text: '予想外のトラブルが発生！あなたは？',
    options: [
      { label: '即断即決・まず動く', score: { 主導性: 1, 創造性: 1 } },
      { label: '手順を踏んで冷静に対処する', score: { 安定性: 2 } },
    ],
  },
  {
    id: 9,
    text: '職場のランチ、どちらが好き？',
    options: [
      { label: 'いつも新しいお店を開拓したい', score: { 創造性: 2 } },
      { label: '気の合うメンバーと行きつけの店へ', score: { 協調性: 1, 安定性: 1 } },
    ],
  },
  {
    id: 10,
    text: '1年後の自分のキャリアイメージは？',
    options: [
      { label: '新しいプロジェクトを動かして結果を出している', score: { 主導性: 1, 創造性: 1 } },
      { label: 'チームの信頼を積み重ねて安定した存在になっている', score: { 協調性: 1, 安定性: 1 } },
    ],
  },
];
