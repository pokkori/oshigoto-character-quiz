import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { markOnboardingDone } from '../../lib/storage';
import { haptic } from '../../lib/haptics';
import { COLORS } from '../../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    title: '職場の自分を発見しよう',
    description: '10問に答えるだけで、AIがあなたの「職場キャラ」を分析します。歓迎会や自己紹介で使えるユニークなキャラ名を生成。',
    accent: '#2563EB',
    illustrationType: 'quiz',
  },
  {
    id: 2,
    title: 'シェアして職場を盛り上げよう',
    description: '診断結果をシェアカードで保存してLINEやXに投稿。上司・同僚のキャラも診断できます。',
    accent: '#16A34A',
    illustrationType: 'share',
  },
  {
    id: 3,
    title: '詳細レポートで深掘りしよう',
    description: '強み・弱み・相性タイプ・攻略法を詳細分析。一部は無料で、すべては広告視聴か月額480円で解放。',
    accent: '#7C3AED',
    illustrationType: 'premium',
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const router = useRouter();

  const goToSlide = (index: number) => {
    scrollRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
    setCurrentSlide(index);
    haptic.tab();
  };

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      goToSlide(currentSlide + 1);
    } else {
      handleStart();
    }
  };

  const handleStart = async () => {
    await markOnboardingDone();
    router.replace('/(tabs)');
  };

  const handleSkip = async () => {
    await markOnboardingDone();
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Skip button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          accessibilityRole="button"
          accessibilityLabel="オンボーディングをスキップして診断画面へ進む"
        >
          <Text style={styles.skipText}>スキップ</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        style={styles.slideContainer}
      >
        {SLIDES.map((slide, index) => (
          <View key={slide.id} style={styles.slide}>
            {/* Illustration */}
            <View style={[styles.illustrationContainer, { backgroundColor: `${slide.accent}20` }]}>
              <OnboardingIllustration type={slide.illustrationType} accent={slide.accent} />
            </View>

            {/* Text content */}
            <View style={styles.textContent}>
              <Text style={styles.slideTitle}>{slide.title}</Text>
              <Text style={styles.slideDescription}>{slide.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Dots indicator */}
      <View style={styles.dotsContainer}>
        {SLIDES.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.dot, currentSlide === index && styles.dotActive]}
            onPress={() => goToSlide(index)}
            accessibilityRole="button"
            accessibilityLabel={`スライド${index + 1}に移動`}
          />
        ))}
      </View>

      {/* CTA Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: SLIDES[currentSlide].accent }]}
          onPress={handleNext}
          accessibilityRole="button"
          accessibilityLabel={currentSlide < SLIDES.length - 1 ? '次へ進む' : '診断をはじめる'}
          activeOpacity={0.85}
        >
          <Text style={styles.nextButtonText}>
            {currentSlide < SLIDES.length - 1 ? '次へ' : '診断をはじめる'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function OnboardingIllustration({ type, accent }: { type: string; accent: string }) {
  if (type === 'quiz') {
    return (
      <View style={styles.illustration}>
        <View style={[styles.illustQuizCard, { borderColor: accent }]}>
          <View style={[styles.illustBar, { backgroundColor: accent, width: '80%' }]} />
          <View style={[styles.illustBar, { backgroundColor: 'rgba(255,255,255,0.2)', width: '60%' }]} />
          <View style={styles.illustOptions}>
            <View style={[styles.illustOption, { borderColor: accent }]}>
              <View style={[styles.illustOptionDot, { backgroundColor: accent }]} />
            </View>
            <View style={[styles.illustOption, { borderColor: 'rgba(255,255,255,0.2)' }]} />
          </View>
        </View>
      </View>
    );
  }

  if (type === 'share') {
    return (
      <View style={styles.illustration}>
        <View style={[styles.illustShareCard, { backgroundColor: accent }]}>
          <View style={styles.illustAvatarCircle} />
          <View style={styles.illustShareText}>
            <View style={[styles.illustBar, { backgroundColor: 'rgba(255,255,255,0.8)', width: '70%' }]} />
            <View style={[styles.illustBar, { backgroundColor: 'rgba(255,255,255,0.5)', width: '50%' }]} />
          </View>
        </View>
        <View style={[styles.illustShareIcon, { backgroundColor: accent }]}>
          <View style={styles.illustShareArrow} />
        </View>
      </View>
    );
  }

  // premium
  return (
    <View style={styles.illustration}>
      <View style={[styles.illustReportCard, { borderColor: accent }]}>
        {['強み', '弱み', '相性', '攻略'].map((label, i) => (
          <View key={i} style={styles.illustReportRow}>
            <View style={[styles.illustReportIcon, { backgroundColor: i === 0 ? accent : 'rgba(255,255,255,0.15)' }]}>
              <View style={styles.illustReportIconInner} />
            </View>
            <View style={[styles.illustBar, { flex: 1, backgroundColor: i === 0 ? accent + '60' : 'rgba(255,255,255,0.1)', height: 8 }]} />
          </View>
        ))}
      </View>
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
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 10,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  slideContainer: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 40,
  },
  illustrationContainer: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  textContent: {
    alignItems: 'center',
    gap: 14,
  },
  slideTitle: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 34,
  },
  slideDescription: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#F59E0B',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  nextButton: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  // Illustration styles
  illustQuizCard: {
    width: 160,
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 16,
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  illustBar: {
    height: 10,
    borderRadius: 5,
  },
  illustOptions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  illustOption: {
    flex: 1,
    height: 40,
    borderWidth: 1.5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustOptionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  illustShareCard: {
    width: 150,
    height: 150,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    opacity: 0.9,
  },
  illustAvatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  illustShareText: {
    alignItems: 'center',
    gap: 6,
    width: '80%',
  },
  illustShareIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  illustShareArrow: {
    width: 16,
    height: 16,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: 'white',
    transform: [{ rotate: '45deg' }],
  },
  illustReportCard: {
    width: 160,
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 16,
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  illustReportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  illustReportIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustReportIconInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
});
