import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';
import { haptic } from '../../lib/haptics';

const FEATURES_PREMIUM = [
  '詳細レポート全5セクション解放',
  '広告完全非表示',
  '上司タイプ診断（無制限）',
  '再診断無制限',
  '診断履歴保存（無制限）',
];

const FEATURES_B2B = [
  'チームメンバー20名分の診断',
  'チーム全体レポート生成',
  'メンバーへの診断招待機能',
  '上司・部下の相性分析',
  '管理者ダッシュボード',
  'Slack/Teams連携シェア',
];

export default function SubscribeScreen() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<'premium' | 'b2b'>('premium');
  const [isPurchasing, setIsPurchasing] = useState(false);

  const handlePurchase = async () => {
    setIsPurchasing(true);
    haptic.tab();
    try {
      // RevenueCat実装後に有効化
      Alert.alert(
        '準備中',
        'RevenueCatの設定後に購入が可能になります。\nREVENUECAT_API_KEY を .env に設定してください。'
      );
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleRestore = async () => {
    haptic.tab();
    Alert.alert('購入を復元', 'RevenueCat設定後に利用可能になります。');
  };

  const handleB2BContact = () => {
    Linking.openURL('mailto:contact@oshigoto-chara.jp?subject=法人プランのお問い合わせ');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="課金画面を閉じる"
        >
          <Text style={styles.closeText}>閉じる</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>プランを選択</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>職場の人間関係が、もっと楽になる</Text>
          <Text style={styles.heroSubTitle}>
            本格的な自己分析ツールがランチ代以下で使えます
          </Text>
        </View>

        {/* Plan selector */}
        <View style={styles.planSelector}>
          <TouchableOpacity
            style={[styles.planTab, selectedPlan === 'premium' && styles.planTabActive]}
            onPress={() => setSelectedPlan('premium')}
            accessibilityRole="button"
            accessibilityLabel="プレミアム個人プランを選択する"
          >
            <Text style={[styles.planTabText, selectedPlan === 'premium' && styles.planTabTextActive]}>
              個人プラン
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.planTab, selectedPlan === 'b2b' && styles.planTabActive]}
            onPress={() => setSelectedPlan('b2b')}
            accessibilityRole="button"
            accessibilityLabel="法人B2Bプランを選択する"
          >
            <Text style={[styles.planTabText, selectedPlan === 'b2b' && styles.planTabTextActive]}>
              法人プラン
            </Text>
          </TouchableOpacity>
        </View>

        {selectedPlan === 'premium' ? (
          <PremiumPlanCard
            onPurchase={handlePurchase}
            isPurchasing={isPurchasing}
          />
        ) : (
          <B2BPlanCard onContact={handleB2BContact} />
        )}

        {/* Legal info for premium */}
        {selectedPlan === 'premium' && (
          <View style={styles.legalCard}>
            <Text style={styles.legalTitle}>サブスクリプションについて</Text>
            <LegalRow label="サービス内容" value="詳細分析レポート閲覧・広告非表示・上司診断" />
            <LegalRow label="料金" value="月額480円（税込）" />
            <LegalRow label="課金タイミング" value="購入確認後、即時に課金" />
            <LegalRow label="次回請求日" value="毎月同日（自動更新）" />
            <LegalRow label="解約方法" value="App Store/Google Playの「サブスクリプション管理」から解約可能" />
            <LegalRow label="返金ポリシー" value="Apple/Google の規約に準拠。未使用期間の返金対応なし" />

            <Text style={styles.legalNote}>
              解約しない限り毎月自動更新されます。更新の24時間前までに解約することで次の課金を回避できます。
            </Text>
          </View>
        )}

        {/* Restore */}
        {selectedPlan === 'premium' && (
          <TouchableOpacity
            style={styles.restoreButton}
            onPress={handleRestore}
            accessibilityRole="button"
            accessibilityLabel="以前の購入を復元する"
          >
            <Text style={styles.restoreText}>購入を復元する</Text>
          </TouchableOpacity>
        )}

        {/* Links */}
        <View style={styles.legalLinks}>
          <TouchableOpacity onPress={() => router.push('/legal/tokushoho')} accessibilityRole="link" accessibilityLabel="特定商取引法に基づく表記を確認する">
            <Text style={styles.legalLinkText}>特定商取引法に基づく表記</Text>
          </TouchableOpacity>
          <Text style={styles.legalLinkDivider}>|</Text>
          <TouchableOpacity onPress={() => router.push('/legal/privacy')} accessibilityRole="link" accessibilityLabel="プライバシーポリシーを確認する">
            <Text style={styles.legalLinkText}>プライバシーポリシー</Text>
          </TouchableOpacity>
          <Text style={styles.legalLinkDivider}>|</Text>
          <TouchableOpacity onPress={() => router.push('/legal/terms')} accessibilityRole="link" accessibilityLabel="利用規約を確認する">
            <Text style={styles.legalLinkText}>利用規約</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PremiumPlanCard({ onPurchase, isPurchasing }: { onPurchase: () => void; isPurchasing: boolean }) {
  return (
    <View style={styles.premiumCard}>
      <View style={styles.premiumPriceRow}>
        <Text style={styles.premiumPrice}>480</Text>
        <View style={styles.premiumPriceUnit}>
          <Text style={styles.premiumCurrency}>円</Text>
          <Text style={styles.premiumPeriod}>/月（税込）</Text>
        </View>
      </View>
      <Text style={styles.premiumValueCopy}>
        歓迎会で場を盛り上げることが確実になるなら、ランチ1回分以下
      </Text>
      {FEATURES_PREMIUM.map((f, i) => (
        <View key={i} style={styles.featureRow}>
          <View style={styles.featureCheckMark} />
          <Text style={styles.featureText}>{f}</Text>
        </View>
      ))}
      <TouchableOpacity
        style={styles.purchaseButton}
        onPress={onPurchase}
        disabled={isPurchasing}
        accessibilityRole="button"
        accessibilityLabel="プレミアム個人プランを月額480円で購入する"
        activeOpacity={0.85}
      >
        <Text style={styles.purchaseButtonText}>
          {isPurchasing ? '処理中...' : '月額480円で全機能解放'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function B2BPlanCard({ onContact }: { onContact: () => void }) {
  return (
    <View style={styles.b2bCard}>
      <View style={styles.premiumPriceRow}>
        <Text style={styles.premiumPrice}>9,800</Text>
        <View style={styles.premiumPriceUnit}>
          <Text style={styles.premiumCurrency}>円</Text>
          <Text style={styles.premiumPeriod}>/月（税込）</Text>
        </View>
      </View>
      <Text style={styles.premiumValueCopy}>
        チーム全員で診断して、職場の人間関係を面白くしよう
      </Text>
      {FEATURES_B2B.map((f, i) => (
        <View key={i} style={styles.featureRow}>
          <View style={[styles.featureCheckMark, { backgroundColor: '#16A34A' }]} />
          <Text style={styles.featureText}>{f}</Text>
        </View>
      ))}
      <TouchableOpacity
        style={[styles.purchaseButton, styles.contactButton]}
        onPress={onContact}
        accessibilityRole="button"
        accessibilityLabel="法人プランについてメールで問い合わせる"
        activeOpacity={0.85}
      >
        <Text style={styles.purchaseButtonText}>メールで問い合わせる</Text>
      </TouchableOpacity>
      <Text style={styles.b2bNote}>
        Apple課金を経由しない法人向け直接契約です。
      </Text>
    </View>
  );
}

function LegalRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.legalRow}>
      <Text style={styles.legalRowLabel}>{label}</Text>
      <Text style={styles.legalRowValue}>{value}</Text>
    </View>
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
  closeButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: COLORS.textSecondary,
    fontSize: 15,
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
    gap: 16,
    paddingBottom: 40,
  },
  hero: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 30,
  },
  heroSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
  planSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    padding: 4,
  },
  planTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 11,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center',
  },
  planTabActive: {
    backgroundColor: '#2563EB',
  },
  planTabText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  planTabTextActive: {
    color: 'white',
  },
  premiumCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1.5,
    borderColor: '#2563EB',
    borderRadius: 20,
    padding: 22,
    gap: 14,
  },
  b2bCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1.5,
    borderColor: '#16A34A',
    borderRadius: 20,
    padding: 22,
    gap: 14,
  },
  premiumPriceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  premiumPrice: {
    color: COLORS.textPrimary,
    fontSize: 44,
    fontWeight: '800',
    lineHeight: 50,
  },
  premiumPriceUnit: {
    paddingBottom: 4,
    gap: 2,
  },
  premiumCurrency: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  premiumPeriod: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  premiumValueCopy: {
    color: '#F59E0B',
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureCheckMark: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2563EB',
  },
  featureText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    flex: 1,
    lineHeight: 22,
  },
  purchaseButton: {
    height: 56,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    marginTop: 4,
  },
  contactButton: {
    backgroundColor: '#16A34A',
  },
  purchaseButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  b2bNote: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
  },
  legalCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  legalTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  legalRow: {
    gap: 2,
  },
  legalRowLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  legalRowValue: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  legalNote: {
    color: COLORS.textMuted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 14,
    minHeight: 44,
  },
  restoreText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  legalLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  legalLinkText: {
    color: COLORS.textMuted,
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  legalLinkDivider: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
});
