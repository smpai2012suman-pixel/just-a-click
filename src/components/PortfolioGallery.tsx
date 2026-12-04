import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, MessageCircle } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategoryId,
  UI_COPY,
} from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface PortfolioGalleryProps {
  showHeader?: boolean;
}

export function PortfolioGallery({ showHeader = true }: PortfolioGalleryProps) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const handleCategoryChange = (catId: PortfolioCategoryId) => {
    setActiveCategory(catId);
    setLightboxIndex(null);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-y border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            kicker={t(UI_COPY.portfolioKicker)}
            heading={t(UI_COPY.portfolioHeading)}
            subtitle={t(UI_COPY.sampleNoticeText)}
          />
        )}

        {/* Transparent Sample Visual Separation Notice */}
        <div className="mt-8 border border-[#D6B77A]/20 bg-[#151412] px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D6B77A] uppercase">
              {t(UI_COPY.sampleNoticeTitle)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#B9B2A5]">
              {lang === 'bn'
                ? 'এই গ্যালারির সমস্ত ছবি আমাদের ভিজ্যুয়াল স্টাইল প্রদর্শনের জন্য স্যাম্পল ফটোগ্রাফি—ক্লায়েন্ট প্রজেক্ট হিসেবে দাবি করা হয়নি।'
                : 'All frames below are clearly marked editorial sample imagery illustrating our visual language—never presented as fabricated client weddings.'}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D6B77A]/45 px-4 py-2 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'আসল গ্যালারি অনুরোধ করুন' : 'Request Studio Portfolio'}
            </span>
          </a>
        </div>

        {/* 8 Interactive Category Filter Buttons */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter wedding portfolio by category"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                  selected
                    ? 'bg-[#D6B77A] text-[#090909]'
                    : 'bg-[#171717] text-[#F8F5EF]/80 border border-[#D6B77A]/15 hover:border-[#D6B77A]/45 hover:text-[#D6B77A]'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento / Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[280px] sm:auto-rows-[300px]">
          {items.map((item, idx) => {
            const spanClass =
              activeCategory === 'all' && item.aspect === 'wide'
                ? 'sm:col-span-2 lg:col-span-2'
                : activeCategory === 'all' && item.aspect === 'tall'
                  ? 'sm:row-span-2'
                  : '';

            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden border border-[#D6B77A]/15 bg-[#171717] text-left focus-visible:outline-[#D6B77A] ${spanClass}`}
                aria-label={`Open full-screen preview of ${t(item.title)}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={t(item.caption)}
                  fallbackTitle={t(item.title)}
                  className={`h-full w-full object-cover ${
                    item.objectPosition || 'object-center'
                  } transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  aria-hidden="true"
                />

                <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/25 bg-[#090909]/65 text-[#F8F5EF] opacity-80 transition-all duration-200 group-hover:border-[#D6B77A] group-hover:text-[#D6B77A] group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#D6B77A]">
                    <span>{t(item.categoryLabel)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F8F5EF]/75">{t(item.location)}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif-luxury text-lg sm:text-xl font-medium text-[#F8F5EF]">
                    {t(item.title)}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#090909]/96 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={t(activeItem.title)}
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Lightbox Header */}
            <div
              className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-[#D6B77A]/15"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs text-[#B9B2A5]">
                <span className="tabular-nums text-[#D6B77A] font-medium">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t(activeItem.categoryLabel)}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">{t(activeItem.location)}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen gallery viewer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Image & Navigation */}
            <div
              className="relative flex flex-1 items-center justify-center p-4 sm:p-10 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-8 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/35 bg-[#090909]/80 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[68vh] max-w-5xl overflow-hidden border border-[#D6B77A]/20 bg-[#121212]"
              >
                <ResilientImage
                  src={activeItem.image}
                  alt={t(activeItem.caption)}
                  loading="eager"
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % items.length)
                }
                aria-label="Next photograph"
                className="absolute right-3 sm:right-8 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/35 bg-[#090909]/80 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            <div
              className="border-t border-[#D6B77A]/15 bg-[#0D0D0D] px-4 sm:px-8 py-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="font-serif-luxury text-lg text-[#F8F5EF]">
                    {t(activeItem.title)}
                  </h4>
                  <p className="mt-1 text-xs text-[#B9B2A5]">
                    {t(activeItem.caption)}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors whitespace-nowrap min-h-[42px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.book2027Cta)}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
