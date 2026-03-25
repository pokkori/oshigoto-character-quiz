import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Linking,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';
import { getStreakDays, getDiagnosisHistory, isBGMMuted, setBGMMuted } from '../../lib/storage';
import { haptic } from '../../lib/haptics';

export default function ProfileScreen() {
  const router = useRouter();
  const [streakDays, setStreakDays] = useState(0);
  const [totalDiagnoses, setTotalDiagnoses] = useState(0);
  const [bgmMuted, setBgmMuted] = useState(false);

  useEffect(() => {
    (async () => {
      const streak = await getStreakDays();
      const history = await getDiagnosisHistory();
      const muted = await isBGMMuted();
      setStreakDays(streak);
      setTotalDiagnoses(history.length);
      setBgmMuted(muted);
    })();
  }, []);

  const handleToggleBGM = async (value: boolean) => {
    setBgmMuted(!value);
    await setBGMMuted(!value);
    haptic.tab();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>設定</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>あなたの診断記録</Text>
          <View style={styles.statsRow}>
            <StatItem value={totalDiagnoses} label="総診断数" />
            <View style={styles.statsDivider} />
            <StatItem value={streakDays} label="連続日数" />
          </View>
        </View>

        {/* BGM settings */}
        <View style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>サウンド設定</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>BGM・効果音</Text>
            <Switch
              value={!bgmMuted}
              onValueChange={handleToggleBGM}
              trackColor={{ false: 'rgba(255,255,255,0.2)', true: '#F59E0B' }}
              thumbColor="white"
              accessibilityLabel="BGMと効果音のオン・オフを切り替える"
            />
          </View>
        </View>

        {/* Subscription */}
        <View style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>プラン・課金</Text>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => router.push('/subscribe')}
            accessibilityRole="button"
            accessibilityLabel="プレミアムプランの詳細を見る"
          >
            <Text style={styles.menuLabel}>プレミアムプランに加入する</Text>
            <View style={styles.menuArrow} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => Alert.alert('購入を復元', 'RevenueCat設定後に利用可能になります。')}
            accessibilityRole="button"
            accessibilityLabel="以前の購入を復元する"
          >
            <Text style={styles.menuLabel}>購入を復元する</Text>
            <View style={styles.menuArrow} />
          </TouchableOpacity>
        </View>

        {/* Legal */}
        <View style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>法的情報</Text>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => router.push('/legal/tokushoho')}
            accessibilityRole="link"
            accessibilityLabel="特定商取引法に基づく表記を確認する"
          >
            <Text style={styles.menuLabel}>特定商取引法に基づく表記</Text>
            <View style={styles.menuArrow} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => router.push('/legal/privacy')}
            accessibilityRole="link"
            accessibilityLabel="プライバシーポリシーを確認する"
          >
            <Text style={styles.menuLabel}>プライバシーポリシー</Text>
            <View style={styles.menuArrow} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuRow, { borderBottomWidth: 0 }]}
            onPress={() => router.push('/legal/terms')}
            accessibilityRole="link"
            accessibilityLabel="利用規約を確認する"
          >
            <Text style={styles.menuLabel}>利用規約</Text>
            <View style={styles.menuArrow} />
          </TouchableOpacity>
        </View>

        {/* B2B */}
        <TouchableOpacity
          style={styles.b2bCard}
          onPress={() => Linking.openURL('mailto:contact@oshigoto-chara.jp?subject=法人プランのお問い合わせ')}
          accessibilityRole="button"
          accessibilityLabel="法人プランについてメールで問い合わせる"
          activeOpacity={0.85}
        >
          <Text style={styles.b2bTitle}>チーム全員で診断する法人プランはこちら</Text>
          <Text style={styles.b2bSubTitle}>月額9,800円・20名分・Slack連携 / contact@oshigoto-chara.jp</Text>
        </TouchableOpacity>

        <Text style={styles.version}>ver. 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 14,
  },
  statsCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 18,
    padding: 18,
    gap: 14,
  },
  sectionTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  statsDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  settingsCard: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 18,
    padding: 18,
    gap: 14,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 44,
  },
  settingLabel: {
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 14,
    minHeight: 50,
  },
  menuLabel: {
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  menuArrow: {
    width: 7,
    height: 7,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: COLORS.textMuted,
    transform: [{ rotate: '45deg' }],
  },
  b2bCard: {
    backgroundColor: 'rgba(22,163,74,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(22,163,74,0.3)',
    borderRadius: 16,
    padding: 18,
    gap: 6,
    minHeight: 64,
    alignItems: 'center',
  },
  b2bTitle: {
    color: '#16A34A',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  b2bSubTitle: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
  },
  version: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    paddingTop: 8,
  },
});
