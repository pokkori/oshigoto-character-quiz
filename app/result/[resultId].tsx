import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Share,
  Alert,
  Animated,
  Linking,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getDiagnosisById, DiagnosisRecord } from '../../lib/storage';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { JobType, getJobTypeByCharacterId, getTodayHint } from '../../constants/jobTypes';
import { CharacterReveal } from '../../components/CharacterReveal';
import { AdBanner } from '../../components/AdBanner';
import { COLORS } from '../../constants/colors';
import { haptic } from '../../lib/haptics';
import { updateStreakAsync } from '../../lib/storage';
import { scheduleDiagnosisReminder } from '../../lib/notifications';
import { scheduleDailyJobHintNotification } from '../../lib/jobNotifications';

export default function ResultScreen() {
  const { resultId } = useLocalSearchParams<{ resultId: string }>();
  const router = useRouter();
  const [record, setRecord] = useState<DiagnosisRecord | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [streakDays, setStreakDays] = useState(0);
  const [jobType, setJobType] = useState<JobType | null>(null);
  const contentFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!resultId) return;
    (async () => {
      const r = await getDiagnosisById(resultId as string);
      setRecord(r);

      if (r) {
        const jt = getJobTypeByCharacterId(r.characterId);
        setJobType(jt);
        // デイリーヒント通知をスケジュール登録（権限確認込み）
        await scheduleDailyJobHintNotification(r.characterId);
      }

      const streak = await updateStreakAsync();
      setStreakDays(streak);

      await scheduleDiagnosisReminder();

      haptic.result();
    })();
  }, [resultId]);

  const onAnimationComplete = () => {
    setShowDetails(true);
    Animated.timing(contentFadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const handleShare = async () => {
    if (!record) return;
    await haptic.share();
    try {
      await Share.share({
        message: `私の職場キャラは「${record.characterName}」でした！\n${record.catchphrase}\n\n#オシゴトキャラ診断`,
        title: 'オシゴトキャラ診断',
      });
    } catch (e) {
      console.warn('[Share] failed:', e);
    }
  };

  const handleShareX = async () => {
    if (!record || !jobType) return;
    await haptic.share();
    const text = encodeURIComponent(
      `私の職場キャラは「${record.characterName}（${jobType.name}）」でした！\n${record.catchphrase}\n強み: ${jobType.strengths.join(' / ')}\n\n#オシゴトキャラ診断 #職場診断`
    );
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    try {
      await Linking.openURL(url);
    } catch (e) {
      console.warn('[ShareX] failed:', e);
    }
  };

  const handleShareCard = () => {
    if (!record) return;
    haptic.share();
    router.push(`/share/${record.id}`);
  };

  const handleDetailReport = () => {
    if (!record) return;
    router.push(`/report/${record.id}`);
  };

  const handleRetry = () => {
    router.push('/quiz');
  };

  if (!record) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>読み込み中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const characterType = CHARACTER_TYPES.find(c => c.id === record.characterId) ?? CHARACTER_TYPES[0];
  const resolvedJobType = jobType ?? getJobTypeByCharacterId(record.characterId);
  const { hint: todayHint, dayLabel } = getTodayHint(resolvedJobType);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: COLORS.bgDark }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.replace('/(tabs)')}
            accessibilityRole="button"
            accessibilityLabel="ホームに戻る"
          >
            <View style={styles.homeIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>診断結果</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleRetry}
            accessibilityRole="button"
            accessibilityLabel="もう一度診断する"
          >
            <Text style={styles.retryText}>再診断</Text>
          </TouchableOpacity>
        </View>

        {/* Streak badge */}
        {streakDays >= 2 && (
          <View style={styles.streakBadge}>
            <View style={styles.streakFlame} />
            <Text style={styles.streakText}>{streakDays}日連続診断中！</Text>
          </View>
        )}

        {/* Character Reveal */}
        <View style={styles.revealContainer}>
          <CharacterReveal
            characterName={record.characterName}
            svgAsset={characterType.svgAsset}
            primaryColor={characterType.primaryColor}
            catchphrase={record.catchphrase}
            onAnimationComplete={onAnimationComplete}
          />
        </View>

        {/* Details (fade in after animation) */}
        <Animated.View style={{ opacity: contentFadeAnim }}>
          {/* Description */}
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>{record.description}</Text>
            <Text style={styles.entertainmentNotice}>
              ※本診断はエンターテインメント目的であり、医学的・心理学的根拠に基づくものではありません。
            </Text>
          </View>

          {/* Score bars */}
          <View style={styles.scoresCard}>
            <Text style={styles.sectionTitle}>診断スコア</Text>
            {(Object.entries(record.scores) as [string, number][]).map(([axis, value]) => (
              <ScoreBar key={axis} label={axis} value={value} maxValue={20} primaryColor={characterType.primaryColor} />
            ))}
          </View>

          {/* Job Type Card: 日本職場特化タイプ */}
          <View style={styles.jobTypeCard}>
            <View style={styles.jobTypeHeader}>
              <View style={[styles.jobTypeBadge, { backgroundColor: resolvedJobType.color + '22', borderColor: resolvedJobType.color }]}>
                <Text style={[styles.jobTypeBadgeText, { color: resolvedJobType.color }]}>職場タイプ</Text>
              </View>
              <Text style={[styles.jobTypeName, { color: resolvedJobType.color }]}>{resolvedJobType.name}</Text>
            </View>
            <Text style={styles.jobTypeWorkStyle}>{resolvedJobType.workStyle}</Text>

            {/* 強み */}
            <View style={styles.jobTypeSection}>
              <Text style={styles.jobTypeSectionLabel}>強み</Text>
              <View style={styles.jobTypeTagRow}>
                {resolvedJobType.strengths.map((s, i) => (
                  <View key={i} style={[styles.strengthTag, { backgroundColor: resolvedJobType.color + '22', borderColor: resolvedJobType.color + '66' }]}>
                    <Text style={[styles.strengthTagText, { color: resolvedJobType.color }]}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* 弱点 */}
            <View style={styles.jobTypeSection}>
              <Text style={styles.jobTypeSectionLabel}>弱点</Text>
              <View style={styles.jobTypeTagRow}>
                {resolvedJobType.weaknesses.map((w, i) => (
                  <View key={i} style={styles.weaknessTag}>
                    <Text style={styles.weaknessTagText}>{w}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Daily Hint Card: 今日のヒント */}
          <View style={styles.dailyHintCard}>
            <View style={styles.dailyHintHeader}>
              <View style={styles.dailyHintIconBg}>
                <View style={styles.dailyHintIconInner} />
              </View>
              <View style={styles.dailyHintTitleBlock}>
                <Text style={styles.dailyHintLabel}>{dayLabel}のヒント</Text>
                <Text style={styles.dailyHintSubLabel}>{resolvedJobType.name}向け</Text>
              </View>
            </View>
            <Text style={styles.dailyHintText}>{todayHint}</Text>
            <Text style={styles.dailyHintFooter}>毎週月・木に通知でお届けします</Text>
          </View>

          {/* Detail Report Gate */}
          <View style={styles.reportGateCard}>
            <Text style={styles.reportGateTitle}>詳細レポートを見る</Text>
            <Text style={styles.reportGateSubTitle}>
              強み・弱み・相性タイプ・職場での攻略法を深掘り
            </Text>
            <View style={styles.reportPreview}>
              <Text style={styles.reportPreviewLabel}>第1章: 強みと才能</Text>
              {record.aiData?.strengths.slice(0, 1).map((s, i) => (
                <Text key={i} style={styles.reportPreviewContent}>{s}</Text>
              )) ?? (
                <Text style={styles.reportPreviewContent}>分析データを生成します...</Text>
              )}
            </View>
            <View style={styles.reportLockedPreview}>
              <Text style={styles.reportLockedText}>第2章〜第5章は以下から解放</Text>
            </View>
            <TouchableOpacity
              style={[styles.reportButton, { backgroundColor: characterType.primaryColor }]}
              onPress={handleDetailReport}
              accessibilityRole="button"
              accessibilityLabel="詳細レポートを見る（有料/広告解放）"
              activeOpacity={0.85}
            >
              <Text style={styles.reportButtonText}>詳細レポートを確認する</Text>
            </TouchableOpacity>
          </View>

          {/* Share buttons */}
          <View style={styles.shareSection}>
            <Text style={styles.sectionTitle}>シェアして職場を盛り上げよう</Text>

            {/* X（旧Twitter）投稿ボタン */}
            <TouchableOpacity
              style={styles.shareXButton}
              onPress={handleShareX}
              accessibilityRole="button"
              accessibilityLabel="Xに診断結果を投稿する"
              accessibilityHint="Xアプリまたはブラウザが開き、投稿テキストが自動入力されます"
              activeOpacity={0.85}
            >
              <View style={styles.shareXIconWrapper}>
                {/* X ロゴ（SVGパス相当をViewで近似） */}
                <View style={styles.shareXIconLine1} />
                <View style={styles.shareXIconLine2} />
              </View>
              <Text style={styles.shareXButtonText}>Xに結果を投稿する</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareCardButton}
              onPress={handleShareCard}
              accessibilityRole="button"
              accessibilityLabel="シェア用カード画像を生成して保存・投稿する"
              activeOpacity={0.85}
            >
              <View style={styles.shareCardIcon} />
              <Text style={styles.shareCardButtonText}>シェアカードを生成する</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareTextButton}
              onPress={handleShare}
              accessibilityRole="button"
              accessibilityLabel="テキストで診断結果をシェアする"
              activeOpacity={0.85}
            >
              <Text style={styles.shareTextButtonText}>その他のアプリでシェアする</Text>
            </TouchableOpacity>
          </View>

          {/* Boss quiz CTA */}
          <TouchableOpacity
            style={styles.bossQuizCard}
            onPress={() => router.push('/quiz/boss')}
            accessibilityRole="button"
            accessibilityLabel="上司タイプ診断を開始する"
            activeOpacity={0.85}
          >
            <View style={styles.bossQuizIcon} />
            <View style={styles.bossQuizText}>
              <Text style={styles.bossQuizTitle}>次は上司のタイプを診断しよう</Text>
              <Text style={styles.bossQuizSubTitle}>上司の攻略アドバイスが分かる</Text>
            </View>
            <View style={styles.bossQuizArrow} />
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Banner Ad */}
      <AdBanner />
    </SafeAreaView>
  );
}

function ScoreBar({ label, value, maxValue, primaryColor }: { label: string; value: number; maxValue: number; primaryColor: string }) {
  const percent = Math.min((value / maxValue) * 100, 100);
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: percent,
      duration: 800,
      useNativeDriver: false,
      delay: 200,
    }).start();
  }, [percent]);

  return (
    <View style={scoreStyles.row}>
      <Text style={scoreStyles.label}>{label}</Text>
      <View style={scoreStyles.track}>
        <Animated.View
          style={[
            scoreStyles.fill,
            {
              backgroundColor: primaryColor,
              width: widthAnim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
            },
          ]}
        />
      </View>
      <Text style={scoreStyles.value}>{value}</Text>
    </View>
  );
}

const scoreStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 13,
    width: 52,
    fontWeight: '500',
  },
  track: {
    flex: 1,
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
  value: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    width: 20,
    textAlign: 'right',
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  homeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeIcon: {
    width: 14,
    height: 14,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 2,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
  },
  retryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
  },
  retryText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginBottom: 8,
    backgroundColor: 'rgba(245,158,11,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.4)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  streakFlame: {
    width: 16,
    height: 20,
    backgroundColor: '#F59E0B',
    borderRadius: 8,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  streakText: {
    color: '#F59E0B',
    fontSize: 14,
    fontWeight: '700',
  },
  revealContainer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  descriptionCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  descriptionText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 24,
  },
  entertainmentNotice: {
    color: COLORS.textMuted,
    fontSize: 11,
    lineHeight: 17,
  },
  scoresCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 20,
    gap: 14,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  reportGateCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 20,
    gap: 14,
  },
  reportGateTitle: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
  },
  reportGateSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  reportPreview: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  reportPreviewLabel: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
  },
  reportPreviewContent: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  reportLockedPreview: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  reportLockedText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  reportButton: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  reportButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
  shareSection: {
    marginHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  shareCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#F59E0B',
    borderRadius: 16,
    height: 56,
    minHeight: 56,
  },
  shareCardIcon: {
    width: 20,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 4,
  },
  shareCardButtonText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
  },
  shareTextButton: {
    height: 50,
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareTextButtonText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  bossQuizCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 64,
  },
  bossQuizIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(245,158,11,0.2)',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
  },
  bossQuizText: {
    flex: 1,
    gap: 3,
  },
  bossQuizTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  bossQuizSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  bossQuizArrow: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: COLORS.textSecondary,
    transform: [{ rotate: '45deg' }],
  },

  // --- Job Type Card ---
  jobTypeCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 20,
    gap: 14,
  },
  jobTypeHeader: {
    gap: 6,
  },
  jobTypeBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minHeight: 28,
    justifyContent: 'center',
  },
  jobTypeBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  jobTypeName: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  jobTypeWorkStyle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  jobTypeSection: {
    gap: 8,
  },
  jobTypeSectionLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  jobTypeTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  strengthTag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    minHeight: 32,
    justifyContent: 'center',
  },
  strengthTagText: {
    fontSize: 13,
    fontWeight: '600',
  },
  weaknessTag: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    minHeight: 32,
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  weaknessTagText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },

  // --- Daily Hint Card ---
  dailyHintCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: 'rgba(45,212,191,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(45,212,191,0.3)',
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  dailyHintHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dailyHintIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(45,212,191,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dailyHintIconInner: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2.5,
    borderColor: '#2DD4BF',
  },
  dailyHintTitleBlock: {
    gap: 2,
  },
  dailyHintLabel: {
    color: '#2DD4BF',
    fontSize: 15,
    fontWeight: '700',
  },
  dailyHintSubLabel: {
    color: 'rgba(45,212,191,0.7)',
    fontSize: 12,
  },
  dailyHintText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 23,
  },
  dailyHintFooter: {
    color: 'rgba(45,212,191,0.5)',
    fontSize: 11,
  },

  // --- X Share Button ---
  shareXButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#000000',
    borderRadius: 16,
    height: 56,
    minHeight: 56,
  },
  shareXIconWrapper: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  shareXIconLine1: {
    position: 'absolute',
    width: 20,
    height: 2,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  shareXIconLine2: {
    position: 'absolute',
    width: 20,
    height: 2,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
  },
  shareXButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});
