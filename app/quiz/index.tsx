import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { QUIZ_QUESTIONS, QuizOption } from '../../constants/quizQuestions';
import { determineCharacterType, ScoreMap } from '../../constants/characterTypes';
import { QuizCard } from '../../components/QuizCard';
import { ProgressBar } from '../../components/ProgressBar';
import { MuteButton } from '../../components/MuteButton';
import { useAudio } from '../../hooks/useAudio';
import { haptic } from '../../lib/haptics';
import { saveDiagnosis } from '../../lib/storage';
import { generateCharacterWithAI } from '../../lib/claude';
import { COLORS } from '../../constants/colors';

const INITIAL_SCORES: ScoreMap = { 主導性: 0, 協調性: 0, 創造性: 0, 安定性: 0 };

export default function QuizScreen() {
  const router = useRouter();
  const { isMuted, toggleMute, playSE, loadAndPlayBGM, stopBGM } = useAudio();
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<ScoreMap>({ ...INITIAL_SCORES });
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUIZ_QUESTIONS.length).fill(null));
  const [isLoading, setIsLoading] = useState(false);

  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const cardOpacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadAndPlayBGM();
    return () => {
      stopBGM();
    };
  }, []);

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

    await playSE('select');
    await haptic.select();

    const newAnswers = [...answers];
    newAnswers[currentStep] = index;
    setAnswers(newAnswers);

    const newScores = { ...scores };
    for (const [axis, value] of Object.entries(option.score) as [keyof ScoreMap, number][]) {
      newScores[axis] = (newScores[axis] ?? 0) + value;
    }
    setScores(newScores);

    // Auto advance after 600ms
    setTimeout(() => {
      if (currentStep < QUIZ_QUESTIONS.length - 1) {
        animateTransition('forward', () => setCurrentStep(prev => prev + 1));
      } else {
        finishQuiz(newScores, newAnswers);
      }
    }, 600);
  };

  const handleBack = () => {
    if (currentStep === 0) return;
    haptic.tab();

    // Undo score
    const prevAnswer = answers[currentStep - 1];
    if (prevAnswer !== null) {
      const prevOption = QUIZ_QUESTIONS[currentStep - 1].options[prevAnswer];
      const newScores = { ...scores };
      for (const [axis, value] of Object.entries(prevOption.score) as [keyof ScoreMap, number][]) {
        newScores[axis] = Math.max(0, (newScores[axis] ?? 0) - value);
      }
      setScores(newScores);

      const newAnswers = [...answers];
      newAnswers[currentStep - 1] = null;
      setAnswers(newAnswers);
    }

    animateTransition('back', () => setCurrentStep(prev => prev - 1));
  };

  const finishQuiz = async (finalScores: ScoreMap, finalAnswers: (number | null)[]) => {
    setIsLoading(true);
    try {
      const characterType = determineCharacterType(finalScores);
      const aiData = await generateCharacterWithAI(finalScores);

      const record = {
        id: Date.now().toString(),
        characterId: characterType.id,
        characterName: aiData?.character_name ?? characterType.name,
        catchphrase: aiData?.short_description ?? characterType.catchphrase,
        description: aiData?.long_description ?? characterType.description,
        scores: finalScores,
        aiData: aiData
          ? {
              strengths: aiData.strengths,
              weaknesses: aiData.weaknesses,
              bestRole: aiData.best_role,
              compatibleTypes: aiData.compatible_types,
            }
          : undefined,
        createdAt: new Date().toISOString(),
      };

      await saveDiagnosis(record);
      stopBGM();
      router.push(`/result/${record.id}`);
    } catch (e) {
      Alert.alert('エラー', '診断結果の生成に失敗しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  const question = QUIZ_QUESTIONS[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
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
          <ProgressBar current={currentStep + 1} total={QUIZ_QUESTIONS.length} />
        </View>

        <MuteButton isMuted={isMuted} onToggle={toggleMute} />
      </View>

      {/* Question */}
      <View style={styles.content}>
        <Text style={styles.sectionLabel}>職場キャラ診断</Text>

        <Animated.View
          style={[
            styles.cardContainer,
            {
              opacity: cardOpacityAnim,
              transform: [{ translateX: cardSlideAnim }],
            },
          ]}
        >
          <QuizCard
            question={question}
            onSelect={(option) => {
              const index = question.options.indexOf(option);
              handleSelectOption(option, index);
            }}
            selectedIndex={answers[currentStep] ?? undefined}
          />
        </Animated.View>
      </View>

      {/* Loading overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <ActivityIndicator color="#F59E0B" size="large" />
            <Text style={styles.loadingText}>AIがキャラクターを分析中...</Text>
            <Text style={styles.loadingSubText}>少々お待ちください</Text>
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
    minWidth: 240,
  },
  loadingText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  loadingSubText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
});
