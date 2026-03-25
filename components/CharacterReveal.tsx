import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { COLORS } from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CharacterRevealProps {
  characterName: string;
  svgAsset: string;
  primaryColor: string;
  catchphrase: string;
  onAnimationComplete?: () => void;
}

const SVG_SOURCES: Record<string, string> = {
  character_leader: 'character_leader',
  character_support: 'character_support',
  character_creative: 'character_creative',
  character_stable: 'character_stable',
  character_balance: 'character_balance',
};

export function CharacterReveal({ characterName, svgAsset, primaryColor, catchphrase, onAnimationComplete }: CharacterRevealProps) {
  const slideAnim = useRef(new Animated.Value(120)).current;
  const fadeNameAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const dimAnim = useRef(new Animated.Value(1)).current;
  const particleAnims = useRef(
    Array.from({ length: 8 }, () => ({
      x: new Animated.Value(0),
      y: new Animated.Value(0),
      opacity: new Animated.Value(0),
      scale: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    // Step 1: brief dim
    Animated.timing(dimAnim, {
      toValue: 0.4,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      // Step 2: character slide up + scale
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(dimAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Step 3: name fade in
        Animated.timing(fadeNameAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();

        // Step 4: particles burst
        const particleAnimations = particleAnims.map((p, i) => {
          const angle = (i / particleAnims.length) * Math.PI * 2;
          const distance = 80 + Math.random() * 40;
          return Animated.parallel([
            Animated.timing(p.opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
            Animated.timing(p.x, {
              toValue: Math.cos(angle) * distance,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.timing(p.y, {
              toValue: Math.sin(angle) * distance,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(p.scale, { toValue: 1.2, duration: 400, useNativeDriver: true }),
              Animated.timing(p.opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
            ]),
          ]);
        });
        Animated.stagger(60, particleAnimations).start(() => {
          onAnimationComplete?.();
        });
      });
    });
  }, []);

  const particleColors = ['#F59E0B', '#7C3AED', '#16A34A', '#2563EB', '#F59E0B', '#0891B2', '#F59E0B', primaryColor];

  return (
    <View style={styles.container}>
      {/* Particle burst */}
      <View style={styles.particleContainer} pointerEvents="none">
        {particleAnims.map((p, i) => (
          <Animated.View
            key={i}
            style={[
              styles.particle,
              { backgroundColor: particleColors[i % particleColors.length] },
              {
                opacity: p.opacity,
                transform: [{ translateX: p.x }, { translateY: p.y }, { scale: p.scale }],
              },
            ]}
          />
        ))}
      </View>

      {/* Character SVG */}
      <Animated.View
        style={[
          styles.characterContainer,
          {
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
            opacity: dimAnim,
          },
        ]}
      >
        <View style={[styles.characterBg, { backgroundColor: `${primaryColor}20` }]}>
          <CharacterSVGFallback svgAsset={svgAsset} primaryColor={primaryColor} />
        </View>
      </Animated.View>

      {/* Name */}
      <Animated.View style={{ opacity: fadeNameAnim }}>
        <Text style={[styles.characterName, { color: primaryColor }]}>{characterName}</Text>
        <Text style={styles.catchphrase}>{catchphrase}</Text>
      </Animated.View>
    </View>
  );
}

function CharacterSVGFallback({ svgAsset, primaryColor }: { svgAsset: string; primaryColor: string }) {
  // SVGキャラのシェイプをReact Nativeビューで代替表現
  return (
    <View style={styles.svgFallback}>
      <View style={[styles.svgHead, { backgroundColor: '#F3D9B1' }]} />
      <View style={[styles.svgBody, { backgroundColor: primaryColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 16,
  },
  particleContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    top: 20,
  },
  particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  characterContainer: {
    alignItems: 'center',
  },
  characterBg: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  svgFallback: {
    width: 100,
    height: 140,
    alignItems: 'center',
    gap: 4,
  },
  svgHead: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  svgBody: {
    width: 80,
    height: 70,
    borderRadius: 14,
  },
  characterName: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  catchphrase: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
});
