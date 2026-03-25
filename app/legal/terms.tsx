import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';

export default function TermsScreen() {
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
        <Text style={styles.headerTitle}>利用規約</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>
          本利用規約（以下「本規約」）は、オシゴトキャラ診断（以下「本サービス」）の利用条件を定めるものです。
          ユーザーは本規約に同意した上で本サービスをご利用ください。
        </Text>

        <Section title="第1条（適用）">
          本規約は、本サービスの利用に関して、運営者とユーザーとの間のすべての関係に適用されます。
        </Section>

        <Section title="第2条（利用登録）">
          本サービスはアカウント登録なしで基本機能を利用できます。
          有料機能の利用にはApp Store・Google Playを通じた課金が必要です。
        </Section>

        <Section title="第3条（禁止事項）">
          以下の行為を禁止します。{'\n'}
          - 法令または本規約に違反する行為{'\n'}
          - 他者の権利を侵害する行為{'\n'}
          - 診断結果を悪意ある目的で利用する行為{'\n'}
          - 本サービスのシステムへの不正アクセス{'\n'}
          - 商業目的での無断利用
        </Section>

        <Section title="第4条（診断結果の免責）">
          本サービスの診断結果はエンターテインメント目的であり、医学的・心理学的診断ではありません。
          診断結果を採用・評価・人事判断等の目的で使用することはお控えください。
          診断結果に関連して生じたいかなる損害についても、運営者は責任を負いません。
        </Section>

        <Section title="第5条（有料サービス）">
          有料機能はApp StoreまたはGoogle Playのサブスクリプション機能を通じて提供されます。
          解約方法・返金ポリシーについては各ストアの規約に準拠します。
          詳細は特定商取引法に基づく表記をご確認ください。
        </Section>

        <Section title="第6条（サービスの変更・停止）">
          運営者は、ユーザーへの事前通知なくサービスの内容を変更または停止することがあります。
          これによりユーザーに生じた損害について、運営者は責任を負いません。
        </Section>

        <Section title="第7条（準拠法・管轄裁判所）">
          本規約の解釈には日本法が準拠します。
          本サービスに関して紛争が生じた場合、東京地方裁判所を第一審の専属的合意管轄とします。
        </Section>

        <Text style={styles.lastUpdated}>制定: 2026年3月 / 最終更新: 2026年3月</Text>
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
  intro: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 22,
  },
  lastUpdated: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
