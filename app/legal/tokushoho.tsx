import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';

const ITEMS = [
  { label: '販売業者', value: '[会社名を設定してください]' },
  { label: '運営責任者', value: '[代表者名を設定してください]' },
  { label: '所在地', value: '[住所を設定してください]' },
  { label: '連絡先', value: 'contact@oshigoto-chara.jp' },
  { label: 'サービス名', value: 'オシゴトキャラ診断' },
  { label: 'サービス内容', value: 'AI職場キャラクター診断サービス（詳細レポート閲覧機能含む）' },
  { label: '販売価格', value: '個人プラン: 月額480円（税込）\nB2B法人プラン: 月額9,800円（税込）\nリワード広告視聴: 無料' },
  { label: '代金の支払い時期', value: 'App Store・Google Playのサブスクリプション規約に準拠。購入確認後、即時課金。' },
  { label: '支払い方法', value: 'App Store（Apple Pay・クレジットカード）またはGoogle Play（Google Pay・クレジットカード）を通じた決済' },
  { label: '商品の引き渡し時期', value: '決済完了後、即時にサービス機能が解放されます。' },
  { label: '返品・キャンセル', value: 'デジタルコンテンツの性質上、購入後の返金は原則として承っておりません。ただし、App Store・Google Playの規約に基づく返金申請は各ストアの手続きに従います。' },
  { label: 'サブスクリプションの解約', value: 'App Storeの場合: iPhoneの「設定」→「Apple ID」→「サブスクリプション」から解約\nGoogle Playの場合: Google Playアプリ→「サブスクリプション」から解約\n解約は次回更新日の24時間前までに行ってください。' },
  { label: '動作環境', value: 'iOS 16.0以上 / Android 10以上' },
];

export default function TokushohoScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="前の画面に戻る"
        >
          <View style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>特定商取引法に基づく表記</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>
          特定商取引法に基づき、以下の情報を開示します。
        </Text>
        {ITEMS.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.value}</Text>
          </View>
        ))}
        <Text style={styles.lastUpdated}>最終更新: 2026年3月</Text>
      </ScrollView>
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
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 12,
  },
  intro: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 4,
  },
  item: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  value: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  lastUpdated: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
