import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getDiagnosisById, DiagnosisRecord } from '../../lib/storage';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { DetailSection } from '../../components/DetailSection';
import { AdBanner } from '../../components/AdBanner';
import { COLORS } from '../../constants/colors';
import { haptic } from '../../lib/haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UNLOCKED_KEY_PREFIX = '@oshigoto/unlocked_sections_';

function buildSections(record: DiagnosisRecord) {
  const { aiData, scores } = record;
  return [
    {
      title: '強みと才能',
      content: aiData?.strengths ?? [
        `主導性が高く(${scores.主導性}pt)、自らが率先して動く推進力を持っています`,
        `状況を俯瞰して最適な判断を下す思考力に優れています`,
        `チームの方向性を定めるビジョン力があります`,
      ],
    },
    {
      title: '弱みと盲点',
      content: aiData?.weaknesses ?? [
        `時に協調性を後回しにして周囲から孤立することがあります`,
        `完璧主義が仇となり進捗が遅くなることがあります`,
      ],
    },
    {
      title: '相性の良いタイプ',
      content: aiData?.compatibleTypes
        ? [aiData.compatibleTypes]
        : [
            `協調性の高い「縁の下のカンパニータイプ」と最高の相性`,
            `安定性の高い「泰然自若のアンカータイプ」がチームを支えてくれます`,
          ],
    },
    {
      title: '最も輝くポジション',
      content: aiData?.bestRole
        ? [aiData.bestRole, `スコア総合: ${Object.values(record.scores).reduce((a, b) => a + b, 0)}pt`]
        : [
            `プロジェクトマネージャー・チームリード・新規事業担当`,
            `意思決定権を持つポジションで最大限の力を発揮します`,
          ],
    },
    {
      title: '職場での攻略アドバイス',
      content: [
        `まず自分の強みを客観的に把握し、それを活かせる業務を積極的に担う`,
        `定期的に同僚にフィードバックを求め、自己認識と他者認識のギャップを縮める`,
        `30分の振り返り習慣を持つことで、より効果的なキャリア戦略が立てられます`,
      ],
    },
  ];
}

export default function DetailReportScreen() {
  const { resultId } = useLocalSearchParams<{ resultId: string }>();
  const router = useRouter();
  const [record, setRecord] = useState<DiagnosisRecord | null>(null);
  const [unlockedSections, setUnlockedSections] = useState<Set<number>>(new Set([0]));
  const [isPremium] = useState(false); // RevenueCat連携後に動的取得

  useEffect(() => {
    if (!resultId) return;
    (async () => {
      const r = await getDiagnosisById(resultId as string);
      setRecord(r);

      const saved = await AsyncStorage.getItem(`${UNLOCKED_KEY_PREFIX}${resultId}`);
      if (saved) {
        setUnlockedSections(new Set(JSON.parse(saved)));
      }
    })();
  }, [resultId]);

  const handleUnlockSection = async (sectionIndex: number) => {
    haptic.tab();
    // AdMob Rewarded実装後に実際の広告を表示
    Alert.alert(
      '広告を見て解放',
      `セクション${sectionIndex + 1}を無料で見るには広告を視聴してください。\n\n（AdMob本番ID設定後に有効化）`,
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '広告を見る（デモ）',
          onPress: async () => {
            const newUnlocked = new Set([...unlockedSections, sectionIndex]);
            setUnlockedSections(newUnlocked);
            await AsyncStorage.setItem(
              `${UNLOCKED_KEY_PREFIX}${resultId}`,
              JSON.stringify([...newUnlocked])
            );
            haptic.result();
            if (newUnlocked.size >= 5) {
              Alert.alert('全セクション解放！', '全ての詳細レポートが解放されました。');
            }
          },
        },
      ]
    );
  };

  const handlePremium = () => {
    router.push('/subscribe');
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
  const sections = buildSections(record);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="結果画面に戻る"
        >
          <View style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>詳細レポート</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Character header */}
        <View style={[styles.characterBanner, { borderColor: characterType.primaryColor }]}>
          <Text style={[styles.characterNameText, { color: characterType.primaryColor }]}>
            {record.characterName}
          </Text>
          <Text style={styles.reportSubTitle}>5つの視点から詳細分析</Text>
        </View>

        {/* Unlock progress */}
        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>解放済み: {Math.min(unlockedSections.size, 5)}/5 セクション</Text>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(Math.min(unlockedSections.size, 5) / 5) * 100}%`, backgroundColor: characterType.primaryColor },
              ]}
            />
          </View>
        </View>

        {/* Premium CTA */}
        {!isPremium && (
          <TouchableOpacity
            style={[styles.premiumBanner, { borderColor: characterType.primaryColor }]}
            onPress={handlePremium}
            accessibilityRole="button"
            accessibilityLabel="月額480円のプレミアムプランで全レポートを解放する"
            activeOpacity={0.85}
          >
            <View style={styles.premiumContent}>
              <Text style={styles.premiumTitle}>全て一気に解放する</Text>
              <Text style={styles.premiumDesc}>
                月額480円で全5セクション解放 + 上司診断 + 広告非表示
              </Text>
              <Text style={styles.premiumValueCopy}>
                本格的な自己分析ツールがランチ代以下
              </Text>
            </View>
            <View style={[styles.premiumButton, { backgroundColor: characterType.primaryColor }]}>
              <Text style={styles.premiumButtonText}>解放</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Detail sections */}
        {sections.map((section, index) => (
          <DetailSection
            key={index}
            title={section.title}
            content={section.content}
            isLocked={!unlockedSections.has(index)}
            sectionIndex={index}
            unlockedCount={unlockedSections.size}
            onUnlock={() => handleUnlockSection(index)}
            isPremium={isPremium}
          />
        ))}

        {/* B2B CTA */}
        <TouchableOpacity
          style={styles.b2bCard}
          onPress={() => {
            Alert.alert('法人プランのお問い合わせ', 'contact@oshigoto-chara.jp にご連絡ください。\n\nチーム20名分の診断・チーム全体レポート・Slack連携が含まれます。（月額9,800円）');
          }}
          accessibilityRole="button"
          accessibilityLabel="チームで診断できる法人プランの問い合わせをする"
          activeOpacity={0.85}
        >
          <Text style={styles.b2bTitle}>チーム全員で診断しよう</Text>
          <Text style={styles.b2bDesc}>法人プラン（月額9,800円）の詳細を確認する</Text>
        </TouchableOpacity>
      </ScrollView>

      <AdBanner />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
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
  headerTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    padding: 20,
    gap: 14,
    paddingBottom: 32,
  },
  characterBanner: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    gap: 6,
  },
  characterNameText: {
    fontSize: 22,
    fontWeight: '800',
  },
  reportSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  progressCard: {
    gap: 8,
  },
  progressLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  progressTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  premiumBanner: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  premiumContent: {
    flex: 1,
    gap: 4,
  },
  premiumTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  premiumDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  premiumValueCopy: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  premiumButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
  },
  b2bCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    padding: 18,
    gap: 6,
    minHeight: 64,
    alignItems: 'center',
  },
  b2bTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  b2bDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
