import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, ArrowRight, FileText } from 'lucide-react';
import { UI_COPY, WELCOME_SCRIPTS, Language } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { luxuryDoorAudio } from '../utils/doorAudio';

interface CinematicIntroProps {
  isOpen: boolean;
  onEnter: () => void;
}

type DoorPhase = 'closed' | 'crest' | 'opening';

function JacRoyalCrestEmblem({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const isSmall = size === 'sm';

  return (
    <svg
      viewBox="0 0 220 220"
      className={isSmall ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-48 w-48 sm:h-60 sm:w-60'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`jacGoldMain-${size}`} x1="20" y1="15" x2="200" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="30%" stopColor="#E6CB96" />
          <stop offset="65%" stopColor="#D6B77A" />
          <stop offset="100%" stopColor="#8E7038" />
        </linearGradient>
        <linearGradient id={`jacGoldDark-${size}`} x1="110" y1="20" x2="110" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1711" />
          <stop offset="100%" stopColor="#090909" />
        </linearGradient>
      </defs>

      {/* Outer Royal Crest Circle & Ornate Hairline */}
      <circle
        cx="110"
        cy="115"
        r="86"
        fill={`url(#jacGoldDark-${size})`}
        fillOpacity="0.92"
        stroke={`url(#jacGoldMain-${size})`}
        strokeWidth="2.2"
      />
      <circle
        cx="110"
        cy="115"
        r="77"
        stroke={`url(#jacGoldMain-${size})`}
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* Subtle Diamond Royal Shield Frame */}
      <path
        d="M110 43 L172 115 L110 187 L48 115 Z"
        stroke={`url(#jacGoldMain-${size})`}
        strokeOpacity="0.38"
        strokeWidth="1.1"
      />

      {/* Refined Royal Crown Above the Crest */}
      <path
        d="M84 44 L91 27 L102 36 L110 20 L118 36 L129 27 L136 44 Z"
        fill={`url(#jacGoldMain-${size})`}
      />
      <rect
        x="83"
        y="46"
        width="54"
        height="4"
        rx="2"
        fill={`url(#jacGoldMain-${size})`}
      />
      <circle cx="110" cy="17" r="2.6" fill="#FFF5D6" />
      <circle cx="90" cy="24" r="2" fill="#E6CB96" />
      <circle cx="130" cy="24" r="2" fill="#E6CB96" />

      {/* Left & Right Laurel Filigree Arcs */}
      <path
        d="M42 146 C30 124 30 98 44 76 M178 146 C190 124 190 98 176 76"
        stroke={`url(#jacGoldMain-${size})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M74 176 C94 190 126 190 146 176"
        stroke={`url(#jacGoldMain-${size})`}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />

      {/* Subtle Lens Aperture Marks at Cardinal Points */}
      <line x1="110" y1="54" x2="110" y2="63" stroke={`url(#jacGoldMain-${size})`} strokeWidth="1.2" />
      <line x1="110" y1="167" x2="110" y2="176" stroke={`url(#jacGoldMain-${size})`} strokeWidth="1.2" />
      <line x1="46" y1="115" x2="55" y2="115" stroke={`url(#jacGoldMain-${size})`} strokeWidth="1.2" />
      <line x1="165" y1="115" x2="174" y2="115" stroke={`url(#jacGoldMain-${size})`} strokeWidth="1.2" />

      {/* Center Monogram: JAC */}
      <text
        x="110"
        y="124"
        textAnchor="middle"
        fill={`url(#jacGoldMain-${size})`}
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="44"
        fontWeight="600"
        letterSpacing="6"
      >
        JAC
      </text>

      <text
        x="110"
        y="148"
        textAnchor="middle"
        fill="#E6CB96"
        fillOpacity="0.9"
        fontFamily="Poppins, sans-serif"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="3.4"
      >
        JUST A CLICK
      </text>
    </svg>
  );
}

function DoorLeafArchitecturalPanel({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <div
      className={`luxury-door-leaf ${
        isLeft ? 'luxury-door-left' : 'luxury-door-right'
      } relative h-full w-1/2 overflow-hidden select-none`}
    >
      {/* Subtle Architectural Outer Frame & Center Meeting Seam Trim */}
      <div
        className={`absolute inset-y-4 sm:inset-y-6 ${
          isLeft
            ? 'left-4 sm:left-7 right-2 sm:right-3'
            : 'left-2 sm:left-3 right-4 sm:right-7'
        } border border-[#D6B77A]/35 pointer-events-none`}
      >
        {/* Inner Recessed Double-Bevel Luxury Moulding (Upper & Lower Panels) */}
        <div className="flex h-full flex-col gap-4 sm:gap-6 p-3 sm:p-5">
          {/* Upper Grand Recessed Panel */}
          <div className="relative flex-[1.35] border border-[#D6B77A]/25 bg-gradient-to-b from-[#151412]/80 via-[#0C0C0C]/90 to-[#080808]/95 shadow-[inset_0_2px_24px_rgba(0,0,0,0.85)]">
            <div className="absolute inset-2 sm:inset-3 border border-[#D6B77A]/15" />
            <span className="absolute top-2 left-2 h-3 w-3 border-t border-l border-[#D6B77A]/60" />
            <span className="absolute top-2 right-2 h-3 w-3 border-t border-r border-[#D6B77A]/60" />
            <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-[#D6B77A]/60" />
            <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-[#D6B77A]/60" />
          </div>

          {/* Lower Grand Recessed Panel */}
          <div className="relative flex-1 border border-[#D6B77A]/25 bg-gradient-to-b from-[#11100E]/85 via-[#0A0A0A]/92 to-[#060606]/98 shadow-[inset_0_2px_24px_rgba(0,0,0,0.9)]">
            <div className="absolute inset-2 sm:inset-3 border border-[#D6B77A]/15" />
            <span className="absolute top-2 left-2 h-3 w-3 border-t border-l border-[#D6B77A]/50" />
            <span className="absolute top-2 right-2 h-3 w-3 border-t border-r border-[#D6B77A]/50" />
            <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-[#D6B77A]/50" />
            <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-[#D6B77A]/50" />
          </div>
        </div>
      </div>

      {/* Subtle Warm Top Studio Sconce Light Reflection */}
      <div
        className={`pointer-events-none absolute -top-12 ${
          isLeft ? 'right-0' : 'left-0'
        } h-72 w-72 rounded-full bg-[#D6B77A]/10 blur-[90px]`}
      />

      {/* Precision Center Meeting Astragal Gold Edge */}
      <div
        className={`pointer-events-none absolute top-0 bottom-0 w-px bg-gradient-to-b from-[#D6B77A]/25 via-[#D6B77A]/65 to-[#D6B77A]/25 ${
          isLeft ? 'right-0' : 'left-0'
        }`}
      />

      {/* Sculpted Metallic Champagne-Gold Studio Door Pull Handle */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-5 sm:right-9 md:right-14' : 'left-5 sm:left-9 md:left-14'
        } flex flex-col items-center`}
      >
        <div className="relative flex flex-col items-center justify-between h-32 sm:h-40 w-4 sm:w-5 border border-[#D6B77A]/45 bg-[#12100C]/90 py-3 shadow-[0_12px_28px_rgba(0,0,0,0.85)]">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FFF3D1] via-[#D6B77A] to-[#7C6234] shadow-sm" />
          <span className="luxury-door-handle absolute top-1/2 -translate-y-1/2 h-24 sm:h-28 w-1.5 sm:w-2 rounded-full" />
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FFF3D1] via-[#D6B77A] to-[#7C6234] shadow-sm" />
        </div>
      </div>
    </div>
  );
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

  const [phase, setPhase] = useState<DoorPhase>('closed');
  const [showTranscript, setShowTranscript] = useState(false);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (isOpen) {
      clearScheduledTimers();
      setPhase('closed');
      setShowTranscript(false);
    }
    return () => {
      clearScheduledTimers();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const isTransitioning = phase !== 'closed';
  const isOpening = phase === 'opening';

  const handleSelectVoiceLang = (next: Language) => {
    if (isTransitioning) return;
    setVoiceLang(next);
    setLang(next);
  };

  const handleEnterClick = () => {
    if (isTransitioning) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setShowTranscript(false);

    if (prefersReducedMotion) {
      setPhase('opening');
      if (soundEnabledRef.current) {
        luxuryDoorAudio.play(true);
      }
      const selectedLangAtClick = voiceLang;
      timersRef.current.push(
        window.setTimeout(() => {
          if (soundEnabledRef.current) {
            playOnceOnEnter(selectedLangAtClick, { skipChime: true, force: true });
          }
        }, 420),
        window.setTimeout(() => {
          onEnter();
        }, 540)
      );
      return;
    }

    // Phase 1 (0–720ms): JAC Golden Royal Crest 3D reveal + golden glow at center seam
    setPhase('crest');

    // Synchronized luxury double-door audio begins right as the royal crest unlocks the doors
    const soundTimer = window.setTimeout(() => {
      if (soundEnabledRef.current) {
        luxuryDoorAudio.play(true);
      }
    }, 520);

    // Phase 2 (720–3050ms): Grand double doors swing open outward in opposite directions with golden light leak
    const openDoorsTimer = window.setTimeout(() => {
      setPhase('opening');
    }, 720);

    // Selected English or Bengali welcome voice starts smoothly after door audio tapers (zero overlap)
    const selectedLangAtClick = voiceLang;
    const voiceTimer = window.setTimeout(() => {
      if (soundEnabledRef.current) {
        playOnceOnEnter(selectedLangAtClick, { skipChime: true, force: true });
      }
    }, 2420);

    // Unmount entrance cleanly at ~3.05s (within 2.5–3.5s specification) to reveal live homepage
    const finishTimer = window.setTimeout(() => {
      onEnter();
    }, 3050);

    timersRef.current.push(soundTimer, openDoorsTimer, voiceTimer, finishTimer);
  };

  return (
    <div
      className={`luxury-door-stage fixed inset-0 z-50 overflow-hidden text-[#F8F5EF] ${
        isOpening ? 'is-opening pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Just A Click Studio Grand Entrance"
    >
      {/* Subtle Reveal Veil Over the Real Homepage Behind the Doors */}
      <div
        className="luxury-door-backdrop-veil pointer-events-none absolute inset-0 bg-[#090909]"
        aria-hidden="true"
      />

      {/* Golden Light Leaking Vertically Through the Center Seam as Doors Part */}
      {isOpening && (
        <div
          aria-hidden="true"
          className="luxury-door-light-leak pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 w-[55vw] max-w-[640px]"
        />
      )}

      {/* Left & Right Full-Height 3D Luxury Entrance Doors Meeting Perfectly at Center */}
      <div
        className="luxury-door-perspective absolute inset-0 z-20 flex h-full w-full"
        aria-hidden="true"
      >
        <DoorLeafArchitecturalPanel side="left" />
        <DoorLeafArchitecturalPanel side="right" />
      </div>

      {/* Subtle Closed-State Center Seam Ambient Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D6B77A]/70 to-transparent transition-opacity duration-300 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Centerpiece JAC Golden Royal Crest 3D Reveal on Enter Click */}
      {isTransitioning && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
        >
          <div className="jac-crest-aura absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full blur-2xl" />
          <div className="jac-crest-reveal relative">
            <JacRoyalCrestEmblem size="lg" />
          </div>
        </div>
      )}

      {/* Foreground Entrance Content (Fades Cleanly as the Royal Crest Illuminates & Doors Swing Open) */}
      <div
        className={`relative z-30 flex h-full flex-col justify-between transition-all duration-500 ease-out ${
          isTransitioning
            ? 'opacity-0 scale-95 pointer-events-none'
            : 'opacity-100 scale-100'
        }`}
      >
        {/* Top Bar: Location, Language Switcher (EN | বাংলা) & Sound ON/OFF Control */}
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <p className="text-xs tracking-[0.22em] text-[#D6B77A]/90 uppercase">
            Kolkata · West Bengal
          </p>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center border border-[#D6B77A]/35 bg-[#090909]/80 backdrop-blur-sm"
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

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-2 border border-[#D6B77A]/35 bg-[#090909]/80 px-3.5 py-2 text-xs font-medium text-[#F8F5EF] backdrop-blur-sm transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A] whitespace-nowrap min-h-[40px]"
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

        {/* Center Luxury Medallion Branding with Royal Crest & Prominent ENTER WEBSITE Button */}
        <div className="mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
          <div className="border border-[#D6B77A]/35 bg-[#090909]/88 px-7 py-8 sm:px-14 sm:py-10 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.88)]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-3 flex justify-center drop-shadow-[0_0_20px_rgba(214,183,122,0.3)]"
            >
              <JacRoyalCrestEmblem size="sm" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-3 text-[11px] sm:text-xs tracking-[0.28em] text-[#D6B77A] uppercase"
            >
              {t(UI_COPY.campaignBadge)}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mx-auto mb-4 h-px w-24 bg-[#D6B77A]/70"
              aria-hidden="true"
            />

            <motion.h1
              initial={{ opacity: 0, y: 14, letterSpacing: '0.26em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
              transition={{ duration: 1.05, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-luxury text-3xl font-medium text-[#F8F5EF] sm:text-5xl md:text-6xl"
            >
              JUST A CLICK
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="mt-2 text-[11px] tracking-[0.3em] text-[#D6B77A]/90 uppercase sm:text-xs"
            >
              Photography &amp; Wedding Studio
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.78 }}
              className="mt-5 font-serif-luxury text-lg italic text-[#F8F5EF]/95 sm:text-2xl"
            >
              &ldquo;{t(UI_COPY.introTagline)}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.0 }}
              className="mt-7 flex flex-col items-center gap-3.5"
            >
              <button
                type="button"
                data-dslr-cta="true"
                data-dslr-skip-shutter="true"
                onClick={handleEnterClick}
                className="group inline-flex items-center gap-3 border border-[#D6B77A] bg-[#D6B77A] px-8 sm:px-10 py-4 text-xs font-semibold tracking-[0.22em] text-[#090909] uppercase shadow-[0_0_28px_rgba(214,183,122,0.28)] transition-all duration-200 hover:bg-[#E6CB96] hover:border-[#E6CB96] hover:shadow-[0_0_36px_rgba(214,183,122,0.45)] min-h-[50px] whitespace-nowrap"
              >
                <span>{t(UI_COPY.enterWebsite)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <p className="text-xs text-[#B9B2A5] max-w-sm">
                {soundEnabled
                  ? lang === 'bn'
                    ? 'প্রবেশ করার সাথে সাথে রাজকীয় ক্রেস্ট উজ্জ্বল হয়ে স্টুডিওর দরজা খুলে যাবে এবং স্বাগতম ভয়েস শুরু হবে।'
                    : 'Enter to illuminate the JAC crest, open the studio doors, and hear our welcome voice.'
                  : lang === 'bn'
                    ? 'শব্দ বন্ধ আছে — নীরবে স্টুডিওর দরজা খুলবে।'
                    : 'Sound is muted — opening studio doors silently.'}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Accessible Transcript Alternative */}
        <div className="px-6 pb-6 text-center">
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="inline-flex items-center gap-1.5 bg-[#090909]/70 px-3 py-1.5 text-xs text-[#B9B2A5] hover:text-[#D6B77A] transition-colors backdrop-blur-sm"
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
            <p className="mx-auto mt-2 max-w-2xl border border-[#D6B77A]/25 bg-[#090909]/92 px-4 py-3 text-xs leading-relaxed text-[#F8F5EF]/90 backdrop-blur-md">
              {WELCOME_SCRIPTS[voiceLang]}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
