import { ScoreMap } from '../constants/characterTypes';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export interface AICharacterData {
  character_name: string;
  short_description: string;
  long_description: string;
  strengths: string[];
  weaknesses: string[];
  best_role: string;
  compatible_types: string;
}

export interface AIBossData {
  boss_type: string;
  working_style: string;
  attack_advice: string;
}

export async function generateCharacterWithAI(scores: ScoreMap): Promise<AICharacterData | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn('[Claude] Supabase not configured, using fallback');
    return null;
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/generate-character`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ scores }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data as AICharacterData;
  } catch (e) {
    console.warn('[Claude] generate failed:', e);
    return null;
  }
}

export async function generateBossTypeWithAI(scores: ScoreMap): Promise<AIBossData | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/generate-boss-type`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ scores }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json() as AIBossData;
  } catch (e) {
    console.warn('[Claude] boss generate failed:', e);
    return null;
  }
}
