import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MessageCircle,
  ArrowRight,
  Volume2,
  VolumeX,
  RotateCcw,
  Square,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { ResilientImage } from '../components/ResilientImage';
import { AboutSection } from '../components/AboutSection';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { CinematicFilmsShowcase } from '../components/CinematicFilmsShowcase';
import { Booking2027Banner } from '../components/Booking2027Banner';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { PackagesShowcase } from '../components/PackagesShowcase';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const { lang, t } = useLanguage();
  const {
    soundEnabled,
    toggleSound,
    isSpeaking,
    playWelcomeVoice,
    stopWelcomeVoice,
  } = useWelcomeAudio();
  const [cinematicMotion, setCinematicMotion] = useState(true);

  return (
    <div>
      {/* SECTION 1: HERO SECTION */}
      <section
        aria-label="Hero"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#090909] pt-20"
      >
        {/* Full-Width Indian Bengali Wedding Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <ResilientImage
            src={STUDIO_MEDIA.heroWedding}
            fallbackSrc={STUDIO_MEDIA.heroWeddingFallback}
            alt="Bengali wedding reception couple smiling beneath cascading golden fairy lights reflecting over water"
            loading="eager"
            fetchPriority="high"
            className={`h-full w-full object-cover object-[50%_25%] ${
              cinematicMotion ? 'animate-ken-burns' : ''
            }`}
          />
          {/* Measured dark contrast scrim ensuring WCAG AA legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#090909]/92 via-[#090909]/65 to-[#090909]/55"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/55"
            aria-hidden="true"
          />
          {/* Subtle Champagne Gold Ambient Light */}
          <div
            className="pointer-events-none absolute top-1/4 right-1/4 h-[45vh] w-[40vw] rounded-full bg-[#D6B77A]/12 blur-[130px] animate-gold-ambient"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            {/* Unboxed Campaign Kicker (Zero-Pill Discipline) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-10 bg-[#D6B77A]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.26em] text-[#D6B77A] uppercase">
                {t(UI_COPY.campaignBadge)}
              </span>
            </motion.div>

            {/* Hero Display Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-luxury text-4xl font-medium leading-[1.12] text-[#F8F5EF] sm:text-6xl lg:text-[4.25rem]"
            >
              {t(UI_COPY.heroHeading)}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F8F5EF]/85"
            >
              {t(UI_COPY.heroSubtitle)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-2 font-serif-luxury text-sm sm:text-base italic text-[#D6B77A]/95"
            >
              {t(UI_COPY.brandTaglineMain)}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
                target="_blank"
                rel="noopener noreferrer"
                data-dslr-cta="true"
                className="inline-flex items-center justify-center gap-2.5 bg-[#D6B77A] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[50px] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.book2027Cta)}</span>
              </a>

              <Link
                to="/portfolio"
                data-dslr-cta="true"
                className="group inline-flex items-center justify-center gap-2.5 border border-[#F8F5EF]/40 bg-[#090909]/45 px-8 py-4 text-xs font-medium tracking-[0.18em] text-[#F8F5EF] uppercase backdrop-blur-sm hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[50px] whitespace-nowrap"
              >
                <span>{t(UI_COPY.exploreWorkCta)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            {/* Subtle Studio Controls Row: Welcome Voice Replay + Motion Backdrop Mode */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-12 pt-6 border-t border-[#F8F5EF]/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#B9B2A5]"
            >
              <button
                type="button"
                onClick={() =>
                  isSpeaking ? stopWelcomeVoice() : playWelcomeVoice(lang)
                }
                className="inline-flex items-center gap-2 text-[#D6B77A] hover:text-[#E6CB96] transition-colors py-1"
              >
                {isSpeaking ? (
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {isSpeaking ? t(UI_COPY.stopVoice) : t(UI_COPY.replayVoice)}
                </span>
              </button>

              <span aria-hidden="true" className="text-[#D6B77A]/35">
                ·
              </span>

              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-2 hover:text-[#F8F5EF] transition-colors py-1"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{soundEnabled ? t(UI_COPY.soundOn) : t(UI_COPY.soundOff)}</span>
              </button>

              <span aria-hidden="true" className="text-[#D6B77A]/35 hidden sm:inline">
                ·
              </span>

              <button
                type="button"
                onClick={() => setCinematicMotion((prev) => !prev)}
                className="hidden sm:inline-flex items-center gap-2 hover:text-[#F8F5EF] transition-colors py-1"
              >
                {cinematicMotion ? (
                  <Film className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                ) : (
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {cinematicMotion
                    ? lang === 'bn'
                      ? 'সিনেম্যাটিক মোশন: চালু'
                      : 'Ambient Motion: On'
                    : lang === 'bn'
                      ? 'স্থির ফটোগ্রাফ মোড'
                      : 'Still Image Mode'}
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT JUST A CLICK */}
      <AboutSection showReadMore />

      {/* SECTION 3: OUR PHOTOGRAPHY SERVICES (ALL 18) */}
      <ServicesShowcase compactHome />

      {/* SECTION 4: FEATURED WEDDING PORTFOLIO (ALL 8 CATEGORIES + LIGHTBOX) */}
      <PortfolioGallery />

      {/* SECTION 5: CINEMATIC WEDDING FILMS */}
      <CinematicFilmsShowcase />

      {/* SECTION 6: 2027 WEDDING PRE-BOOKING */}
      <Booking2027Banner />

      {/* SECTION 7: WHY CHOOSE JUST A CLICK */}
      <WhyChooseSection />

      {/* SECTION 8: PACKAGES */}
      <PackagesShowcase />

      {/* SECTION 9: BOOKING ENQUIRY FORM */}
      <BookingEnquiryForm />

      {/* SECTION 10: TESTIMONIALS (EDITABLE PLACEHOLDERS) */}
      <TestimonialsSection />

      {/* SECTION 11: FAQ */}
      <FaqAccordion />

      {/* SECTION 12: CONTACT */}
      <ContactSection />
    </div>
  );
}
