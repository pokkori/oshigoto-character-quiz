import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { getDiagnosisHistory, DiagnosisRecord } from '../../lib/storage';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { COLORS } from '../../constants/colors';

export default function HistoryScreen() {
  const router = useRouter();
  const [history, setHistory] = useState<DiagnosisRecord[]>([]);

  useFocusEffect(
    useCallback(() => {
      getDiagnosisHistory().then(setHistory);
    }, [])
  );

  const renderItem = ({ item }: { item: DiagnosisRecord }) => {
    const characterType = CHARACTER_TYPES.find(c => c.id === item.characterId) ?? CHARACTER_TYPES[0];
    const date = new Date(item.createdAt).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    });

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/result/${item.id}`)}
        accessibilityRole="button"
        accessibilityLabel={`${item.characterName}の診断結果を見る（${date}）`}
        activeOpacity={0.8}
      >
        <View style={[styles.typeIndicator, { backgroundColor: characterType.primaryColor }]} />
        <View style={styles.cardContent}>
          <Text style={styles.characterName}>{item.characterName}</Text>
          <Text style={styles.catchphrase} numberOfLines={1}>{item.catchphrase}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <View style={styles.scores}>
          {(Object.entries(item.scores) as [string, number][]).slice(0, 2).map(([axis, score]) => (
            <View key={axis} style={styles.scoreChip}>
              <Text style={styles.scoreAxis}>{axis}</Text>
              <Text style={styles.scoreValue}>{score}</Text>
            </View>
          ))}
        </View>
        <View style={styles.arrow} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>診断履歴</Text>
        <Text style={styles.headerCount}>{history.length}件</Text>
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>診断履歴がありません</Text>
          <Text style={styles.emptySubTitle}>診断を完了すると履歴が保存されます</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => router.push('/quiz')}
            accessibilityRole="button"
            accessibilityLabel="診断を開始する"
          >
            <Text style={styles.startButtonText}>今すぐ診断する</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  headerCount: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    overflow: 'hidden',
    minHeight: 72,
  },
  typeIndicator: {
    width: 4,
    alignSelf: 'stretch',
  },
  cardContent: {
    flex: 1,
    padding: 14,
    gap: 3,
  },
  characterName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  catchphrase: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  date: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  scores: {
    flexDirection: 'row',
    gap: 6,
    paddingRight: 8,
  },
  scoreChip: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 1,
  },
  scoreAxis: {
    color: COLORS.textMuted,
    fontSize: 9,
  },
  scoreValue: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  arrow: {
    width: 7,
    height: 7,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: COLORS.textMuted,
    transform: [{ rotate: '45deg' }],
    marginRight: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
    marginBottom: 4,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
  startButton: {
    marginTop: 8,
    backgroundColor: '#F59E0B',
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 14,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
  },
});
