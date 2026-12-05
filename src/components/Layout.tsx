import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Phone,
  Volume2,
  VolumeX,
  RotateCcw,
  Square,
  FileText,
  X,
} from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { UI_COPY, WELCOME_SCRIPTS } from '../data/studioContent';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';

interface LayoutProps {
  children: React.ReactNode;
  onReplayIntro: () => void;
}

export function Layout({ children, onReplayIntro }: LayoutProps) {
  const location = useLocation();
  const { lang, t } = useLanguage();
  const {
    soundEnabled,
    toggleSound,
    voiceLang,
    setVoiceLang,
    isSpeaking,
    playWelcomeVoice,
    stopWelcomeVoice,
    transcriptOpen,
    setTranscriptOpen,
  } = useWelcomeAudio();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#090909] text-[#F8F5EF]">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <Footer onReplayIntro={onReplayIntro} />

      {/* Accessible Live Transcript Panel when toggled */}
      {transcriptOpen && (
        <aside
          aria-live="polite"
          aria-label="Welcome voice narration transcript"
          className="fixed bottom-16 md:bottom-24 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm border border-[#D6B77A]/35 bg-[#121212]/95 p-5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D6B77A]/15">
            <span className="text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase">
              {lang === 'bn' ? 'স্বাগতম ভয়েস বার্তা' : 'Welcome Narration'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVoiceLang(voiceLang === 'en' ? 'bn' : 'en')}
                className="text-[11px] text-[#F8F5EF]/80 hover:text-[#D6B77A] px-2 py-1 border border-[#D6B77A]/25"
              >
                {voiceLang === 'en' ? 'Switch to বাংলা' : 'Switch to EN'}
              </button>
              <button
                type="button"
                onClick={() => setTranscriptOpen(false)}
                aria-label="Close transcript"
                className="p-1 text-[#B9B2A5] hover:text-[#F8F5EF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#F8F5EF]/90">
            {WELCOME_SCRIPTS[voiceLang]}
          </p>
        </aside>
      )}

      {/* Desktop Floating Controls: Welcome Voice Controls + WhatsApp Concierge */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
        <div className="flex items-center border border-[#D6B77A]/30 bg-[#090909]/90 backdrop-blur-md shadow-xl">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? t(UI_COPY.soundOff) : t(UI_COPY.soundOn)}
            title={soundEnabled ? t(UI_COPY.soundOn) : t(UI_COPY.soundOff)}
            className="inline-flex h-11 w-11 items-center justify-center text-[#F8F5EF] hover:text-[#D6B77A] transition-colors border-r border-[#D6B77A]/15"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#B9B2A5]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              isSpeaking ? stopWelcomeVoice() : playWelcomeVoice(lang)
            }
            aria-label={isSpeaking ? t(UI_COPY.stopVoice) : t(UI_COPY.replayVoice)}
            title={isSpeaking ? t(UI_COPY.stopVoice) : t(UI_COPY.replayVoice)}
            className="inline-flex h-11 items-center gap-2 px-3.5 text-xs text-[#F8F5EF] hover:text-[#D6B77A] transition-colors border-r border-[#D6B77A]/15 whitespace-nowrap"
          >
            {isSpeaking ? (
              <>
                <Square className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                <span>{t(UI_COPY.stopVoice)}</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ভয়েস' : 'Welcome Voice'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTranscriptOpen(!transcriptOpen)}
            aria-label="Toggle welcome narration transcript"
            title={lang === 'bn' ? 'স্বাগতম বার্তা পড়ুন' : 'Read narration transcript'}
            className={`inline-flex h-11 w-10 items-center justify-center transition-colors ${
              transcriptOpen
                ? 'text-[#D6B77A]'
                : 'text-[#B9B2A5] hover:text-[#D6B77A]'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp for 2027 Wedding Booking"
          className="inline-flex h-11 items-center gap-2.5 bg-[#D6B77A] px-4 text-xs font-semibold tracking-[0.14em] text-[#090909] uppercase shadow-xl hover:bg-[#E6CB96] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
        </a>
      </div>

      {/* Mobile Compact Sticky Booking Bar (48px height, adheres to 15% mobile sticky cap) */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 border-t border-[#D6B77A]/25 bg-[#090909]/95 backdrop-blur-md grid grid-cols-2"
        role="region"
        aria-label="Quick Studio Contact"
      >
        <a
          href={STUDIO_INFO.phoneHref}
          className="flex items-center justify-center gap-2 border-r border-[#D6B77A]/20 text-xs font-medium text-[#F8F5EF] active:bg-[#171717]"
        >
          <Phone className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
          <span>{lang === 'bn' ? 'কল করুন' : 'Call Studio'}</span>
        </a>
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#D6B77A] text-xs font-semibold text-[#090909] active:bg-[#E6CB96]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'bn' ? '২০২৭ বুকিং' : 'Book 2027'}</span>
        </a>
      </div>
    </div>
  );
}
