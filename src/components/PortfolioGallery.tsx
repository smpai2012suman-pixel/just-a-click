import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Share2,
} from 'lucide-react';
import {
  CLOUDINARY_CATEGORIES,
  CLOUDINARY_MANIFEST,
  CloudinaryCategoryId,
} from '../data/cloudinaryManifest';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { useWelcomeAudio } from '../context/AudioContext';
import { dslrShutterAudio } from '../utils/shutterAudio';
import {
  buildWhatsAppImageShareUrl,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface PortfolioGalleryProps {
  showHeader?: boolean;
}

export function PortfolioGallery({ showHeader = true }: PortfolioGalleryProps) {
  const { lang, t } = useLanguage();
  const { soundEnabled } = useWelcomeAudio();
  const [activeCategory, setActiveCategory] =
    useState<CloudinaryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [flashKey, setFlashKey] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const items = useMemo(() => {
    if (activeCategory === 'all') return CLOUDINARY_MANIFEST;
    return CLOUDINARY_MANIFEST.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: CLOUDINARY_MANIFEST.length };
    for (const item of CLOUDINARY_MANIFEST) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const activeItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setFlashKey((k) => k + 1);
    if (soundEnabled) {
      dslrShutterAudio.play({ enabled: true, enhanced: false });
    }
  };

  const navigateLightbox = (direction: -1 | 1) => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + direction + items.length) % items.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const handleCategoryChange = (catId: CloudinaryCategoryId) => {
    setActiveCategory(catId);
    setLightboxIndex(null);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) >= 48) {
      navigateLightbox(deltaX < 0 ? 1 : -1);
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-y border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            kicker={t(UI_COPY.portfolioKicker)}
            heading={t(UI_COPY.portfolioHeading)}
            subtitle={
              lang === 'bn'
                ? 'বাঙালি বিবাহ, সিঁদুরদান, গায়ে হলুদ, প্রি-ওয়েডিং, রিসেপশন, কাপল এবং শিশু ফটোগ্রাফির বাস্তব স্টুডিও সংগ্রহ। পূর্ণ-স্ক্রিনে দেখতে যেকোনো ছবিতে ক্লিক করুন।'
                : 'Authentic photographs captured by JUST A CLICK — Photography & Wedding Studio across Bengali weddings, rituals, pre-wedding stories, receptions, and family portraits. Click any photograph for full-screen view.'
            }
          />
        )}

        {/* Verified Category Filter Tabs (Strictly Non-Empty Categories) */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter wedding photography portfolio by category"
          >
            {CLOUDINARY_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              const count = categoryCounts[cat.id] ?? 0;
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
                  <span>{lang === 'bn' ? cat.labelBn : cat.labelEn}</span>
                  <span
                    className={`ml-1.5 tabular-nums text-[11px] ${
                      selected ? 'text-[#090909]/75' : 'text-[#D6B77A]/75'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#D6B77A]/45 px-4 py-2 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'আপনার তারিখ বুক করুন' : 'Enquire for Your Date'}
            </span>
          </a>
        </div>

        {/* Natural Aspect-Ratio Editorial Masonry Grid (Zero Face Cropping / Zero Distortion) */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5">
          {items.map((item, idx) => {
            const title = lang === 'bn' ? item.titleBn : item.titleEn;
            const categoryLabel =
              lang === 'bn' ? item.categoryLabelBn : item.categoryLabelEn;
            const altText = lang === 'bn' ? item.altBn : item.altEn;
            const caption = lang === 'bn' ? item.captionBn : item.captionEn;

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mb-5 break-inside-avoid border border-[#D6B77A]/18 bg-[#141414] overflow-hidden group hover:border-[#D6B77A]/50 transition-colors"
              >
                <button
                  type="button"
                  data-dslr-skip-shutter="true"
                  onClick={() => openLightbox(idx)}
                  className="block w-full text-left focus-visible:outline-[#D6B77A]"
                  aria-label={`Open full-screen preview of ${title}`}
                >
                  {/* Exact Original Aspect-Ratio Frame Preserving Full Composition & Faces */}
                  <div
                    className="relative w-full overflow-hidden bg-[#101010]"
                    style={{ aspectRatio: `${item.width} / ${item.height}` }}
                  >
                    <ResilientImage
                      src={item.thumbnailUrl}
                      fallbackSrc={item.originalUrl}
                      alt={altText}
                      fallbackTitle={title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/30 bg-[#090909]/70 text-[#F8F5EF] opacity-85 transition-all duration-200 group-hover:border-[#D6B77A] group-hover:text-[#D6B77A] group-hover:opacity-100 backdrop-blur-sm">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Clean Unobstructed Editorial Caption Strip Below Photograph */}
                  <div className="px-4 py-3.5 border-t border-[#D6B77A]/12 bg-[#131313]">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#D6B77A] uppercase">
                      {categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif-luxury text-base sm:text-lg font-medium text-[#F8F5EF] group-hover:text-[#E6CB96] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B9B2A5] line-clamp-2">
                      {caption}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Cinematic Lightbox Viewer with Swipe, Keyboard, Shutter Flash & WhatsApp Share */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#090909]/96 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'bn' ? activeItem.titleBn : activeItem.titleEn}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Subtle Brief Camera Shutter Flash Upon Opening Image */}
            <div
              key={flashKey}
              aria-hidden="true"
              className="lightbox-shutter-flash pointer-events-none fixed inset-0 z-50"
            />

            {/* Top Lightbox Header */}
            <div
              className="flex items-center justify-between px-4 sm:px-8 py-3.5 border-b border-[#D6B77A]/18 bg-[#0B0B0B]/85"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-xs text-[#B9B2A5]">
                <span className="tabular-nums text-[#D6B77A] font-medium">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F8F5EF]/90">
                  {lang === 'bn'
                    ? activeItem.categoryLabelBn
                    : activeItem.categoryLabelEn}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppImageShareUrl({
                    title: activeItem.titleEn,
                    category: activeItem.categoryLabelEn,
                    imageUrl: activeItem.originalUrl,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D6B77A]/40 bg-[#12110E] px-3.5 py-2 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[40px]"
                  title={
                    lang === 'bn'
                      ? 'এই ছবির লিংক হোয়াটসঅ্যাপে শেয়ার করুন'
                      : 'Share this photograph link on WhatsApp'
                  }
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {lang === 'bn'
                      ? 'হোয়াটসঅ্যাপে শেয়ার'
                      : 'Share on WhatsApp'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close full-screen gallery viewer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center High-Resolution Photograph & Prev/Next Controls */}
            <div
              className="relative flex flex-1 items-center justify-center px-3 py-4 sm:px-14 sm:py-6 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous photograph"
                  className="absolute left-2 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/40 bg-[#090909]/85 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24 }}
                className="relative flex max-h-[70vh] max-w-5xl items-center justify-center overflow-hidden border border-[#D6B77A]/30 bg-[#0F0F0F] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              >
                <ResilientImage
                  src={activeItem.lightboxUrl}
                  fallbackSrc={activeItem.originalUrl}
                  alt={lang === 'bn' ? activeItem.altBn : activeItem.altEn}
                  fallbackTitle={
                    lang === 'bn' ? activeItem.titleBn : activeItem.titleEn
                  }
                  loading="eager"
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </motion.div>

              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next photograph"
                  className="absolute right-2 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/40 bg-[#090909]/85 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Bottom Caption, Description & Booking Bar */}
            <div
              className="border-t border-[#D6B77A]/18 bg-[#0D0D0D] px-4 sm:px-8 py-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h4 className="font-serif-luxury text-lg text-[#F8F5EF]">
                    {lang === 'bn' ? activeItem.titleBn : activeItem.titleEn}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#B9B2A5]">
                    {lang === 'bn'
                      ? activeItem.descriptionBn
                      : activeItem.descriptionEn}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello JUST A CLICK! I loved "${activeItem.titleEn}" (${activeItem.categoryLabelEn}) in your portfolio and would like to enquire about wedding photography availability.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_COPY.book2027Cta)}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
