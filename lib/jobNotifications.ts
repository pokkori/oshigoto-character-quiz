/**
 * 日本職場特化タイプ向けデイリーヒント通知
 * 月曜9時: 週次チャレンジ通知
 * 木曜20時: 週の振り返りフォローアップ
 */

import * as Notifications from 'expo-notifications';
import { JOB_TYPES, getJobTypeByCharacterId, getTodayHint } from '../constants/jobTypes';

/**
 * 診断結果に対応するジョブタイプのデイリーヒント通知をスケジュール登録する
 * 既存の全スケジュール通知をリセットしてから再登録する
 */
export async function scheduleDailyJobHintNotification(characterId: string): Promise<void> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return;

    const jobType = getJobTypeByCharacterId(characterId);

    // 既存の通知をキャンセル（重複防止）
    await Notifications.cancelAllScheduledNotificationsAsync();

    // 月曜9時: 週次チャレンジ通知
    // weekday は ISO 準拠: 1=月, 2=火 ... 7=日
    const mondayHint = jobType.dailyHints[1]; // 月曜分
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${jobType.name}の今週チャレンジ`,
        body: mondayHint,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: 2, // 月曜（ISO: 2）
        hour: 9,
        minute: 0,
      },
    });

    // 木曜20時: フォローアップ振り返り通知
    const thursdayHint = jobType.dailyHints[4]; // 木曜分
    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${jobType.name}の今週の振り返り`,
        body: thursdayHint,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: 5, // 木曜（ISO: 5）
        hour: 20,
        minute: 0,
      },
    });
  } catch (e) {
    console.warn('[JobNotifications] schedule failed, continuing without notification:', e);
  }
}

/**
 * 今日のデイリーヒントを即時通知（バッジ・バナーなし・サイレント）
 * 診断完了直後に1回だけ表示する用途
 */
export async function sendTodayHintImmediately(characterId: string): Promise<void> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return;

    const jobType = getJobTypeByCharacterId(characterId);
    const { hint, dayLabel } = getTodayHint(jobType);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: `${jobType.name} | ${dayLabel}のヒント`,
        body: hint,
        sound: false,
      },
      trigger: null, // 即時送信
    });
  } catch (e) {
    console.warn('[JobNotifications] immediate hint failed:', e);
  }
}

/**
 * ジョブタイプ通知の登録をキャンセルする
 */
export async function cancelJobHintNotifications(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (e) {
    console.warn('[JobNotifications] cancel failed:', e);
  }
}
