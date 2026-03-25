import * as Haptics from 'expo-haptics';

export const haptic = {
  select: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  result: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  share: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  streak: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  error: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
  tab: () => Haptics.selectionAsync(),
};
