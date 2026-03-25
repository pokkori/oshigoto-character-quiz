import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { getDiagnosisHistory, DiagnosisRecord, getStreakDays } from '../../lib/storage';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { MuteButton } from '../../components/MuteButton';
import { useAudio } from '../../hooks/useAudio';
import { haptic } from '../../lib/haptics';
import { COLORS } from '../../constants/colors';

export default function HomeScreen() {
  const router = useRouter();
  const { isMuted, toggleMute } = useAudio();
  const [recentDiagnoses, setRecentDiagnoses] = useState<DiagnosisRecord[]>([]);
  const [streakDays, setStreakDays] = useState(0);
  const heroFadeAnim = React.useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  useEffect(() => {
    Animated.timing(heroFadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const loadData = async () => {
    const history = await getDiagnosisHistory();
    setRecentDiagnoses(history.slice(0, 3));
    const streak = await getStreakDays();
    setStreakDays(streak);
  };

  const handleStartDiagnosis = () => {
    haptic.tab();
    router.push('/quiz');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>オシゴトキャラ診断</Text>
          <Text style={styles.appSubTitle}>あなたの職場キャラを発見しよう</Text>
        </View>
        <MuteButton isMuted={isMuted} onToggle={toggleMute} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Streak badge */}
        {streakDays >= 1 && (
          <View style={styles.streakBadge}>
            <View style={styles.streakFlameSvg} />
            <Text style={styles.streakText}>{streakDays}日連続診断中</Text>
          </View>
        )}

        {/* Hero CTA */}
        <Animated.View style={[styles.heroBanner, { opacity: heroFadeAnim }]}>
          <Text style={styles.heroTitle}>職場での自分を、{'\n'}もっと面白く発見しよう</Text>
          <Text style={styles.heroSubText}>
            10問に答えるだけで、AIがあなたの{'\n'}「職場キャラ」を生成します
          </Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartDiagnosis}
            accessibilityRole="button"
            accessibilityLabel="キャラ診断を開始する"
            activeOpacity={0.85}
          >
            <Text style={styles.startButtonText}>診断をはじめる（10問・約1分）</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Use case cards */}
        <View style={styles.useCaseSection}>
          <Text style={styles.sectionTitle}>こんな場面で使える</Text>
          <View style={styles.useCaseGrid}>
            {USE_CASES.map((useCase, index) => (
              <View key={index} style={styles.useCaseCard}>
                <View style={[styles.useCaseIcon, { backgroundColor: useCase.color }]} />
                <Text style={styles.useCaseText}>{useCase.text}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent diagnoses */}
        {recentDiagnoses.length > 0 && (
          <View style={styles.recentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>最近の診断結果</Text>
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/history')}
                accessibilityRole="button"
                accessibilityLabel="診断履歴を全て見る"
              >
                <Text style={styles.seeAllText}>全て見る</Text>
              </TouchableOpacity>
            </View>
            {recentDiagnoses.map((record) => (
              <RecentDiagnosisCard
                key={record.id}
                record={record}
                onPress={() => router.push(`/result/${record.id}`)}
              />
            ))}
          </View>
        )}

        {/* Boss quiz CTA */}
        <TouchableOpacity
          style={styles.bossQuizBanner}
          onPress={() => router.push('/quiz/boss')}
          accessibilityRole="button"
          accessibilityLabel="上司タイプ診断を開始する"
          activeOpacity={0.85}
        >
          <View style={styles.bossQuizContent}>
            <Text style={styles.bossQuizTitle}>上司のタイプを診断しよう</Text>
            <Text style={styles.bossQuizSubTitle}>上司への攻略アドバイスが分かります</Text>
          </View>
          <View style={styles.bossArrow} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function RecentDiagnosisCard({ record, onPress }: { record: DiagnosisRecord; onPress: () => void }) {
  const characterType = CHARACTER_TYPES.find(c => c.id === record.characterId) ?? CHARACTER_TYPES[0];
  const date = new Date(record.createdAt).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' });

  return (
    <TouchableOpacity
      style={styles.recentCard}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${record.characterName}の診断結果を見る`}
      activeOpacity={0.8}
    >
      <View style={[styles.recentColorDot, { backgroundColor: characterType.primaryColor }]} />
      <View style={styles.recentContent}>
        <Text style={styles.recentCharacterName}>{record.characterName}</Text>
        <Text style={styles.recentDate}>{date}</Text>
      </View>
      <View style={styles.recentArrow} />
    </TouchableOpacity>
  );
}

const USE_CASES = [
  { text: '歓迎会の自己紹介ネタに', color: '#2563EB' },
  { text: '上司との関係改善に', color: '#D97706' },
  { text: 'チームの個性把握に', color: '#16A34A' },
  { text: '親睦会の話のタネに', color: '#7C3AED' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  appTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  appSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 20,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.3)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  streakFlameSvg: {
    width: 14,
    height: 18,
    backgroundColor: '#F59E0B',
    borderRadius: 7,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  streakText: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '700',
  },
  heroBanner: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 24,
    padding: 24,
    gap: 16,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 34,
  },
  heroSubText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  startButton: {
    backgroundColor: '#F59E0B',
    borderRadius: 16,
    height: 56,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
  },
  useCaseSection: {
    gap: 12,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  useCaseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  useCaseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    width: '47%',
  },
  useCaseIcon: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  useCaseText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
  recentSection: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAllText: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '600',
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 14,
    padding: 16,
    minHeight: 56,
  },
  recentColorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  recentContent: {
    flex: 1,
    gap: 2,
  },
  recentCharacterName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  recentDate: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  recentArrow: {
    width: 7,
    height: 7,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: COLORS.textMuted,
    transform: [{ rotate: '45deg' }],
  },
  bossQuizBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    padding: 18,
    gap: 14,
    minHeight: 64,
  },
  bossQuizContent: {
    flex: 1,
    gap: 4,
  },
  bossQuizTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  bossQuizSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  bossArrow: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: COLORS.textMuted,
    transform: [{ rotate: '45deg' }],
  },
});
