import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX, RotateCcw, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { STUDIO_LOGO_URL } from '../data/media';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const {
    soundEnabled,
    toggleSound,
    voiceLang,
    setVoiceLang,
    isSpeaking,
    playWelcomeVoice,
    stopWelcomeVoice,
  } = useWelcomeAudio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLangSwitch = (next: 'en' | 'bn') => {
    setLang(next);
    setVoiceLang(next);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#090909]/92 backdrop-blur-md border-b border-[#D6B77A]/15'
          : 'bg-gradient-to-b from-[#090909]/85 to-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle Champagne-Gold Light Sweep Across Navbar (Pointer-Events-None, Zero Layout Shift) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="navbar-gold-sweep-beam absolute inset-y-0 left-0 w-44 sm:w-64" />
        <div className="navbar-gold-edge-beam absolute bottom-0 left-0 h-px w-48 sm:w-72" />
      </div>

      <div className="relative z-10 mx-auto flex h-14 md:h-20 max-w-7xl items-center justify-between gap-3 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Studio Logo + Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 sm:gap-3 font-serif-luxury text-base sm:text-xl font-medium tracking-[0.16em] sm:tracking-[0.18em] text-[#F8F5EF] hover:text-[#D6B77A] transition-colors whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#D6B77A]/60 bg-[#FAF9F6] shadow-[0_2px_12px_rgba(214,183,122,0.22)]">
            <img
              src={STUDIO_LOGO_URL}
              alt="Just A Click Photography & Wedding Studio logo"
              className="h-full w-full object-contain scale-[1.45]"
            />
          </span>
          <span>JUST A CLICK</span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en' ? 'tracking-[0.14em]' : 'tracking-normal text-[13px]'
                } ${
                  active
                    ? 'text-[#D6B77A]'
                    : 'text-[#F8F5EF]/85 hover:text-[#D6B77A]'
                }`}
              >
                {t(item.label)}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#D6B77A]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle (EN | বাংলা) + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="flex items-center border border-[#D6B77A]/35 bg-[#090909]/70"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => handleLangSwitch('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 text-[11px] font-medium tracking-wider transition-colors whitespace-nowrap min-h-[36px] ${
                lang === 'en'
                  ? 'bg-[#D6B77A] text-[#090909]'
                  : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangSwitch('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                lang === 'bn'
                  ? 'bg-[#D6B77A] text-[#090909]'
                  : 'text-[#F8F5EF]/80 hover:text-[#F8F5EF]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center h-10 w-10 border border-[#D6B77A]/30 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Luxury Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D6B77A]/15 bg-[#090909]/98 backdrop-blur-lg">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col px-6 py-6"
          >
            <div className="flex flex-col divide-y divide-[#D6B77A]/10">
              {NAV_ITEMS.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`py-3.5 text-sm font-medium transition-colors ${
                      lang === 'en' ? 'tracking-[0.16em]' : ''
                    } ${active ? 'text-[#D6B77A]' : 'text-[#F8F5EF] hover:text-[#D6B77A]'}`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Voice & Sound Controls */}
            <div className="mt-6 pt-6 border-t border-[#D6B77A]/15 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-2 border border-[#D6B77A]/30 px-4 py-2.5 text-xs text-[#F8F5EF] min-h-[44px]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#B9B2A5]" aria-hidden="true" />
                )}
                <span>{soundEnabled ? t(UI_COPY.soundOn) : t(UI_COPY.soundOff)}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  isSpeaking ? stopWelcomeVoice() : playWelcomeVoice(voiceLang)
                }
                className="inline-flex items-center gap-2 border border-[#D6B77A]/30 px-4 py-2.5 text-xs text-[#D6B77A] min-h-[44px]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isSpeaking ? t(UI_COPY.stopVoice) : t(UI_COPY.replayVoice)}
                </span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#090909] uppercase min-h-[48px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.book2027Cta)}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
