import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Language, WELCOME_SCRIPTS } from '../data/studioContent';
import { useLanguage } from './LanguageContext';

interface AudioContextValue {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  voiceLang: Language;
  setVoiceLang: (lang: Language) => void;
  isSpeaking: boolean;
  hasPlayedWelcome: boolean;
  speechSupported: boolean;
  primeWelcomeVoice: (targetLang?: Language) => void;
  playWelcomeVoice: (
    overrideLang?: Language,
    options?: { skipChime?: boolean }
  ) => void;
  stopWelcomeVoice: () => void;
  playOnceOnEnter: (
    overrideLang?: Language,
    options?: { skipChime?: boolean; force?: boolean }
  ) => void;
}

const SOUND_SESSION_KEY = 'jac_sound_enabled';
const VoiceAudioContext = createContext<AudioContextValue | undefined>(undefined);

function getVoiceAudioUrl(targetLang: Language): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return `${base}/audio/welcome-${targetLang}.mp3`;
}

function playSoftOpeningChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [293.66, 369.99, 440.0, 587.33];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.032, now + idx * 0.14 + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 1.9);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 3200);
  } catch {
    // Graceful no-op if Web Audio is unavailable
  }
}

function selectSpeechFallbackVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: Language
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (targetLang === 'bn') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'bn-in') ||
      voices.find((v) => v.lang.toLowerCase() === 'bn-bd') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('bn')) ||
      voices.find((v) => {
        const n = v.name.toLowerCase();
        return n.includes('bengali') || n.includes('bangla') || n.includes('বাংলা');
      }) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    voices[0] ||
    null
  );
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const { lang, setLang } = useLanguage();

  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    try {
      const saved = window.sessionStorage.getItem(SOUND_SESSION_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [hasPlayedWelcome, setHasPlayedWelcome] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activePlaybackRef = useRef<boolean>(false);
  const playbackTokenRef = useRef<number>(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speechSupported =
    typeof window !== 'undefined' &&
    (typeof Audio !== 'undefined' || 'speechSynthesis' in window);

  // Lazily create a single reusable HTMLAudioElement so gesture-unlock persists across timers
  const getAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      el.setAttribute('playsinline', 'true');
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  // Preload current language audio silently when mounted or when language switches
  useEffect(() => {
    const el = getAudioElement();
    if (!el || activePlaybackRef.current) return;
    const nextUrl = getVoiceAudioUrl(lang);
    if (!el.src.endsWith(nextUrl)) {
      el.src = nextUrl;
      el.load();
    }
  }, [lang, getAudioElement]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SOUND_SESSION_KEY, String(soundEnabled));
    } catch {
      // Ignore storage access restrictions
    }
  }, [soundEnabled]);

  const stopWelcomeVoice = useCallback(() => {
    playbackTokenRef.current += 1;
    activePlaybackRef.current = false;

    const el = audioRef.current;
    if (el) {
      try {
        el.onended = null;
        el.onerror = null;
        el.onplaying = null;
        el.pause();
        el.currentTime = 0;
        el.muted = false;
      } catch {
        // Ignore media reset errors
      }
    }

    utteranceRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }

    setIsSpeaking(false);
  }, []);

  // Single source of truth: voiceLang always mirrors site language
  const voiceLang: Language = lang;
  const setVoiceLang = useCallback(
    (next: Language) => {
      if (next !== lang && activePlaybackRef.current) {
        stopWelcomeVoice();
      }
      setLang(next);
    },
    [lang, setLang, stopWelcomeVoice]
  );

  // Unlock HTMLAudioElement synchronously inside a user click gesture (critical for mobile/Safari)
  const primeWelcomeVoice = useCallback(
    (targetLang?: Language) => {
      const el = getAudioElement();
      if (!el) return;
      const chosenLang = targetLang ?? lang;
      const targetUrl = getVoiceAudioUrl(chosenLang);

      try {
        if (!el.src.endsWith(targetUrl)) {
          el.src = targetUrl;
        }
        el.muted = true;
        el.volume = 1.0;
        if (el.readyState > 0) {
          el.currentTime = 0;
        }
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (!activePlaybackRef.current) {
                el.pause();
                el.currentTime = 0;
                el.muted = false;
              }
            })
            .catch(() => {
              el.muted = false;
            });
        }
      } catch {
        el.muted = false;
      }
    },
    [getAudioElement, lang]
  );

  const setSoundEnabled = useCallback(
    (enabled: boolean) => {
      setSoundEnabledState(enabled);
      if (!enabled) {
        stopWelcomeVoice();
      }
    },
    [stopWelcomeVoice]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      if (!next) {
        stopWelcomeVoice();
      }
      return next;
    });
  }, [stopWelcomeVoice]);

  const speakWithWebSpeechFallback = useCallback(
    (chosenLang: Language, token: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsSpeaking(false);
        activePlaybackRef.current = false;
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const voices = window.speechSynthesis.getVoices();
        const matched = selectSpeechFallbackVoice(voices, chosenLang);
        const utterance = new SpeechSynthesisUtterance(WELCOME_SCRIPTS[chosenLang]);
        utteranceRef.current = utterance;

        if (matched) {
          utterance.voice = matched;
          utterance.lang = matched.lang;
        } else {
          utterance.lang = chosenLang === 'bn' ? 'bn-IN' : 'en-IN';
        }
        utterance.rate = 0.94;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => {
          if (token !== playbackTokenRef.current) return;
          setIsSpeaking(true);
        };
        utterance.onend = () => {
          if (token !== playbackTokenRef.current) return;
          activePlaybackRef.current = false;
          utteranceRef.current = null;
          setIsSpeaking(false);
        };
        utterance.onerror = () => {
          if (token !== playbackTokenRef.current) return;
          activePlaybackRef.current = false;
          utteranceRef.current = null;
          setIsSpeaking(false);
        };

        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      } catch {
        activePlaybackRef.current = false;
        setIsSpeaking(false);
      }
    },
    []
  );

  const playWelcomeVoice = useCallback(
    (overrideLang?: Language, options?: { skipChime?: boolean }) => {
      const chosenLang: Language = overrideLang ?? voiceLang;

      stopWelcomeVoice();
      const token = playbackTokenRef.current;
      activePlaybackRef.current = true;
      setHasPlayedWelcome(true);
      setSoundEnabledState(true);

      if (!options?.skipChime) {
        playSoftOpeningChime();
      }

      const el = getAudioElement();
      if (!el) {
        speakWithWebSpeechFallback(chosenLang, token);
        return;
      }

      const targetUrl = getVoiceAudioUrl(chosenLang);

      try {
        if (!el.src.endsWith(targetUrl)) {
          el.src = targetUrl;
        }
        el.muted = false;
        el.volume = 1.0;
        if (el.readyState > 0) {
          el.currentTime = 0;
        }

        el.onplaying = () => {
          if (token !== playbackTokenRef.current) return;
          setIsSpeaking(true);
        };

        el.onended = () => {
          if (token !== playbackTokenRef.current) return;
          activePlaybackRef.current = false;
          setIsSpeaking(false);
        };

        el.onerror = () => {
          if (token !== playbackTokenRef.current) return;
          speakWithWebSpeechFallback(chosenLang, token);
        };

        setIsSpeaking(true);
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (token !== playbackTokenRef.current) return;
            speakWithWebSpeechFallback(chosenLang, token);
          });
        }
      } catch {
        speakWithWebSpeechFallback(chosenLang, token);
      }
    },
    [getAudioElement, speakWithWebSpeechFallback, stopWelcomeVoice, voiceLang]
  );

  const playOnceOnEnter = useCallback(
    (
      overrideLang?: Language,
      options?: { skipChime?: boolean; force?: boolean }
    ) => {
      if (!soundEnabled) return;
      if (hasPlayedWelcome && !options?.force) return;
      playWelcomeVoice(overrideLang, { skipChime: options?.skipChime });
    },
    [hasPlayedWelcome, playWelcomeVoice, soundEnabled]
  );

  useEffect(() => {
    return () => {
      stopWelcomeVoice();
    };
  }, [stopWelcomeVoice]);

  return (
    <VoiceAudioContext.Provider
      value={{
        soundEnabled,
        setSoundEnabled,
        toggleSound,
        voiceLang,
        setVoiceLang,
        isSpeaking,
        hasPlayedWelcome,
        speechSupported,
        primeWelcomeVoice,
        playWelcomeVoice,
        stopWelcomeVoice,
        playOnceOnEnter,
      }}
    >
      {children}
    </VoiceAudioContext.Provider>
  );
}

export function useWelcomeAudio(): AudioContextValue {
  const ctx = useContext(VoiceAudioContext);
  if (!ctx) {
    throw new Error('useWelcomeAudio must be used within an AudioProvider');
  }
  return ctx;
}
