import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { COLORS } from '../../constants/colors';

// モックランキングデータ（Supabase連携後に実データに置き換え）
const MOCK_RANKING = [
  { characterId: 'backbone', count: 8420, percent: 18.2 },
  { characterId: 'harmony', count: 7130, percent: 15.4 },
  { characterId: 'balance', count: 5890, percent: 12.7 },
  { characterId: 'supporter', count: 4760, percent: 10.3 },
  { characterId: 'strategist', count: 3980, percent: 8.6 },
  { characterId: 'shadow', count: 3210, percent: 6.9 },
  { characterId: 'innovator', count: 2890, percent: 6.2 },
  { characterId: 'craftsman', count: 2340, percent: 5.1 },
  { characterId: 'catalyst', count: 1980, percent: 4.3 },
  { characterId: 'pioneer', count: 1640, percent: 3.5 },
];

const RANK_MEDALS = ['1', '2', '3'];

export default function RankingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>職場キャラランキング</Text>
        <Text style={styles.headerSubTitle}>全ユーザーの人気キャラTop10</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            ランキングはデモデータです。Supabase連携後に実データに更新されます。
          </Text>
        </View>

        {MOCK_RANKING.map((item, index) => {
          const characterType = CHARACTER_TYPES.find(c => c.id === item.characterId);
          if (!characterType) return null;
          const rank = index + 1;

          return (
            <TouchableOpacity
              key={item.characterId}
              style={[styles.rankCard, rank <= 3 && styles.rankCardTop]}
              accessibilityRole="button"
              accessibilityLabel={`${rank}位: ${characterType.name}、${item.percent}%のユーザーが該当`}
              activeOpacity={0.8}
            >
              <View style={[styles.rankBadge, rank <= 3 && { backgroundColor: RANK_COLORS[rank - 1] }]}>
                <Text style={[styles.rankNumber, rank <= 3 && styles.rankNumberTop]}>{rank}</Text>
              </View>

              <View style={[styles.colorDot, { backgroundColor: characterType.primaryColor }]} />

              <View style={styles.rankContent}>
                <Text style={styles.rankCharacterName}>{characterType.name}</Text>
                <Text style={styles.rankCatchphrase} numberOfLines={1}>{characterType.catchphrase}</Text>
              </View>

              <View style={styles.rankStats}>
                <Text style={styles.rankPercent}>{item.percent}%</Text>
                <Text style={styles.rankCount}>{item.count.toLocaleString()}人</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={styles.tryButton}
          onPress={() => router.push('/quiz')}
          accessibilityRole="button"
          accessibilityLabel="自分のキャラを診断する"
        >
          <Text style={styles.tryButtonText}>自分のキャラを診断してみる</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const RANK_COLORS = ['#F59E0B', '#94A3B8', '#CD7F32'];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 4,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  headerSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 10,
  },
  notice: {
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.2)',
  },
  noticeText: {
    color: 'rgba(245,158,11,0.7)',
    fontSize: 11,
    lineHeight: 17,
  },
  rankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    minHeight: 60,
  },
  rankCardTop: {
    borderColor: 'rgba(245,158,11,0.3)',
    backgroundColor: 'rgba(245,158,11,0.05)',
  },
  rankBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankNumber: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  rankNumberTop: {
    color: 'white',
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  rankContent: {
    flex: 1,
    gap: 2,
  },
  rankCharacterName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  rankCatchphrase: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  rankStats: {
    alignItems: 'flex-end',
    gap: 2,
  },
  rankPercent: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  rankCount: {
    color: COLORS.textMuted,
    fontSize: 10,
  },
  tryButton: {
    marginTop: 8,
    backgroundColor: '#F59E0B',
    borderRadius: 14,
    height: 52,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tryButtonText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
  },
});
