import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';
import { DiagnosisRecord } from '../lib/storage';

interface ShareCardCanvasProps {
  record: DiagnosisRecord;
  primaryColor: string;
}

export const ShareCardCanvas = forwardRef<View, ShareCardCanvasProps>(
  ({ record, primaryColor }, ref) => {
    return (
      <View ref={ref} style={[styles.card, { backgroundColor: primaryColor }]} collapsable={false}>
        {/* Background gradient effect */}
        <View style={[StyleSheet.absoluteFill, styles.bgGradient]} />

        {/* App logo area */}
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>O</Text>
          </View>
          <Text style={styles.appName}>オシゴトキャラ診断</Text>
        </View>

        {/* Character name */}
        <View style={styles.characterSection}>
          <Text style={styles.characterName}>{record.characterName}</Text>
          <View style={styles.divider} />
          <Text style={styles.catchphrase}>{record.aiData ? record.characterName : record.characterName}</Text>
        </View>

        {/* Description */}
        <View style={styles.glassBox}>
          <Text style={styles.description} numberOfLines={4}>
            {record.description}
          </Text>
        </View>

        {/* Hashtag */}
        <Text style={styles.hashtag}>#オシゴトキャラ診断</Text>
      </View>
    );
  }
);

ShareCardCanvas.displayName = 'ShareCardCanvas';

const styles = StyleSheet.create({
  card: {
    width: 360,
    height: 360,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  bgGradient: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 24,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
  },
  logoBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
  },
  appName: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '600',
  },
  characterSection: {
    alignItems: 'center',
    gap: 8,
  },
  characterName: {
    color: 'white',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  divider: {
    width: 40,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 2,
  },
  catchphrase: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  glassBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 14,
    padding: 14,
    width: '100%',
  },
  description: {
    color: 'white',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  hashtag: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '500',
  },
});
