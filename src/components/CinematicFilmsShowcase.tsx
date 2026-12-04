import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, X, MessageCircle, Film, SkipForward } from 'lucide-react';
import { WEDDING_FILMS, FilmItem, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface CinematicFilmsShowcaseProps {
  showHeader?: boolean;
}

export function CinematicFilmsShowcase({
  showHeader = true,
}: CinematicFilmsShowcaseProps) {
  const { lang, t } = useLanguage();
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!activeFilm) return;
    setFrameIndex(0);
    setIsPlaying(true);
  }, [activeFilm]);

  useEffect(() => {
    if (!activeFilm || !isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % activeFilm.frames.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [activeFilm, isPlaying]);

  useEffect(() => {
    if (!activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFilm(null);
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFilm]);

  const featuredFilm = WEDDING_FILMS[0];
  const secondaryFilms = WEDDING_FILMS.slice(1);

  return (
    <section className="py-20 sm:py-28 bg-[#090909]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              kicker={t(UI_COPY.filmsKicker)}
              heading={t(UI_COPY.filmsHeading)}
              subtitle={
                lang === 'bn'
                  ? 'ওয়েডিং হাইলাইটস, সিনেম্যাটিক ওয়েডিং ফিল্ম, প্রি-ওয়েডিং ফিল্ম, কাপল স্টোরিজ ও টিজার—প্রতিটি চলচ্চিত্র আপনার ভালোবাসার সুরে গাঁথা।'
                  : 'Wedding Highlights, Cinematic Wedding Films, Pre-Wedding Films, Couple Stories, and Wedding Teasers crafted to let you hear and feel your wedding day again.'
              }
            />
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.filmsEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#D6B77A]/50 px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap self-start lg:self-end min-h-[44px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'স্টুডিও ফিল্ম শোরিল দেখুন'
                  : 'Request Studio Showreels'}
              </span>
            </a>
          </div>
        )}

        {/* Featured Widescreen Film Card */}
        <div className="mt-12">
          <div className="group relative overflow-hidden border border-[#D6B77A]/20 bg-[#141414]">
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              <ResilientImage
                src={featuredFilm.poster}
                alt={t(featuredFilm.title)}
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/40 to-[#090909]/25"
                aria-hidden="true"
              />

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  data-dslr-cta="true"
                  onClick={() => setActiveFilm(featuredFilm)}
                  aria-label={`Play visual reel preview for ${t(featuredFilm.title)}`}
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D6B77A] bg-[#090909]/65 text-[#D6B77A] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#D6B77A] hover:text-[#090909]"
                >
                  <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D6B77A]">
                  <span>{t(featuredFilm.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#F8F5EF]/80">
                    {featuredFilm.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B9B2A5]">
                    {lang === 'bn'
                      ? 'ভিজ্যুয়াল কনসেপ্ট প্রিভিউ'
                      : 'Visual Storyboard Preview'}
                  </span>
                </div>
                <h3 className="mt-2 font-serif-luxury text-2xl sm:text-3xl font-medium text-[#F8F5EF]">
                  {t(featuredFilm.title)}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#B9B2A5] hidden sm:block">
                  {t(featuredFilm.description)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Secondary Film Showcases */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryFilms.map((film) => (
            <article
              key={film.id}
              className="group flex flex-col border border-[#D6B77A]/15 bg-[#121212] transition-colors hover:border-[#D6B77A]/45"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#171717]">
                <ResilientImage
                  src={film.poster}
                  alt={t(film.title)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/30 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  data-dslr-cta="true"
                  onClick={() => setActiveFilm(film)}
                  aria-label={`Play visual preview for ${t(film.title)}`}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B77A]/80 bg-[#090909]/65 text-[#D6B77A] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#D6B77A] group-hover:text-[#090909]">
                    <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
                <div className="absolute bottom-3 left-4 flex items-center gap-2 text-[11px] text-[#D6B77A]">
                  <span>{t(film.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#F8F5EF]/80">
                    {film.duration}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif-luxury text-xl font-medium text-[#F8F5EF]">
                  {t(film.title)}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B9B2A5]">
                  {t(film.description)}
                </p>
                <div className="mt-5 pt-4 border-t border-[#D6B77A]/12 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveFilm(film)}
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase hover:text-[#E6CB96] transition-colors py-1.5"
                  >
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'bn' ? 'প্রিভিউ প্লে করুন' : 'Preview Film Story'}
                    </span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.serviceEnquiry(film.category.en)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#F8F5EF]/80 hover:text-[#D6B77A] transition-colors py-1.5"
                  >
                    {t(UI_COPY.whatsappEnquiry)}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Visual Storyboard Film Preview Modal */}
      <AnimatePresence>
        {activeFilm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={t(activeFilm.title)}
            onClick={() => setActiveFilm(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl border border-[#D6B77A]/30 bg-[#101010] overflow-hidden"
            >
              {/* Theater Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#D6B77A]/15">
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#D6B77A] uppercase">
                    {t(activeFilm.category)} ·{' '}
                    {lang === 'bn'
                      ? 'স্টোরিবোর্ড প্রিভিউ'
                      : 'Visual Storyboard Preview'}
                  </p>
                  <h4 className="font-serif-luxury text-lg text-[#F8F5EF]">
                    {t(activeFilm.title)}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveFilm(null)}
                  aria-label="Close film preview"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Cinema Frame Viewport */}
              <div className="relative aspect-[16/9] bg-[#090909] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeFilm.id}-${frameIndex}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={activeFilm.frames[frameIndex].image}
                      alt={t(activeFilm.frames[frameIndex].subtitle)}
                      loading="eager"
                      className={`h-full w-full object-cover ${
                        isPlaying ? 'animate-ken-burns' : ''
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-transparent to-[#090909]/30"
                  aria-hidden="true"
                />

                {/* Subtitle Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-center">
                  <p className="mx-auto max-w-2xl bg-[#090909]/70 px-4 py-2 font-serif-luxury text-sm sm:text-lg italic text-[#F8F5EF] backdrop-blur-sm">
                    {t(activeFilm.frames[frameIndex].subtitle)}
                  </p>
                </div>
              </div>

              {/* Controls Bar */}
              <div className="p-5 bg-[#121212] border-t border-[#D6B77A]/15 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex h-10 items-center gap-2 border border-[#D6B77A]/40 px-4 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'বিরতি' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'চালু করুন' : 'Play'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFrameIndex((prev) => (prev + 1) % activeFilm.frames.length)
                    }
                    className="inline-flex h-10 items-center gap-1.5 border border-[#D6B77A]/25 px-3.5 text-xs text-[#F8F5EF]/85 hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                  >
                    <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'bn' ? 'পরবর্তী দৃশ্য' : 'Next Scene'}</span>
                  </button>

                  {/* Scene Indicators */}
                  <div className="flex items-center gap-1.5 ml-2">
                    {activeFilm.frames.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFrameIndex(idx)}
                        aria-label={`Scene ${idx + 1}`}
                        className={`h-1.5 transition-all ${
                          idx === frameIndex
                            ? 'w-7 bg-[#D6B77A]'
                            : 'w-3 bg-[#F8F5EF]/25 hover:bg-[#F8F5EF]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.filmsEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[42px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'bn'
                      ? 'আসল স্টুডিও ফিল্ম দেখতে চাই'
                      : 'Request Full Studio Showreel'}
                  </span>
                </a>
              </div>

              <div className="px-5 py-2.5 bg-[#0B0B0B] border-t border-[#D6B77A]/10 text-[11px] text-[#B9B2A5]">
                {lang === 'bn'
                  ? 'নোট: কপিরাইট সুরক্ষার কারণে এখানে স্টুডিওর ভিজ্যুয়াল স্টোরিবোর্ড প্রিভিউ দেখানো হয়েছে। আসল বিবাহের ফিল্ম হোয়াটসঅ্যাপে ব্যক্তিগতভাবে শেয়ার করা হয়।'
                  : 'Note: To respect client privacy and copyrights, this interactive storyboard previews our visual pacing. Authorised full wedding films are shared privately via WhatsApp.'}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
