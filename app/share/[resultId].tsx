import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import { getDiagnosisById, DiagnosisRecord } from '../../lib/storage';
import { CHARACTER_TYPES } from '../../constants/characterTypes';
import { ShareCardCanvas } from '../../components/ShareCardCanvas';
import { COLORS } from '../../constants/colors';
import { haptic } from '../../lib/haptics';

export default function ShareCardScreen() {
  const { resultId } = useLocalSearchParams<{ resultId: string }>();
  const router = useRouter();
  const viewShotRef = useRef<ViewShot>(null);
  const [record, setRecord] = useState<DiagnosisRecord | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSharingCard, setIsSharingCard] = useState(false);

  useEffect(() => {
    if (!resultId) return;
    getDiagnosisById(resultId as string).then(setRecord);
  }, [resultId]);

  const captureCard = async (): Promise<string | null> => {
    try {
      if (!viewShotRef.current) return null;
      const uri = await viewShotRef.current.capture?.();
      return uri ?? null;
    } catch (e) {
      console.warn('[ViewShot] capture failed:', e);
      return null;
    }
  };

  const handleSaveToLibrary = async () => {
    setIsSaving(true);
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('権限が必要です', '写真ライブラリへのアクセスを許可してください。');
        return;
      }
      const uri = await captureCard();
      if (!uri) {
        Alert.alert('エラー', '画像の生成に失敗しました。');
        return;
      }
      await MediaLibrary.saveToLibraryAsync(uri);
      await haptic.result();
      Alert.alert('保存完了', '写真ライブラリに保存しました。');
    } catch (e) {
      Alert.alert('エラー', '保存に失敗しました。');
    } finally {
      setIsSaving(false);
    }
  };

  const handleShareToApp = async () => {
    setIsSharingCard(true);
    try {
      const uri = await captureCard();
      if (!uri) {
        Alert.alert('エラー', '画像の生成に失敗しました。');
        return;
      }
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        Alert.alert('シェア不可', 'このデバイスではシェアが利用できません。');
        return;
      }
      await haptic.share();
      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: '職場キャラ診断をシェア',
      });
    } catch (e) {
      Alert.alert('エラー', 'シェアに失敗しました。');
    } finally {
      setIsSharingCard(false);
    }
  };

  if (!record) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={COLORS.accent} size="large" />
        </View>
      </SafeAreaView>
    );
  }

  const characterType = CHARACTER_TYPES.find(c => c.id === record.characterId) ?? CHARACTER_TYPES[0];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="シェアカード画面を閉じる"
        >
          <View style={styles.closeIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>シェアカード</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card preview */}
        <View style={styles.cardPreviewWrapper}>
          <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 1.0 }}>
            <ShareCardCanvas record={record} primaryColor={characterType.primaryColor} />
          </ViewShot>
        </View>

        <Text style={styles.hint}>カードを保存してLINE・X・Instagramでシェアしよう</Text>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryButton]}
            onPress={handleShareToApp}
            disabled={isSharingCard}
            accessibilityRole="button"
            accessibilityLabel="シェアカードをアプリでシェアする"
            activeOpacity={0.85}
          >
            {isSharingCard ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text style={styles.primaryButtonText}>シェアする</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={handleSaveToLibrary}
            disabled={isSaving}
            accessibilityRole="button"
            accessibilityLabel="シェアカードを写真ライブラリに保存する"
            activeOpacity={0.85}
          >
            {isSaving ? (
              <ActivityIndicator color={COLORS.textSecondary} size="small" />
            ) : (
              <Text style={styles.secondaryButtonText}>ライブラリに保存</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Hashtag copy */}
        <View style={styles.hashtagCard}>
          <Text style={styles.hashtagLabel}>ハッシュタグをコピーして投稿に追加</Text>
          <Text style={styles.hashtagText}>#オシゴトキャラ診断 #{record.characterName.replace(/\s/g, '')}</Text>
        </View>
      </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    width: 16,
    height: 16,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: 'white',
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 20,
  },
  cardPreviewWrapper: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    borderRadius: 24,
    overflow: 'hidden',
  },
  hint: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  actionButton: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  primaryButton: {
    backgroundColor: '#F59E0B',
  },
  primaryButtonText: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  secondaryButtonText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  hashtagCard: {
    width: '100%',
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 14,
    padding: 16,
    gap: 6,
    alignItems: 'center',
  },
  hashtagLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  hashtagText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
});
