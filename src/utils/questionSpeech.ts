/**
 * Cross-Platform Vietnamese Question Read-Aloud Engine (Dual-Layer)
 * Works on ALL platforms: iOS Safari, iPadOS, Android Chrome/WebView, macOS Safari/Chrome,
 * Windows Chrome/Edge/Firefox, and embedded Electron/WebView browsers.
 *
 * Layer 1 (Primary): Real Vietnamese MP3 TTS via a single reused HTML5 <audio> element
 *   - Requires <meta name="referrer" content="no-referrer" /> in index.html.
 *   - Plays crystal-clear Vietnamese audio even when the OS has NO Vietnamese TTS voice installed.
 *   - Reuses one HTMLAudioElement unlocked synchronously inside the user's tap/click gesture (iOS/iPadOS safe).
 *   - Automatically splits long prompts into <= 170-char chunks and plays them seamlessly back-to-back.
 *
 * Layer 2 (Automatic Fallback): Native Web Speech API (window.speechSynthesis) for offline use.
 */

type SpeechStateListener = (speakingId: string | null) => void;

let sharedAudio: HTMLAudioElement | null = null;
let audioPlayToken = 0;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeSpeakingId: string | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let chromeKeepAliveTimer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<SpeechStateListener>();

function notifyListeners() {
  for (const fn of listeners) {
    try {
      fn(activeSpeakingId);
    } catch {
      // ignore listener errors
    }
  }
}

function clearKeepAlive() {
  if (chromeKeepAliveTimer !== null) {
    clearInterval(chromeKeepAliveTimer);
    chromeKeepAliveTimer = null;
  }
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
    sharedAudio.setAttribute('playsinline', 'true');
    sharedAudio.setAttribute('webkit-playsinline', 'true');
    sharedAudio.muted = false;
    sharedAudio.volume = 1;
  }
  return sharedAudio;
}

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  const synth = window.speechSynthesis;
  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', () => {
      loadVoices();
    });
  } else if ('onvoiceschanged' in synth) {
    synth.onvoiceschanged = () => {
      loadVoices();
    };
  }
}

function pickVietnameseVoice(): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  if (!voices.length) return null;

  const viVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase().replace('_', '-');
    return lang === 'vi-vn' || lang.startsWith('vi-') || lang === 'vi';
  });

  if (!viVoices.length) return null;

  const preferredMatchers = [
    /linh/i,
    /hoaimy|hoai my/i,
    /google.*ti[eế]ng vi[eệ]t|google.*viet/i,
    /an\b/i,
  ];
  for (const regex of preferredMatchers) {
    const found = viVoices.find((v) => regex.test(v.name));
    if (found) return found;
  }

  return viVoices.find((v) => v.localService) || viVoices[0];
}

/**
 * Convert Vietnamese math question text into clear, child-friendly spoken Vietnamese.
 */
export function normalizeMathTextForSpeech(rawText: string): string {
  if (!rawText) return '';

  return rawText
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    .replace(/→|->/g, ' đến ')
    .replace(/(\d+)\s*[–—]\s*(\d+)/g, '$1 đến $2')
    .replace(/(\d|\?)\s*\+\s*(\d|\?)/g, '$1 cộng $2')
    .replace(/\+/g, ' cộng ')
    .replace(/(\d|\?)\s*[−-]\s*(\d|\?)/g, '$1 trừ $2')
    .replace(/×/g, ' nhân ')
    .replace(/÷/g, ' chia ')
    .replace(/=/g, ' bằng ')
    .replace(/(^|\s)\?(?=\s|$|[.,])/g, '$1hỏi chấm')
    .replace(/\bcm\b/gi, 'xăng-ti-mét')
    .replace(/\bdm\b/gi, 'đề-xi-mét')
    .replace(/\bmm\b/gi, 'mi-li-mét')
    .replace(/\bkg\b/gi, 'ki-lô-gam')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split spoken text into natural chunks <= maxLen characters for reliable MP3 TTS playback.
 */
function splitIntoSpeechChunks(text: string, maxLen = 170): string[] {
  if (text.length <= maxLen) return [text];

  const chunks: string[] = [];
  let remaining = text.trim();

  while (remaining.length > maxLen) {
    const slice = remaining.slice(0, maxLen);
    // Prefer breaking at sentence or clause punctuation, otherwise last space
    let breakIdx = Math.max(
      slice.lastIndexOf('. '),
      slice.lastIndexOf('? '),
      slice.lastIndexOf('! '),
      slice.lastIndexOf(', '),
      slice.lastIndexOf('; '),
      slice.lastIndexOf(': ')
    );
    if (breakIdx > 40) {
      breakIdx += 1;
    } else {
      breakIdx = slice.lastIndexOf(' ');
      if (breakIdx <= 0) breakIdx = maxLen;
    }
    chunks.push(remaining.slice(0, breakIdx).trim());
    remaining = remaining.slice(breakIdx).trim();
  }

  if (remaining.length > 0) {
    chunks.push(remaining);
  }
  return chunks;
}

function buildVietnameseTtsUrl(chunk: string): string {
  return `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encodeURIComponent(chunk)}`;
}

export function isQuestionSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    (typeof Audio !== 'undefined' ||
      ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'))
  );
}

export function getActiveSpeakingId(): string | null {
  return activeSpeakingId;
}

export function subscribeQuestionSpeech(listener: SpeechStateListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function stopQuestionSpeech(): void {
  audioPlayToken += 1;
  clearKeepAlive();
  activeUtterance = null;

  if (sharedAudio) {
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // ignore
    }
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    } catch {
      // ignore
    }
  }

  if (activeSpeakingId !== null) {
    activeSpeakingId = null;
    notifyListeners();
  }
}

/**
 * Fallback Layer 2: Native Web Speech API (used if MP3 audio fails / offline).
 */
function speakViaWebSpeechFallback(
  id: string,
  spokenText: string,
  token: number,
  options?: { rate?: number; pitch?: number }
): void {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    if (audioPlayToken === token) {
      activeSpeakingId = null;
      notifyListeners();
    }
    return;
  }

  try {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'vi-VN';
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = options?.pitch ?? 1.02;
    utterance.volume = 1;

    const viVoice = pickVietnameseVoice();
    if (viVoice) {
      utterance.voice = viVoice;
    }

    activeUtterance = utterance;
    const finish = () => {
      if (activeUtterance === utterance && audioPlayToken === token) {
        clearKeepAlive();
        activeUtterance = null;
        activeSpeakingId = null;
        notifyListeners();
      }
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    chromeKeepAliveTimer = setInterval(() => {
      if (!activeUtterance || audioPlayToken !== token) {
        clearKeepAlive();
        return;
      }
      try {
        if (synth.speaking && synth.paused) {
          synth.resume();
        }
      } catch {
        // ignore
      }
    }, 5000);

    synth.speak(utterance);
  } catch {
    if (audioPlayToken === token) {
      activeSpeakingId = null;
      notifyListeners();
    }
  }
}

/**
 * Speak a question aloud synchronously within a user tap/click handler.
 * Clicking the same id while speaking toggles it off (stops playback).
 */
export function toggleSpeakQuestion(
  id: string,
  text: string,
  options?: { rate?: number; pitch?: number }
): boolean {
  if (!isQuestionSpeechSupported()) {
    return false;
  }

  if (activeSpeakingId === id) {
    stopQuestionSpeech();
    return false;
  }

  const spokenText = normalizeMathTextForSpeech(text);
  if (!spokenText) return false;

  // Stop any previous playback cleanly before starting
  stopQuestionSpeech();

  const token = ++audioPlayToken;
  activeSpeakingId = id;
  notifyListeners();

  const audio = getSharedAudio();
  if (!audio) {
    speakViaWebSpeechFallback(id, spokenText, token, options);
    return true;
  }

  const chunks = splitIntoSpeechChunks(spokenText, 170);
  const rate = Math.min(1.25, Math.max(0.75, options?.rate ?? 0.96));
  let chunkIdx = 0;

  const playNextChunk = () => {
    if (audioPlayToken !== token) return;

    if (chunkIdx >= chunks.length) {
      activeSpeakingId = null;
      notifyListeners();
      return;
    }

    const url = buildVietnameseTtsUrl(chunks[chunkIdx]);
    chunkIdx += 1;

    let stallTimer: ReturnType<typeof setTimeout> | null = null;
    const clearStallTimer = () => {
      if (stallTimer !== null) {
        clearTimeout(stallTimer);
        stallTimer = null;
      }
    };

    const triggerFallback = () => {
      clearStallTimer();
      if (audioPlayToken !== token) return;
      audio.onended = null;
      audio.onerror = null;
      audio.onloadedmetadata = null;
      try {
        audio.pause();
      } catch {
        // ignore
      }
      speakViaWebSpeechFallback(id, spokenText, token, options);
    };

    audio.muted = false;
    audio.volume = 1;
    audio.src = url;
    audio.playbackRate = rate;

    audio.onloadedmetadata = () => {
      if (audioPlayToken !== token) return;
      try {
        audio.playbackRate = rate;
      } catch {
        // ignore
      }
    };

    audio.onended = () => {
      clearStallTimer();
      if (audioPlayToken !== token) return;
      playNextChunk();
    };

    audio.onerror = triggerFallback;

    // Watchdog: if audio fails to advance within 2.8s (e.g. blocked/offline), fall back to Web Speech API
    stallTimer = setTimeout(() => {
      if (audioPlayToken !== token) return;
      if (audio.paused || audio.currentTime === 0) {
        triggerFallback();
      }
    }, 2800);

    audio.load();
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(triggerFallback);
    }
  };

  playNextChunk();
  return true;
}
