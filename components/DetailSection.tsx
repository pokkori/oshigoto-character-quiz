import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

interface DetailSectionProps {
  title: string;
  content: string | string[];
  isLocked: boolean;
  sectionIndex: number;
  unlockedCount: number;
  onUnlock: () => void;
  isPremium: boolean;
}

export function DetailSection({
  title,
  content,
  isLocked,
  sectionIndex,
  unlockedCount,
  onUnlock,
  isPremium,
}: DetailSectionProps) {
  // 最初のセクション(0)は常に無料
  const isFreeSection = sectionIndex === 0;
  const showContent = isFreeSection || !isLocked || isPremium;

  const contentText = Array.isArray(content) ? content.join('\n') : content;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.sectionBadge, showContent ? styles.sectionBadgeOpen : styles.sectionBadgeLocked]}>
          <Text style={styles.sectionNumber}>{sectionIndex + 1}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        {isFreeSection && (
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>無料</Text>
          </View>
        )}
      </View>

      <View style={styles.contentWrapper}>
        {showContent ? (
          <View style={styles.contentBox}>
            {Array.isArray(content) ? (
              content.map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <View style={styles.dot} />
                  <Text style={styles.contentText}>{item}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.contentText}>{content}</Text>
            )}
          </View>
        ) : (
          <View style={styles.lockedContainer}>
            <View style={styles.blurredContent}>
              <Text style={styles.blurredText} numberOfLines={2}>
                {contentText.substring(0, 60)}...
              </Text>
            </View>
            <TouchableOpacity
              style={styles.unlockButton}
              onPress={onUnlock}
              accessibilityRole="button"
              accessibilityLabel={`セクション${sectionIndex + 1}を広告視聴で解放する`}
              activeOpacity={0.8}
            >
              <View style={styles.unlockButtonInner}>
                <View style={styles.adIcon}>
                  <View style={styles.adIconInner} />
                </View>
                <View style={styles.unlockTextContainer}>
                  <Text style={styles.unlockButtonText}>広告を見て無料解放</Text>
                  <Text style={styles.unlockProgressText}>
                    あと{5 - unlockedCount}回で全解放 ({unlockedCount}/5)
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  sectionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionBadgeOpen: {
    backgroundColor: '#F59E0B',
  },
  sectionBadgeLocked: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sectionNumber: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  freeBadge: {
    backgroundColor: '#16A34A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  freeBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  contentWrapper: {
    padding: 16,
  },
  contentBox: {
    gap: 8,
  },
  contentText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F59E0B',
    marginTop: 8,
  },
  lockedContainer: {
    gap: 12,
  },
  blurredContent: {
    overflow: 'hidden',
    borderRadius: 8,
  },
  blurredText: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.3,
  },
  unlockButton: {
    backgroundColor: 'rgba(245,158,11,0.15)',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    borderRadius: 12,
    padding: 14,
    minHeight: 56,
  },
  unlockButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  adIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adIconInner: {
    width: 16,
    height: 12,
    backgroundColor: 'white',
    borderRadius: 2,
  },
  unlockTextContainer: {
    flex: 1,
    gap: 2,
  },
  unlockButtonText: {
    color: '#F59E0B',
    fontSize: 14,
    fontWeight: '700',
  },
  unlockProgressText: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '500',
  },
});
