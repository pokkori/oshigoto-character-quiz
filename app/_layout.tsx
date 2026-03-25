import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="quiz/index" />
        <Stack.Screen name="quiz/boss" />
        <Stack.Screen name="result/[resultId]" />
        <Stack.Screen name="report/[resultId]" />
        <Stack.Screen name="share/[resultId]" />
        <Stack.Screen name="subscribe/index" options={{ presentation: 'modal' }} />
        <Stack.Screen name="legal/tokushoho" />
        <Stack.Screen name="legal/privacy" />
        <Stack.Screen name="legal/terms" />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
