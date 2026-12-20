// Procedural Web Audio API sound effects + Embedded Thai MP3 Voice + Web Speech TTS fallback
// Plays crisp Thai teacher audio on EVERY device (even Windows PCs & tablets without th-TH OS voices!)

import type { AudioSettings } from '../types';
import audioManifestRaw from './audioManifest.json';

const AUDIO_MANIFEST = audioManifestRaw as Record<string, string>;

let audioCtx: AudioContext | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;

// Shared single HTMLAudioElement (unlocking once on iPad/Android lets auto-read play seamlessly!)
let sharedAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;
let ttsTimer: number | null = null;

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

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

export function unlockAudio() {
  getCtx();
  if (audioUnlocked || typeof window === 'undefined') return;
  audioUnlocked = true;
  // Unlock HTMLAudioElement with a silent 1-frame WAV data URI
  const a = getSharedAudio();
  if (a) {
    try {
      a.src =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      a.volume = 0;
      const p = a.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          a.pause();
          a.volume = 1;
        }).catch(() => {
          a.volume = 1;
        });
      } else {
        a.volume = 1;
      }
    } catch {
      a.volume = 1;
    }
  }
  // Prime voices list
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // ignore
    }
  }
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
  playTone(523.25 + boost, 0.18, 'triangle', 0.16, 0);
  playTone(659.25 + boost, 0.2, 'triangle', 0.16, 0.09);
  playTone(783.99 + boost, 0.28, 'sine', 0.18, 0.18);
  if (streak >= 3) {
    playTone(1046.5 + boost, 0.36, 'sine', 0.14, 0.27);
  }
}

export function playWrong(enabled = true) {
  if (!enabled) return;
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

// Gentle music-box bright melody loop (C major pentatonic)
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

// Thai TTS normalization (must match extract_tts.cjs & generate_audio.py!)
export function cleanTtsText(text: string): string {
  return (text || '')
    .replace(/\.{2,}/g, ' อะไรเอ่ย ')
    .replace(/_{2,}/g, ' อะไรเอ่ย ')
    .replace(/—/g, ' ')
    .trim();
}

let cachedThaiVoice: SpeechSynthesisVoice | null = null;

function findThaiVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const thVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('th'));
  if (thVoices.length === 0) return null;
  const preferred = thVoices.find((v) =>
    /google|premwadee|achara|niwat|kanya|natural|online/i.test(v.name)
  );
  return preferred || thVoices[0];
}

export function getThaiVoiceStatus(): {
  supported: boolean;
  hasThaiVoice: boolean;
  voiceName: string;
  embeddedCount: number;
} {
  const embeddedCount = Object.keys(AUDIO_MANIFEST).length;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { supported: embeddedCount > 0, hasThaiVoice: false, voiceName: '', embeddedCount };
  }
  const v = cachedThaiVoice || findThaiVoice();
  if (v) cachedThaiVoice = v;
  return {
    supported: true,
    hasThaiVoice: Boolean(v),
    voiceName: v ? `${v.name} (${v.lang})` : '',
    embeddedCount,
  };
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedThaiVoice = findThaiVoice();
  };
  findThaiVoice();
}

export function stopSpeaking() {
  if (ttsTimer !== null) {
    window.clearTimeout(ttsTimer);
    ttsTimer = null;
  }
  if (sharedAudio) {
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithWebSpeech(clean: string, rate: number) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voice = cachedThaiVoice || findThaiVoice();
  // Don't feed Thai text into an English-only voice like Microsoft Zira!
  if (!voice) return;
  cachedThaiVoice = voice;
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    const needsDelay = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (needsDelay) {
      window.speechSynthesis.cancel();
    }
    const fire = () => {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'th-TH';
      utter.voice = voice;
      utter.rate = rate;
      utter.pitch = 1.05;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    };
    if (needsDelay) {
      ttsTimer = window.setTimeout(fire, 60);
    } else {
      fire();
    }
  } catch {
    // ignore restricted browser errors
  }
}

export function speakThai(text: string, settings?: Partial<AudioSettings>, force = false) {
  if (typeof window === 'undefined') return;
  if (!force && settings && settings.voiceEnabled === false) return;
  const clean = cleanTtsText(text);
  if (!clean) return;

  stopSpeaking();

  const rate = Math.max(0.65, Math.min(1.25, settings?.speechRate ?? 0.95));
  const relPath = AUDIO_MANIFEST[clean];
  if (relPath) {
    const a = getSharedAudio();
    if (a) {
      try {
        a.volume = 1;
        a.src = `${import.meta.env.BASE_URL}${relPath}`;
        a.playbackRate = rate;
        const p = a.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            // Autoplay blocked before user tap or file unavailable: fallback if OS Thai voice exists
            speakWithWebSpeech(clean, rate);
          });
        }
        return;
      } catch {
        // fall through to Web Speech
      }
    }
  }

  speakWithWebSpeech(clean, rate);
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
