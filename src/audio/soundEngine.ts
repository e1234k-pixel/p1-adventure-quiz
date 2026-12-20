// Procedural Web Audio API sound effects + Thai SpeechSynthesis TTS
// Works 100% offline with zero broken external audio links!

import type { AudioSettings } from '../types';

let audioCtx: AudioContext | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) {
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.14,
  delay = 0,
  freqEnd?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTap(enabled = true) {
  if (!enabled) return;
  playTone(520, 0.08, 'sine', 0.1, 0, 720);
}

export function playPop(enabled = true) {
  if (!enabled) return;
  playTone(380, 0.09, 'triangle', 0.12, 0, 680);
}

export function playCorrect(enabled = true, streak = 1) {
  if (!enabled) return;
  const boost = Math.min(streak - 1, 5) * 35;
  // Bright joyful marimba-like rising triad
  playTone(523.25 + boost, 0.18, 'triangle', 0.16, 0);
  playTone(659.25 + boost, 0.2, 'triangle', 0.16, 0.09);
  playTone(783.99 + boost, 0.28, 'sine', 0.18, 0.18);
  if (streak >= 3) {
    playTone(1046.5 + boost, 0.36, 'sine', 0.14, 0.27);
  }
}

export function playWrong(enabled = true) {
  if (!enabled) return;
  // Gentle, encouraging wooden boop — never scary or harsh
  playTone(320, 0.16, 'sine', 0.12, 0, 260);
  playTone(255, 0.22, 'sine', 0.1, 0.13, 215);
}

export function playFanfare(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
  const delays = [0, 0.11, 0.22, 0.33, 0.48, 0.6];
  const durs = [0.16, 0.16, 0.18, 0.22, 0.16, 0.55];
  notes.forEach((n, i) => {
    playTone(n, durs[i], 'triangle', 0.15, delays[i]);
    playTone(n * 0.5, durs[i], 'sine', 0.06, delays[i]);
  });
}

export function playStar(enabled = true) {
  if (!enabled) return;
  playTone(880, 0.14, 'sine', 0.12, 0);
  playTone(1318.5, 0.26, 'sine', 0.12, 0.08);
}

export function playStickerUnlock(enabled = true) {
  if (!enabled) return;
  [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
    playTone(f, 0.24, 'triangle', 0.14, i * 0.085);
  });
}

// Gentle music-box lullaby-style bright melody loop (C major pentatonic)
const BGM_MELODY = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 659.25, 783.99, 0,
  880.0, 783.99, 659.25, 587.33,
  523.25, 0, 659.25, 0,
  523.25, 587.33, 659.25, 783.99,
  880.0, 0, 783.99, 659.25,
  587.33, 783.99, 659.25, 523.25,
  523.25, 0, 0, 0,
];

export function setBgmPlaying(playing: boolean) {
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (!playing) return;
  bgmTimer = window.setInterval(() => {
    if (typeof document !== 'undefined' && document.hidden) return;
    const freq = BGM_MELODY[bgmStep % BGM_MELODY.length];
    bgmStep++;
    if (freq > 0) {
      playTone(freq, 0.34, 'sine', 0.032, 0);
      if (bgmStep % 4 === 1) {
        playTone(freq * 0.5, 0.55, 'sine', 0.018, 0);
      }
    }
  }, 460);
}

// Thai TTS via Web Speech API
let cachedThaiVoice: SpeechSynthesisVoice | null = null;
let voicesLoaded = false;

function findThaiVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) voicesLoaded = true;
  const thVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('th'));
  if (thVoices.length === 0) return null;
  // Prefer Google / Premwadee / Pattara / Narisa / natural female-sounding Thai voices
  const preferred = thVoices.find((v) =>
    /google|premwadee|achara|niwat|kanya|natural|online/i.test(v.name)
  );
  return preferred || thVoices[0];
}

export function getThaiVoiceStatus(): { supported: boolean; hasThaiVoice: boolean; voiceName: string } {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { supported: false, hasThaiVoice: false, voiceName: '' };
  }
  const v = cachedThaiVoice || findThaiVoice();
  if (v) cachedThaiVoice = v;
  return {
    supported: true,
    hasThaiVoice: Boolean(v),
    voiceName: v ? `${v.name} (${v.lang})` : '',
  };
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedThaiVoice = findThaiVoice();
  };
  // Prime once
  findThaiVoice();
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakThai(text: string, settings?: Partial<AudioSettings>, force = false) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (!force && settings && settings.voiceEnabled === false) return;
  const clean = text
    .replace(/\.{2,}/g, ' อะไรเอ่ย ')
    .replace(/_{2,}/g, ' อะไรเอ่ย ')
    .replace(/—/g, ' ')
    .trim();
  if (!clean) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'th-TH';
    const voice = cachedThaiVoice || findThaiVoice();
    if (voice) {
      cachedThaiVoice = voice;
      utter.voice = voice;
    }
    utter.rate = settings?.speechRate ?? 0.9;
    utter.pitch = 1.08;
    utter.volume = 1;
    window.speechSynthesis.speak(utter);
  } catch {
    // silently ignore on restricted browsers
  }
  void voicesLoaded;
}

export const PRAISE_PHRASES = [
  'เก่งมากเลยจ้า!',
  'ยอดเยี่ยมไปเลย!',
  'ถูกต้องนะจ๊ะ คนเก่ง!',
  'สุดยอดเลย น้องทำได้!',
  'ว้าว ฉลาดมากเลย!',
  'ปังมาก เย้!',
];

export const ENCOURAGE_PHRASES = [
  'ไม่เป็นไรนะ ลองดูข้อต่อไปกัน!',
  'เกือบถูกแล้วจ้า สู้ ๆ นะ!',
  'ค่อย ๆ คิดนะคนเก่ง!',
  'ดูคำอธิบายแล้วจำไว้นะจ๊ะ!',
];

export function randomPraise() {
  return PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
}

export function randomEncourage() {
  return ENCOURAGE_PHRASES[Math.floor(Math.random() * ENCOURAGE_PHRASES.length)];
}
