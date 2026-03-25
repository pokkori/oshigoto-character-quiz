import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function scheduleDiagnosisReminder(): Promise<void> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return;

    await Notifications.cancelAllScheduledNotificationsAsync();

    // 30日後に再診断リマインド
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'あなたの職場キャラ、変わったかも？',
        body: '1ヶ月経ちました。もう一度診断して成長を確かめよう！',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 60 * 60 * 24 * 30,
      },
    });
  } catch (e) {
    console.warn('[Notifications] schedule failed:', e);
  }
}

export async function scheduleSeasonalNotification(): Promise<void> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return;

    // 毎日20時の通知（新年度シーズン用）
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '新年度！歓迎会シーズン到来',
        body: '自己紹介に使えるキャラ診断、今すぐやってみよう！',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 20,
        minute: 0,
      },
    });
  } catch (e) {
    console.warn('[Notifications] seasonal schedule failed:', e);
  }
}
