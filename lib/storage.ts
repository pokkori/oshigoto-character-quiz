import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScoreMap } from '../constants/characterTypes';

const KEYS = {
  ONBOARDING_DONE: '@oshigoto/onboarding_done',
  DIAGNOSIS_HISTORY: '@oshigoto/diagnosis_history',
  MUTE_BGM: '@oshigoto/mute_bgm',
  STREAK_DAYS: '@oshigoto/streak_days',
  STREAK_LAST_DATE: '@oshigoto/streak_last_date',
};

export interface DiagnosisRecord {
  id: string;
  characterId: string;
  characterName: string;
  catchphrase: string;
  description: string;
  scores: ScoreMap;
  aiData?: {
    strengths: string[];
    weaknesses: string[];
    bestRole: string;
    compatibleTypes: string;
  };
  createdAt: string;
}

export async function isOnboardingDone(): Promise<boolean> {
  const val = await AsyncStorage.getItem(KEYS.ONBOARDING_DONE);
  return val === 'true';
}

export async function markOnboardingDone(): Promise<void> {
  await AsyncStorage.setItem(KEYS.ONBOARDING_DONE, 'true');
}

export async function saveDiagnosis(record: DiagnosisRecord): Promise<void> {
  const raw = await AsyncStorage.getItem(KEYS.DIAGNOSIS_HISTORY);
  const history: DiagnosisRecord[] = raw ? JSON.parse(raw) : [];
  history.unshift(record);
  // 最大50件保持
  const trimmed = history.slice(0, 50);
  await AsyncStorage.setItem(KEYS.DIAGNOSIS_HISTORY, JSON.stringify(trimmed));
}

export async function getDiagnosisHistory(): Promise<DiagnosisRecord[]> {
  const raw = await AsyncStorage.getItem(KEYS.DIAGNOSIS_HISTORY);
  return raw ? JSON.parse(raw) : [];
}

export async function getDiagnosisById(id: string): Promise<DiagnosisRecord | null> {
  const history = await getDiagnosisHistory();
  return history.find(r => r.id === id) ?? null;
}

export async function isBGMMuted(): Promise<boolean> {
  const val = await AsyncStorage.getItem(KEYS.MUTE_BGM);
  return val === 'true';
}

export async function setBGMMuted(muted: boolean): Promise<void> {
  await AsyncStorage.setItem(KEYS.MUTE_BGM, muted ? 'true' : 'false');
}

export async function updateStreakAsync(): Promise<number> {
  const today = new Date().toISOString().slice(0, 10);
  const lastDate = await AsyncStorage.getItem(KEYS.STREAK_LAST_DATE);
  const streakStr = await AsyncStorage.getItem(KEYS.STREAK_DAYS);
  let streak = streakStr ? parseInt(streakStr, 10) : 0;

  if (lastDate === today) {
    return streak;
  }

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (lastDate === yesterday) {
    streak += 1;
  } else if (lastDate) {
    streak = 1;
  } else {
    streak = 1;
  }

  await AsyncStorage.setItem(KEYS.STREAK_DAYS, String(streak));
  await AsyncStorage.setItem(KEYS.STREAK_LAST_DATE, today);
  return streak;
}

export async function getStreakDays(): Promise<number> {
  const val = await AsyncStorage.getItem(KEYS.STREAK_DAYS);
  return val ? parseInt(val, 10) : 0;
}
