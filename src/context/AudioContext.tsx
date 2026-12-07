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
  transcriptOpen: boolean;
  setTranscriptOpen: (open: boolean) => void;
  voiceNotice: string | null;
  primeWelcomeVoice: () => void;
  playWelcomeVoice: (overrideLang?: Language, options?: { skipChime?: boolean }) => void;
  stopWelcomeVoice: () => void;
  playOnceOnEnter: (
    overrideLang?: Language,
    options?: { skipChime?: boolean; force?: boolean }
  ) => void;
}

const SOUND_SESSION_KEY = 'jac_sound_enabled';
const VoiceAudioContext = createContext<AudioContextValue | undefined>(undefined);

function playSoftOpeningChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [293.66, 369.99, 440.0, 587.33]; // Warm D major resonance

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.035, now + idx * 0.14 + 0.12);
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

function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: Language
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (targetLang === 'bn') {
    // Strictly select ONLY genuine Bengali voices — NEVER fall back to English voices
    return (
      voices.find(
        (v) =>
          v.lang.toLowerCase() === 'bn-in' &&
          (v.name.toLowerCase().includes('google') ||
            v.name.toLowerCase().includes('natural') ||
            v.name.toLowerCase().includes('tanishaa') ||
            v.name.toLowerCase().includes('bashkar'))
      ) ||
      voices.find((v) => v.lang.toLowerCase() === 'bn-in') ||
      voices.find((v) => v.lang.toLowerCase() === 'bn-bd') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('bn')) ||
      voices.find((v) => {
        const name = v.name.toLowerCase();
        return (
          name.includes('bengali') ||
          name.includes('bangla') ||
          name.includes('বাংলা') ||
          name.includes('tanishaa') ||
          name.includes('bashkar') ||
          name.includes('nabanita') ||
          name.includes('pradeep')
        );
      }) ||
      null
    );
  }

  return (
    voices.find(
      (v) =>
        v.lang.toLowerCase() === 'en-in' &&
        (v.name.toLowerCase().includes('natural') ||
          v.name.toLowerCase().includes('google') ||
          v.name.toLowerCase().includes('heera') ||
          v.name.toLowerCase().includes('neerja') ||
          v.name.toLowerCase().includes('rishi'))
    ) ||
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith('en-gb') &&
        v.name.toLowerCase().includes('google')
    ) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    voices[0] ||
    null
  );
}

function loadAvailableVoices(timeoutMs = 450): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve([]);
      return;
    }

    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged);
      window.clearTimeout(timer);
      resolve(window.speechSynthesis.getVoices());
    };

    const onVoicesChanged = () => {
      if (window.speechSynthesis.getVoices().length > 0) {
        finish();
      }
    };

    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged);
    const timer = window.setTimeout(finish, timeoutMs);
  });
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
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playbackTokenRef = useRef<number>(0);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Single source of truth: voiceLang is always synchronized with site language (lang)
  const voiceLang: Language = lang;
  const setVoiceLang = useCallback(
    (next: Language) => {
      setLang(next);
      setVoiceNotice(null);
    },
    [setLang]
  );

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SOUND_SESSION_KEY, String(soundEnabled));
    } catch {
      // Ignore storage access restrictions
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (!speechSupported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [speechSupported]);

  const stopWelcomeVoice = useCallback(() => {
    playbackTokenRef.current += 1;
    utteranceRef.current = null;
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  // Synchronously warm up speech synthesis during user click gesture (helps mobile/Safari)
  const primeWelcomeVoice = useCallback(() => {
    if (!speechSupported) return;
    try {
      voicesRef.current = window.speechSynthesis.getVoices();
      window.speechSynthesis.resume();
    } catch {
      // Ignore browser quirks
    }
  }, [speechSupported]);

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

  const playWelcomeVoice = useCallback(
    (overrideLang?: Language, options?: { skipChime?: boolean }) => {
      const chosenLang: Language = overrideLang ?? voiceLang;
      const token = ++playbackTokenRef.current;

      setHasPlayedWelcome(true);
      setSoundEnabledState(true);
      setVoiceNotice(null);

      if (!options?.skipChime) {
        playSoftOpeningChime();
      }

      if (!speechSupported) {
        setTranscriptOpen(true);
        return;
      }

      const startSpeaking = async () => {
        try {
          window.speechSynthesis.cancel();
          const voices =
            voicesRef.current.length > 0
              ? voicesRef.current
              : await loadAvailableVoices(450);

          if (token !== playbackTokenRef.current) return;
          voicesRef.current = voices;

          const matchedVoice = selectBestVoice(voices, chosenLang);

          // If Bengali is selected and the browser reports installed voices with ZERO Bengali voices,
          // do NOT assign an English voice. Attempt native bn-IN first only if OS supports it, and if
          // no Bengali voice exists or playback fails silently, open the Bengali welcome text panel cleanly.
          const utterance = new SpeechSynthesisUtterance(
            WELCOME_SCRIPTS[chosenLang]
          );
          utteranceRef.current = utterance;

          if (matchedVoice) {
            utterance.voice = matchedVoice;
            utterance.lang = matchedVoice.lang;
          } else {
            utterance.lang = chosenLang === 'bn' ? 'bn-IN' : 'en-IN';
          }

          utterance.rate = chosenLang === 'bn' ? 0.92 : 0.94;
          utterance.pitch = 1.0;
          utterance.volume = 1.0;

          let startedAt = 0;

          utterance.onstart = () => {
            if (token !== playbackTokenRef.current) return;
            startedAt = performance.now();
            setIsSpeaking(true);
          };

          utterance.onend = () => {
            if (token !== playbackTokenRef.current) return;
            setIsSpeaking(false);
            utteranceRef.current = null;

            // Detect silent/instant drop when OS lacks a Bengali TTS voice pack
            const durationMs = startedAt > 0 ? performance.now() - startedAt : 0;
            if (chosenLang === 'bn' && !matchedVoice && durationMs < 400) {
              setVoiceNotice(
                'এই ব্রাউজারে বাংলা ভয়েস প্যাক ইনস্টল নেই — নিচে বাংলা স্বাগতম বার্তা দেখানো হলো।'
              );
              setTranscriptOpen(true);
            }
          };

          utterance.onerror = () => {
            if (token !== playbackTokenRef.current) return;
            setIsSpeaking(false);
            utteranceRef.current = null;
            if (chosenLang === 'bn') {
              setVoiceNotice(
                'এই ব্রাউজারে বাংলা ভয়েস প্যাক উপলব্ধ নেই — নিচে বাংলা স্বাগতম বার্তা দেখানো হলো।'
              );
              setTranscriptOpen(true);
            }
          };

          setIsSpeaking(true);
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(utterance);

          // Safety check: if browser lacks a Bengali voice and never fires onstart/onerror
          if (chosenLang === 'bn' && !matchedVoice) {
            window.setTimeout(() => {
              if (token !== playbackTokenRef.current) return;
              if (startedAt === 0 && !window.speechSynthesis.speaking) {
                setIsSpeaking(false);
                setVoiceNotice(
                  'এই ডিভাইসে বাংলা ভয়েস সাপোর্ট নেই — নিচে বাংলা স্বাগতম বার্তা পড়তে পারেন।'
                );
                setTranscriptOpen(true);
              }
            }, 900);
          }
        } catch {
          if (token !== playbackTokenRef.current) return;
          setIsSpeaking(false);
          setTranscriptOpen(true);
        }
      };

      void startSpeaking();
    },
    [speechSupported, voiceLang]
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
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore unmount cleanup errors
        }
      }
    };
  }, [speechSupported]);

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
        transcriptOpen,
        setTranscriptOpen,
        voiceNotice,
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
