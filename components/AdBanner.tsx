import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

// AdMob本番ID設定後に react-native-google-mobile-ads を npx expo install で追加
const ADMOB_BANNER_UNIT_ID = Platform.OS === 'ios'
  ? (process.env.EXPO_PUBLIC_ADMOB_BANNER_IOS ?? 'ca-app-pub-3940256099942544/2934735716')
  : (process.env.EXPO_PUBLIC_ADMOB_BANNER_ANDROID ?? 'ca-app-pub-3940256099942544/6300978111');

export function AdBanner() {
  // 本番実装:
  // import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
  // return <BannerAd unitId={ADMOB_BANNER_UNIT_ID} size={BannerAdSize.BANNER} />;

  return (
    <View style={styles.container} accessibilityLabel="広告スペース">
      <Text style={styles.placeholder}>広告 (AdMob設定後に有効化)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  placeholder: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
  },
});
