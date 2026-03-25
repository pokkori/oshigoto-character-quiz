import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Animated,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { QuizCard } from '../../components/QuizCard';
import { ProgressBar } from '../../components/ProgressBar';
import { COLORS } from '../../constants/colors';
import { haptic } from '../../lib/haptics';
import { generateBossTypeWithAI } from '../../lib/claude';
import { QuizOption } from '../../constants/quizQuestions';
import { ScoreMap } from '../../constants/characterTypes';

const BOSS_QUESTIONS = [
  {
    id: 1,
    text: '上司はミーティングでどちらが多い？',
    options: [
      { label: '自分の意見を主導的に話す', score: { 主導性: 2 } },
      { label: '部下の意見をよく聞く', score: { 協調性: 2 } },
    ],
  },
  {
    id: 2,
    text: '上司の仕事の進め方は？',
    options: [
      { label: '完璧を求め細かく確認してくる', score: { 安定性: 2 } },
      { label: '結果重視で任せてくれる', score: { 主導性: 2 } },
    ],
  },
  {
    id: 3,
    text: 'ミスが起きたとき、上司は？',
    options: [
      { label: '原因追及よりまず解決策を指示する', score: { 主導性: 2 } },
      { label: '同じミスが起きないよう手順を確認する', score: { 安定性: 2 } },
    ],
  },
  {
    id: 4,
    text: '上司の新しいアイデアへのスタンスは？',
    options: [
      { label: 'リスクより可能性を重視しやってみようとする', score: { 創造性: 2 } },
      { label: '前例と比較して慎重に判断する', score: { 安定性: 2 } },
    ],
  },
  {
    id: 5,
    text: '上司の指示の出し方は？',
    options: [
      { label: '細かく具体的に指示を出す', score: { 安定性: 2 } },
      { label: '大まかな方針を示して任せる', score: { 主導性: 2 } },
    ],
  },
  {
    id: 6,
    text: '上司はランチをどうしているか？',
    options: [
      { label: 'チームを誘ってよくランチに行く', score: { 協調性: 2 } },
      { label: '自席か個人で済ませることが多い', score: { 創造性: 2 } },
    ],
  },
  {
    id: 7,
    text: '部下の成果に対して上司は？',
    options: [
      { label: 'すぐに褒めてくれる', score: { 協調性: 2 } },
      { label: '改善点を積極的にフィードバックする', score: { 安定性: 2 } },
    ],
  },
  {
    id: 8,
    text: '上司が重視するのはどちら？',
    options: [
      { label: 'チームの和・関係性', score: { 協調性: 2 } },
      { label: '個人の成果・数字', score: { 主導性: 2 } },
    ],
  },
  {
    id: 9,
    text: '上司のコミュニケーションスタイルは？',
    options: [
      { label: '一対一での話し合いを好む', score: { 協調性: 1, 安定性: 1 } },
      { label: 'チーム全体への報告・共有を好む', score: { 主導性: 1, 協調性: 1 } },
    ],
  },
  {
    id: 10,
    text: '部下が困っているとき、上司は？',
    options: [
      { label: '気づいてすぐ声をかけてくる', score: { 協調性: 2 } },
      { label: '相談してから動く・部下の自立を重視', score: { 安定性: 2 } },
    ],
  },
];

export default function BossQuizScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<ScoreMap>({ 主導性: 0, 協調性: 0, 創造性: 0, 安定性: 0 });
  const [answers, setAnswers] = useState<(number | null)[]>(Array(BOSS_QUESTIONS.length).fill(null));
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ boss_type: string; working_style: string; attack_advice: string } | null>(null);

  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const cardOpacityAnim = useRef(new Animated.Value(1)).current;

  const animateTransition = (direction: 'forward' | 'back', callback: () => void) => {
    const outX = direction === 'forward' ? -60 : 60;
    Animated.parallel([
      Animated.timing(cardOpacityAnim, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.timing(cardSlideAnim, { toValue: outX, duration: 180, useNativeDriver: true }),
    ]).start(() => {
      callback();
      cardSlideAnim.setValue(direction === 'forward' ? 60 : -60);
      Animated.parallel([
        Animated.timing(cardOpacityAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(cardSlideAnim, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start();
    });
  };

  const handleSelectOption = async (option: QuizOption, index: number) => {
    if (answers[currentStep] !== null) return;

    await haptic.select();

    const newAnswers = [...answers];
    newAnswers[currentStep] = index;
    setAnswers(newAnswers);

    const newScores = { ...scores };
    for (const [axis, value] of Object.entries(option.score) as [keyof ScoreMap, number][]) {
      newScores[axis] = (newScores[axis] ?? 0) + value;
    }
    setScores(newScores);

    setTimeout(() => {
      if (currentStep < BOSS_QUESTIONS.length - 1) {
        animateTransition('forward', () => setCurrentStep(prev => prev + 1));
      } else {
        finishBossQuiz(newScores);
      }
    }, 600);
  };

  const handleBack = () => {
    if (currentStep === 0) return;
    haptic.tab();
    animateTransition('back', () => setCurrentStep(prev => prev - 1));
  };

  const finishBossQuiz = async (finalScores: ScoreMap) => {
    setIsLoading(true);
    try {
      const aiResult = await generateBossTypeWithAI(finalScores);
      if (aiResult) {
        setResult(aiResult);
      } else {
        // フォールバック
        setResult({
          boss_type: '完璧主義マイクロマネジャー',
          working_style: '細部まで気を配り、品質に妥協しない姿勢が強み。部下のアウトプットへの要求水準が高く、進捗確認が頻繁。',
          attack_advice: '報告・連絡・相談を密にすることで信頼関係を構築。仕事の進捗を先回りして共有すると、チェックを最小限に抑えられます。',
        });
      }
    } catch (e) {
      Alert.alert('エラー', '上司タイプの生成に失敗しました。');
    } finally {
      setIsLoading(false);
    }
  };

  if (result) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="上司診断結果を閉じて前の画面に戻る"
          >
            <View style={styles.backArrow} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>上司タイプ診断結果</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.resultContent}>
          <View style={styles.bossTypeCard}>
            <Text style={styles.bossTypeLabel}>上司のタイプ</Text>
            <Text style={styles.bossTypeName}>{result.boss_type}</Text>
          </View>

          <View style={styles.resultSection}>
            <Text style={styles.resultSectionTitle}>上司の仕事スタイル</Text>
            <Text style={styles.resultSectionText}>{result.working_style}</Text>
          </View>

          <View style={styles.resultSection}>
            <Text style={styles.resultSectionTitle}>この上司との付き合い方</Text>
            <Text style={styles.resultSectionText}>{result.attack_advice}</Text>
          </View>

          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="結果を確認して戻る"
          >
            <Text style={styles.doneButtonText}>完了</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const question = BOSS_QUESTIONS[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.backButton, currentStep === 0 && styles.backButtonDisabled]}
          onPress={handleBack}
          disabled={currentStep === 0}
          accessibilityRole="button"
          accessibilityLabel="前の問題に戻る"
          accessibilityState={{ disabled: currentStep === 0 }}
        >
          <View style={styles.backArrow} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <ProgressBar current={currentStep + 1} total={BOSS_QUESTIONS.length} />
        </View>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionLabel}>上司タイプ診断</Text>

        <Animated.View
          style={[
            styles.cardContainer,
            { opacity: cardOpacityAnim, transform: [{ translateX: cardSlideAnim }] },
          ]}
        >
          <QuizCard
            question={question as any}
            onSelect={(option) => {
              const index = question.options.indexOf(option as any);
              handleSelectOption(option as any, index);
            }}
            selectedIndex={answers[currentStep] ?? undefined}
          />
        </Animated.View>
      </View>

      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <ActivityIndicator color="#F59E0B" size="large" />
            <Text style={styles.loadingText}>上司タイプを分析中...</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonDisabled: {
    opacity: 0.3,
  },
  backArrow: {
    width: 10,
    height: 10,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: 'white',
    transform: [{ rotate: '45deg' }],
    marginLeft: 4,
  },
  progressContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 20,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  cardContainer: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15,31,53,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  resultContent: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  bossTypeCard: {
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  bossTypeLabel: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  bossTypeName: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  resultSection: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  resultSectionTitle: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '700',
  },
  resultSectionText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  doneButton: {
    height: 52,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    marginTop: 4,
  },
  doneButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
