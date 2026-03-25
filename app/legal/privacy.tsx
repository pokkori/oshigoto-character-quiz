import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';

export default function PrivacyScreen() {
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
        <Text style={styles.headerTitle}>プライバシーポリシー</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Section title="1. 収集する情報">
          本アプリは以下の情報を収集します。{'\n'}
          - 診断回答データ（ローカルStorageに保存）{'\n'}
          - 診断結果（キャラクタータイプ・スコア）{'\n'}
          - アプリの利用状況（クラッシュレポート）{'\n'}
          - 広告配信のための識別子（AdMob）
        </Section>

        <Section title="2. 情報の利用目的">
          - 職場キャラクター診断結果の生成{'\n'}
          - サービスの改善・機能追加{'\n'}
          - 適切な広告の配信{'\n'}
          - カスタマーサポートの提供
        </Section>

        <Section title="3. 第三者への提供">
          以下の場合を除き、個人情報を第三者に提供しません。{'\n'}
          - ユーザーの同意がある場合{'\n'}
          - 法令に基づく開示が必要な場合{'\n'}
          - サービス提供に必要な業務委託先（Supabase・AdMob・RevenueCat）への提供
        </Section>

        <Section title="4. 外部サービス">
          本アプリは以下の外部サービスを利用しています。{'\n'}
          - Google AdMob（広告配信）{'\n'}
          - Supabase（データベース・AI機能）{'\n'}
          - RevenueCat（課金管理）{'\n'}
          各サービスのプライバシーポリシーについては各社のウェブサイトをご確認ください。
        </Section>

        <Section title="5. データの保持期間">
          診断履歴はアプリのアンインストールまで端末内に保持されます。Supabaseに保存されたデータは、アカウント削除申請から30日以内に削除します。
        </Section>

        <Section title="6. お問い合わせ">
          プライバシーに関するお問い合わせ:{'\n'}
          contact@oshigoto-chara.jp
        </Section>

        <Text style={styles.lastUpdated}>最終更新: 2026年3月</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={sectionStyles.container}>
      <Text style={sectionStyles.title}>{title}</Text>
      <Text style={sectionStyles.body}>{children}</Text>
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  body: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 22,
  },
});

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
  lastUpdated: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
