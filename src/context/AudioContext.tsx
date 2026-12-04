import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Language, WELCOME_SCRIPTS } from '../data/studioContent';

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
    return (
      voices.find((v) => v.lang.toLowerCase() === 'bn-in') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('bn')) ||
      voices.find((v) => v.name.toLowerCase().includes('bengali')) ||
      voices.find((v) => v.name.toLowerCase().includes('bangla')) ||
      voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
      voices[0] ||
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

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    try {
      const saved = window.sessionStorage.getItem(SOUND_SESSION_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [voiceLang, setVoiceLang] = useState<Language>('en');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [hasPlayedWelcome, setHasPlayedWelcome] = useState<boolean>(false);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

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
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    setIsSpeaking(false);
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
      const chosenLang = overrideLang ?? voiceLang;
      setHasPlayedWelcome(true);
      setSoundEnabledState(true);

      if (!options?.skipChime) {
        playSoftOpeningChime();
      }

      if (!speechSupported) {
        setTranscriptOpen(true);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const voices =
          voicesRef.current.length > 0
            ? voicesRef.current
            : window.speechSynthesis.getVoices();
        voicesRef.current = voices;

        const utterance = new SpeechSynthesisUtterance(WELCOME_SCRIPTS[chosenLang]);
        const matchedVoice = selectBestVoice(voices, chosenLang);

        if (matchedVoice) {
          utterance.voice = matchedVoice;
          utterance.lang = matchedVoice.lang;
        } else {
          utterance.lang = chosenLang === 'bn' ? 'bn-IN' : 'en-IN';
        }

        utterance.rate = chosenLang === 'bn' ? 0.92 : 0.94;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
        setTranscriptOpen(true);
      }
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
