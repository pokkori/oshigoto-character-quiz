import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/colors';

interface MuteButtonProps {
  isMuted: boolean;
  onToggle: () => void;
}

export function MuteButton({ isMuted, onToggle }: MuteButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onToggle}
      accessibilityRole="button"
      accessibilityLabel={isMuted ? 'BGMをオンにする' : 'BGMをミュートにする'}
      accessibilityState={{ checked: !isMuted }}
      activeOpacity={0.7}
    >
      {isMuted ? <MutedIcon /> : <SoundIcon />}
    </TouchableOpacity>
  );
}

function SoundIcon() {
  return (
    <View style={styles.iconContainer}>
      <View style={styles.speakerBody} />
      <View style={styles.speakerCone} />
      <View style={[styles.wave, { right: -2 }]} />
      <View style={[styles.wave, { right: -7, width: 4, height: 10 }]} />
    </View>
  );
}

function MutedIcon() {
  return (
    <View style={styles.iconContainer}>
      <View style={styles.speakerBody} />
      <View style={styles.speakerCone} />
      <View style={styles.muteLine1} />
      <View style={styles.muteLine2} />
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  speakerBody: {
    position: 'absolute',
    left: 0,
    width: 7,
    height: 10,
    backgroundColor: 'white',
    borderRadius: 1,
    top: 6,
  },
  speakerCone: {
    position: 'absolute',
    left: 5,
    top: 4,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderTopWidth: 7,
    borderBottomWidth: 7,
    borderLeftColor: 'white',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  wave: {
    position: 'absolute',
    right: 0,
    width: 3,
    height: 14,
    borderRightWidth: 2.5,
    borderRightColor: 'white',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    top: 4,
  },
  muteLine1: {
    position: 'absolute',
    right: 0,
    top: 5,
    width: 12,
    height: 2.5,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  muteLine2: {
    position: 'absolute',
    right: 0,
    top: 5,
    width: 12,
    height: 2.5,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
  },
});
