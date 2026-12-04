import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX, ArrowRight, FileText } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY, WELCOME_SCRIPTS, Language } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { ResilientImage } from './ResilientImage';

interface CinematicIntroProps {
  isOpen: boolean;
  onEnter: () => void;
}

export function CinematicIntro({ isOpen, onEnter }: CinematicIntroProps) {
  const { lang, setLang, t } = useLanguage();
  const {
    soundEnabled,
    toggleSound,
    voiceLang,
    setVoiceLang,
    playOnceOnEnter,
  } = useWelcomeAudio();
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleSelectVoiceLang = (next: Language) => {
    setVoiceLang(next);
    setLang(next);
  };

  const handleEnterClick = () => {
    if (soundEnabled) {
      playOnceOnEnter(voiceLang);
    }
    onEnter();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090909] text-[#F8F5EF] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Just A Click Studio Welcome"
        >
          {/* Cinematic Background Photography */}
          <div className="absolute inset-0 overflow-hidden">
            <ResilientImage
              src={STUDIO_MEDIA.heroWedding}
              alt="Cinematic Bengali wedding couple in a candlelit heritage Kolkata courtyard"
              loading="eager"
              className="h-full w-full object-cover object-center animate-ken-burns opacity-60"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#090909]/85 via-[#090909]/55 to-[#090909]/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-1/4 left-1/4 h-[60vh] w-[50vw] rounded-full bg-[#D6B77A]/12 blur-[120px] animate-gold-ambient"
              aria-hidden="true"
            />
          </div>

          {/* Top Bar inside Intro: Voice Language & Sound Control */}
          <div className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
            <p className="text-xs tracking-[0.22em] text-[#D6B77A]/90 uppercase">
              Kolkata · West Bengal
            </p>

            <div className="flex items-center gap-3">
              {/* Welcome Voice Language Selector */}
              <div
                className="flex items-center border border-[#D6B77A]/30 bg-[#090909]/70 backdrop-blur-sm"
                role="group"
                aria-label="Welcome voice language"
              >
                <button
                  type="button"
                  onClick={() => handleSelectVoiceLang('en')}
                  className={`px-3 py-2 text-xs font-medium tracking-wider transition-colors whitespace-nowrap min-h-[40px] ${
                    voiceLang === 'en'
                      ? 'bg-[#D6B77A] text-[#090909]'
                      : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectVoiceLang('bn')}
                  className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                    voiceLang === 'bn'
                      ? 'bg-[#D6B77A] text-[#090909]'
                      : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
                  }`}
                >
                  বাংলা
                </button>
              </div>

              {/* Sound On / Off Control */}
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-2 border border-[#D6B77A]/30 bg-[#090909]/70 px-3.5 py-2 text-xs font-medium text-[#F8F5EF] backdrop-blur-sm transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A] whitespace-nowrap min-h-[40px]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#B9B2A5]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {soundEnabled ? t(UI_COPY.soundOn) : t(UI_COPY.soundOff)}
                </span>
              </button>
            </div>
          </div>

          {/* Center Reveal */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mb-5 text-xs tracking-[0.28em] text-[#D6B77A] uppercase"
            >
              {t(UI_COPY.campaignBadge)}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.25 }}
              className="mb-6 h-px w-24 bg-[#D6B77A]/70"
              aria-hidden="true"
            />

            <motion.h1
              initial={{ opacity: 0, y: 18, letterSpacing: '0.28em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-luxury text-4xl font-medium text-[#F8F5EF] sm:text-6xl md:text-7xl"
            >
              JUST A CLICK
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.65 }}
              className="mt-3 text-xs tracking-[0.32em] text-[#D6B77A]/90 uppercase sm:text-sm"
            >
              Photography &amp; Wedding Studio
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.95 }}
              className="mt-7 font-serif-luxury text-xl italic text-[#F8F5EF]/95 sm:text-2xl"
            >
              &ldquo;{t(UI_COPY.introTagline)}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.2 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                data-dslr-cta="true"
                onClick={handleEnterClick}
                className="group inline-flex items-center gap-3 border border-[#D6B77A] bg-[#D6B77A] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#090909] uppercase transition-all duration-200 hover:bg-[#E6CB96] hover:border-[#E6CB96] min-h-[48px] whitespace-nowrap"
              >
                <span>{t(UI_COPY.enterWebsite)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <p className="text-xs text-[#B9B2A5] max-w-md">
                {soundEnabled
                  ? lang === 'bn'
                    ? 'প্রবেশ করার সাথে সাথে নির্বাচিত ভাষায় স্বাগতম ভয়েস শুরু হবে।'
                    : 'Welcome voice narration begins upon entry when sound is enabled.'
                  : lang === 'bn'
                    ? 'শব্দ বন্ধ আছে — নীরবে প্রবেশ করবেন।'
                    : 'Sound is muted — entering silently.'}
              </p>
            </motion.div>
          </div>

          {/* Bottom Accessible Transcript Alternative */}
          <div className="relative z-10 px-6 pb-6 text-center">
            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs text-[#B9B2A5] hover:text-[#D6B77A] transition-colors py-1.5"
              aria-expanded={showTranscript}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? showTranscript
                    ? 'ভয়েস বার্তা লুকান'
                    : 'স্বাগতম ভয়েস বার্তা পড়ুন'
                  : showTranscript
                    ? 'Hide Welcome Transcript'
                    : 'Read Welcome Narration Text'}
              </span>
            </button>

            {showTranscript && (
              <p className="mx-auto mt-2 max-w-2xl border border-[#D6B77A]/20 bg-[#090909]/85 px-4 py-3 text-xs leading-relaxed text-[#F8F5EF]/90">
                {WELCOME_SCRIPTS[voiceLang]}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
