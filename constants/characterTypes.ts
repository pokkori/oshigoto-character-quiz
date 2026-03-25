import { ScoreAxis } from './quizQuestions';

export type CharacterTypeId =
  | 'strategist'
  | 'revolutionary'
  | 'innovator'
  | 'pioneer'
  | 'supporter'
  | 'harmony'
  | 'backbone'
  | 'shadow'
  | 'sage'
  | 'anchor'
  | 'craftsman'
  | 'guardian'
  | 'catalyst'
  | 'diplomat'
  | 'explorer'
  | 'balance';

export interface CharacterType {
  id: CharacterTypeId;
  name: string;
  catchphrase: string;
  description: string;
  svgAsset: string;
  primaryColor: string;
  secondaryColor: string;
  mainAxis: ScoreAxis;
}

export const CHARACTER_TYPES: CharacterType[] = [
  {
    id: 'strategist',
    name: '孤高の戦略家',
    catchphrase: '一手先を読む、静かな司令塔',
    description: '感情に左右されず、データと論理で最善手を導き出す。周囲が気づかないリスクをいち早く察知し、チームを正しい方向へ導く職場の羅針盤的存在。',
    svgAsset: 'character_leader',
    primaryColor: '#2563EB',
    secondaryColor: '#1E40AF',
    mainAxis: '主導性',
  },
  {
    id: 'revolutionary',
    name: '嵐を呼ぶ革命家',
    catchphrase: '常識を壊して新時代をつくる',
    description: '「なぜこうなっているの？」が口癖。前例のないアイデアを臆せず提案し、職場に新しい風を吹き込む。エネルギッシュすぎて周囲がついていけないこともあるが、その熱量が組織を動かす。',
    svgAsset: 'character_creative',
    primaryColor: '#7C3AED',
    secondaryColor: '#6D28D9',
    mainAxis: '創造性',
  },
  {
    id: 'innovator',
    name: 'アイデアの魔術師',
    catchphrase: '頭の中はいつもアイデアで満タン',
    description: '会議で突然輝くアイデアを出す天才肌。実現性より発想力が武器で、周囲の「それ面白い！」を引き出すのが得意。詰めの甘さはチームでカバーしてもらいながら価値を発揮する。',
    svgAsset: 'character_creative',
    primaryColor: '#7C3AED',
    secondaryColor: '#5B21B6',
    mainAxis: '創造性',
  },
  {
    id: 'pioneer',
    name: '開拓の先駆者',
    catchphrase: '誰も歩いていない道を自ら切り開く',
    description: '新しい業務や分野を率先して担い、チームのフロントランナーとして走り続ける。時には無謀に見えるが、その行動力が組織に突破口をもたらす。',
    svgAsset: 'character_leader',
    primaryColor: '#2563EB',
    secondaryColor: '#1D4ED8',
    mainAxis: '主導性',
  },
  {
    id: 'supporter',
    name: '縁の下のカンパニー',
    catchphrase: 'あなたの活躍は私が支える',
    description: 'チームの誰かが困っていると真っ先に気づき、サポートに回る。目立つことは少なくても、このひとがいるとチームの安心感が段違い。縁の下の力持ちを超えた「縁の下の主役」。',
    svgAsset: 'character_support',
    primaryColor: '#16A34A',
    secondaryColor: '#15803D',
    mainAxis: '協調性',
  },
  {
    id: 'harmony',
    name: '場の空気を読む名プレイヤー',
    catchphrase: 'この場に必要なものを瞬時に察知',
    description: '会議の緊張感、ランチの雰囲気、上司の機嫌。あらゆる空気を読み、その場に最適な言動ができる達人。職場の人間関係を円滑にする潤滑油として欠かせない存在。',
    svgAsset: 'character_support',
    primaryColor: '#16A34A',
    secondaryColor: '#166534',
    mainAxis: '協調性',
  },
  {
    id: 'backbone',
    name: '職場のバックボーン',
    catchphrase: '私が支えるから、みんなが輝ける',
    description: '表に出ることは少ないが、業務の根幹を支える縁の下の実力者。コツコツと積み上げた信頼と実績が、チームの土台になっている。',
    svgAsset: 'character_stable',
    primaryColor: '#D97706',
    secondaryColor: '#B45309',
    mainAxis: '安定性',
  },
  {
    id: 'shadow',
    name: '陰の実力者',
    catchphrase: '静かに、しかし確実に成果を出す',
    description: '自ら目立とうとはしないが、気づけば重要な仕事をすべてこなしている。人知れず組織の課題を解決し続ける、職場のサイレントヒーロー。',
    svgAsset: 'character_stable',
    primaryColor: '#D97706',
    secondaryColor: '#92400E',
    mainAxis: '安定性',
  },
  {
    id: 'sage',
    name: '知の番人',
    catchphrase: '経験と知識が未来を照らす灯台',
    description: '過去の事例と深い知識を武器に、チームが迷ったときの道標となる。「それ以前も似たケースがあって…」という言葉が職場のリスクを未然に防ぐ。',
    svgAsset: 'character_stable',
    primaryColor: '#D97706',
    secondaryColor: '#78350F',
    mainAxis: '安定性',
  },
  {
    id: 'anchor',
    name: '泰然自若のアンカー',
    catchphrase: 'どんな嵐も動じない大黒柱',
    description: 'トラブルが起きても動じない冷静さで、周囲を安心させる。職場のパニック時に真価を発揮し、「あのひとがいれば大丈夫」と頼られる存在。',
    svgAsset: 'character_stable',
    primaryColor: '#D97706',
    secondaryColor: '#451A03',
    mainAxis: '安定性',
  },
  {
    id: 'craftsman',
    name: '職人気質のスペシャリスト',
    catchphrase: '一点集中で誰も追いつけない領域へ',
    description: '特定の分野に全エネルギーを注ぎ込み、圧倒的な専門性を磨き続ける。「これに関しては彼女（彼）に聞け」と言われるほどの信頼を一点に集中させた職人型。',
    svgAsset: 'character_creative',
    primaryColor: '#7C3AED',
    secondaryColor: '#4C1D95',
    mainAxis: '創造性',
  },
  {
    id: 'guardian',
    name: '組織の守護者',
    catchphrase: 'ルールとチームを守り続ける盾',
    description: '規律とプロセスを重んじ、組織の秩序を守ることに使命感を持つ。時に杓子定規と言われることもあるが、そのおかげでチームのリスクは最小化される。',
    svgAsset: 'character_stable',
    primaryColor: '#D97706',
    secondaryColor: '#7C2D12',
    mainAxis: '安定性',
  },
  {
    id: 'catalyst',
    name: '変化を起こす触媒',
    catchphrase: '私が混ざるだけで化学反応が起きる',
    description: '自分が突出するより、周囲の人の力を引き出すことが得意。誰かの眠れる才能を目覚めさせ、チームの化学反応を起こす不思議な触媒。',
    svgAsset: 'character_support',
    primaryColor: '#16A34A',
    secondaryColor: '#14532D',
    mainAxis: '協調性',
  },
  {
    id: 'diplomat',
    name: '職場の外交官',
    catchphrase: '対立する意見を架け橋でつなぐ',
    description: '部署間の対立、個人の衝突。どんな軋轢も穏やかな言葉でほぐしていく職場の調停者。感情的になった場でも冷静に全員の話を聞き、着地点を見つける名人。',
    svgAsset: 'character_support',
    primaryColor: '#16A34A',
    secondaryColor: '#052E16',
    mainAxis: '協調性',
  },
  {
    id: 'explorer',
    name: '好奇心旺盛な探検家',
    catchphrase: '知らないことに出会うたびにワクワクする',
    description: '新しいツール、新しい手法、新しい課題。何でも「面白そう！」で飛び込む好奇心が武器。浅く広くを極め、チームのアンテナ役として新鮮な情報を持ち込む。',
    svgAsset: 'character_creative',
    primaryColor: '#7C3AED',
    secondaryColor: '#3B0764',
    mainAxis: '創造性',
  },
  {
    id: 'balance',
    name: '万能のバランサー',
    catchphrase: '全方位に気を配れる稀有な存在',
    description: 'リーダーシップも協調性も創造性も安定感も、すべてを高い水準で持ち合わせるオールラウンダー。どんなチームに入っても、どんな役割でも対応できる万能型の職場人。',
    svgAsset: 'character_balance',
    primaryColor: '#0891B2',
    secondaryColor: '#0E7490',
    mainAxis: '協調性',
  },
];

export type ScoreMap = Record<ScoreAxis, number>;

export function determineCharacterType(scores: ScoreMap): CharacterType {
  const { 主導性, 協調性, 創造性, 安定性 } = scores;
  const total = 主導性 + 協調性 + 創造性 + 安定性;

  // バランス型: 全軸が近い
  const maxScore = Math.max(主導性, 協調性, 創造性, 安定性);
  const minScore = Math.min(主導性, 協調性, 創造性, 安定性);
  if (maxScore - minScore <= 2) {
    return CHARACTER_TYPES.find(c => c.id === 'balance')!;
  }

  // 最高軸で判定
  if (主導性 === maxScore) {
    if (創造性 >= 安定性 && 創造性 >= 協調性) {
      return CHARACTER_TYPES.find(c => c.id === 'revolutionary')!;
    }
    return 主導性 >= 8
      ? CHARACTER_TYPES.find(c => c.id === 'strategist')!
      : CHARACTER_TYPES.find(c => c.id === 'pioneer')!;
  }

  if (創造性 === maxScore) {
    if (安定性 >= 協調性) {
      return CHARACTER_TYPES.find(c => c.id === 'shadow')!;
    }
    return 創造性 >= 8
      ? CHARACTER_TYPES.find(c => c.id === 'innovator')!
      : CHARACTER_TYPES.find(c => c.id === 'craftsman')!;
  }

  if (協調性 === maxScore) {
    if (主導性 >= 創造性) {
      return CHARACTER_TYPES.find(c => c.id === 'catalyst')!;
    }
    return 協調性 >= 8
      ? CHARACTER_TYPES.find(c => c.id === 'harmony')!
      : CHARACTER_TYPES.find(c => c.id === 'supporter')!;
  }

  // 安定性最高
  if (協調性 >= 創造性) {
    return CHARACTER_TYPES.find(c => c.id === 'backbone')!;
  }
  return 安定性 >= 8
    ? CHARACTER_TYPES.find(c => c.id === 'anchor')!
    : CHARACTER_TYPES.find(c => c.id === 'guardian')!;
}
