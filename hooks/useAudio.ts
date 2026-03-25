import { useEffect, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import { isBGMMuted, setBGMMuted } from '../lib/storage';

let bgmSoundRef: Audio.Sound | null = null;

export function useAudio() {
  const [isMuted, setIsMuted] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    (async () => {
      const muted = await isBGMMuted();
      setIsMuted(muted);
    })();
  }, []);

  const loadAndPlayBGM = async () => {
    if (isMuted) return;
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });
      if (bgmSoundRef) {
        await bgmSoundRef.stopAsync();
        await bgmSoundRef.unloadAsync();
        bgmSoundRef = null;
      }
      // BGMファイルは assets/audio/ 配置後に有効化
      // const { sound } = await Audio.Sound.createAsync(
      //   require('../assets/audio/bgm_quiz.mp3'),
      //   { isLooping: true, volume: 0.6, shouldPlay: true }
      // );
      // bgmSoundRef = sound;
    } catch (e) {
      console.warn('[BGM] load failed:', e);
    }
  };

  const stopBGM = async () => {
    try {
      if (bgmSoundRef) {
        await bgmSoundRef.stopAsync();
        await bgmSoundRef.unloadAsync();
        bgmSoundRef = null;
      }
    } catch (e) {
      console.warn('[BGM] stop failed:', e);
    }
  };

  const playSE = async (type: 'select' | 'reveal' | 'share' | 'streak' | 'gameover') => {
    if (isMuted) return;
    try {
      // SEファイル配置後に有効化
      // const paths: Record<string, any> = {
      //   select: require('../assets/audio/se_select.mp3'),
      //   reveal: require('../assets/audio/se_reveal.mp3'),
      //   share: require('../assets/audio/se_share.mp3'),
      //   streak: require('../assets/audio/se_streak.mp3'),
      //   gameover: require('../assets/audio/se_gameover.mp3'),
      // };
      // const { sound } = await Audio.Sound.createAsync(paths[type], { shouldPlay: true });
      // sound.setOnPlaybackStatusUpdate((status) => {
      //   if (status.isLoaded && status.didJustFinish) sound.unloadAsync();
      // });
    } catch (e) {
      // SE失敗はサイレント
    }
  };

  const toggleMute = async () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    await setBGMMuted(newMuted);
    if (newMuted) {
      await stopBGM();
    } else {
      await loadAndPlayBGM();
    }
  };

  return {
    isMuted,
    loadAndPlayBGM,
    stopBGM,
    playSE,
    toggleMute,
  };
}
