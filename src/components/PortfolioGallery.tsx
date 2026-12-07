import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Share2,
  Images,
  LayoutGrid,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  ALBUM_CATEGORIES,
  CLIENT_ALBUMS,
  AlbumCategoryId,
  AlbumPhotoRecord,
  ClientAlbumRecord,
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

interface LightboxState {
  albumId: string;
  photoIndex: number;
}

type GalleryViewMode = 'albums' | 'photos';

export function PortfolioGallery({ showHeader = true }: PortfolioGalleryProps) {
  const { lang, t } = useLanguage();
  const { soundEnabled } = useWelcomeAudio();

  const [activeCategory, setActiveCategory] = useState<AlbumCategoryId>('all');
  const [viewMode, setViewMode] = useState<GalleryViewMode>('albums');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [flashKey, setFlashKey] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const publishedAlbums = useMemo(
    () => CLIENT_ALBUMS.filter((album) => album.published && album.photos.length > 0),
    []
  );

  const filteredAlbums = useMemo(() => {
    if (activeCategory === 'all') return publishedAlbums;
    return publishedAlbums.filter((album) => album.eventCategory === activeCategory);
  }, [activeCategory, publishedAlbums]);

  const filteredPhotos = useMemo(
    () => filteredAlbums.flatMap((album) => album.photos.filter((p) => p.published)),
    [filteredAlbums]
  );

  const categoryPhotoCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: publishedAlbums.reduce((sum, album) => sum + album.photos.length, 0),
    };
    for (const album of publishedAlbums) {
      counts[album.eventCategory] =
        (counts[album.eventCategory] || 0) + album.photos.length;
    }
    return counts;
  }, [publishedAlbums]);

  // Active album & photo inside the sequential album lightbox
  const activeAlbumIndex = useMemo(() => {
    if (!lightbox) return -1;
    const idx = filteredAlbums.findIndex((a) => a.albumId === lightbox.albumId);
    if (idx !== -1) return idx;
    return publishedAlbums.findIndex((a) => a.albumId === lightbox.albumId);
  }, [lightbox, filteredAlbums, publishedAlbums]);

  const activeAlbumList = useMemo(() => {
    if (!lightbox) return filteredAlbums;
    const inFiltered = filteredAlbums.some((a) => a.albumId === lightbox.albumId);
    return inFiltered ? filteredAlbums : publishedAlbums;
  }, [lightbox, filteredAlbums, publishedAlbums]);

  const activeAlbum: ClientAlbumRecord | null =
    activeAlbumIndex >= 0 ? activeAlbumList[activeAlbumIndex] ?? null : null;

  const activePhoto: AlbumPhotoRecord | null =
    activeAlbum && lightbox
      ? activeAlbum.photos[lightbox.photoIndex] ?? activeAlbum.photos[0] ?? null
      : null;

  const nextAlbum: ClientAlbumRecord | null =
    activeAlbum && activeAlbumList.length > 1
      ? activeAlbumList[(activeAlbumIndex + 1) % activeAlbumList.length] ?? null
      : null;

  const prevAlbum: ClientAlbumRecord | null =
    activeAlbum && activeAlbumList.length > 1
      ? activeAlbumList[
          (activeAlbumIndex - 1 + activeAlbumList.length) % activeAlbumList.length
        ] ?? null
      : null;

  const isLastPhotoInAlbum = Boolean(
    activeAlbum && lightbox && lightbox.photoIndex === activeAlbum.photos.length - 1
  );

  const openAlbumLightbox = (albumId: string, photoIndex = 0) => {
    setLightbox({ albumId, photoIndex });
    setFlashKey((k) => k + 1);
    if (soundEnabled) {
      dslrShutterAudio.play({ enabled: true, enhanced: false });
    }
  };

  const openPhotoInOwnAlbum = (photo: AlbumPhotoRecord) => {
    const ownerAlbum = publishedAlbums.find((a) => a.albumId === photo.albumId);
    if (!ownerAlbum) return;
    const idx = ownerAlbum.photos.findIndex((p) => p.id === photo.id);
    openAlbumLightbox(ownerAlbum.albumId, idx >= 0 ? idx : 0);
  };

  const stepWithinAlbum = (direction: -1 | 1) => {
    if (!lightbox || !activeAlbum) return;

    const targetIdx = lightbox.photoIndex + direction;
    if (targetIdx >= 0 && targetIdx < activeAlbum.photos.length) {
      setLightbox({ albumId: activeAlbum.albumId, photoIndex: targetIdx });
      return;
    }

    // Reached album boundary — transition cleanly to next/previous album
    if (direction === 1 && nextAlbum) {
      setLightbox({ albumId: nextAlbum.albumId, photoIndex: 0 });
      setFlashKey((k) => k + 1);
    } else if (direction === -1 && prevAlbum) {
      setLightbox({
        albumId: prevAlbum.albumId,
        photoIndex: Math.max(0, prevAlbum.photos.length - 1),
      });
      setFlashKey((k) => k + 1);
    }
  };

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        stepWithinAlbum(1);
      } else if (e.key === 'ArrowLeft') {
        stepWithinAlbum(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, activeAlbum, nextAlbum, prevAlbum]);

  const handleCategoryChange = (catId: AlbumCategoryId) => {
    setActiveCategory(catId);
    setLightbox(null);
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
      stepWithinAlbum(deltaX < 0 ? 1 : -1);
    }
  };

  const totalPhotosCount = publishedAlbums.reduce(
    (sum, album) => sum + album.photos.length,
    0
  );

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-y border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            kicker={t(UI_COPY.portfolioKicker)}
            heading={t(UI_COPY.portfolioHeading)}
            subtitle={
              lang === 'bn'
                ? `${publishedAlbums.length}টি কিউরেটেড ক্লায়েন্ট অ্যালবামে ${totalPhotosCount}টি বাস্তব ছবি। যেকোনো অ্যালবাম বা ছবিতে ক্লিক করলে সেই একই অনুষ্ঠানের প্রতিটি ছবি ধারাবাহিকভাবে পূর্ণ-স্ক্রিনে দেখতে পাবেন।`
                : `${totalPhotosCount} real studio photographs organised across ${publishedAlbums.length} curated client albums. Click any album or photograph to step through that event in sequence.`
            }
          />
        )}

        {/* Controls Bar: Category Filter Tabs + Album/All-Photos View Switcher */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-[#D6B77A]/15 pb-5">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter wedding photography albums by category"
          >
            {ALBUM_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              const count = categoryPhotoCounts[cat.id] ?? 0;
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

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Album vs All Photos View Toggle */}
            <div
              className="inline-flex items-center border border-[#D6B77A]/30 bg-[#141414]"
              role="group"
              aria-label="Gallery view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('albums')}
                aria-pressed={viewMode === 'albums'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                  viewMode === 'albums'
                    ? 'bg-[#D6B77A] text-[#090909]'
                    : 'text-[#F8F5EF]/80 hover:text-[#D6B77A]'
                }`}
              >
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'অ্যালবাম ভিউ' : 'Albums'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('photos')}
                aria-pressed={viewMode === 'photos'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap ${
                  viewMode === 'photos'
                    ? 'bg-[#D6B77A] text-[#090909]'
                    : 'text-[#F8F5EF]/80 hover:text-[#D6B77A]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'সকল ছবি' : 'All Photos'}</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#D6B77A]/45 px-4 py-2 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap min-h-[40px]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'bn' ? 'আপনার তারিখ বুক করুন' : 'Enquire for Your Date'}
              </span>
            </a>
          </div>
        </div>

        {/* VIEW 1: CURATED CLIENT ALBUMS GRID */}
        {viewMode === 'albums' && (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredAlbums.map((album) => {
              const title = lang === 'bn' ? album.albumTitleBn : album.albumTitle;
              const subtitle =
                lang === 'bn' ? album.albumSubtitleBn : album.albumSubtitleEn;
              const categoryLabel =
                lang === 'bn'
                  ? album.eventCategoryLabelBn
                  : album.eventCategoryLabelEn;
              const coverPhoto = album.photos[0];
              const previewThumbs = album.photos.slice(0, 4);
              const extraCount = Math.max(0, album.photos.length - 4);

              return (
                <motion.article
                  key={album.albumId}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="group flex flex-col border border-[#D6B77A]/20 bg-[#141414] overflow-hidden hover:border-[#D6B77A]/55 transition-colors"
                >
                  {/* Primary Cover Trigger */}
                  <button
                    type="button"
                    data-dslr-skip-shutter="true"
                    onClick={() => openAlbumLightbox(album.albumId, 0)}
                    aria-label={`Open ${title} album (${album.photos.length} photos)`}
                    className="relative block w-full text-left overflow-hidden bg-[#101010] focus-visible:outline-[#D6B77A]"
                  >
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden ${
                        coverPhoto.hasWhiteBorder ? 'bg-[#111111] p-2' : 'bg-[#101010]'
                      }`}
                    >
                      <ResilientImage
                        src={album.coverThumbnailUrl}
                        fallbackSrc={coverPhoto.imageUrl}
                        alt={lang === 'bn' ? coverPhoto.altBangla : coverPhoto.altEnglish}
                        fallbackTitle={title}
                        className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                          coverPhoto.hasWhiteBorder
                            ? 'object-contain'
                            : `object-cover ${album.coverFocalPosition}`
                        }`}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/15 to-transparent"
                        aria-hidden="true"
                      />

                      {/* Album Photo Count Tag */}
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 border border-[#D6B77A]/45 bg-[#090909]/80 px-2.5 py-1 text-[11px] font-medium text-[#E6CB96] backdrop-blur-sm tabular-nums">
                        <Images className="h-3 w-3 text-[#D6B77A]" aria-hidden="true" />
                        <span>
                          {lang === 'bn'
                            ? `${album.photos.length}টি ছবি`
                            : `${album.photos.length} ${
                                album.photos.length === 1 ? 'Photo' : 'Photos'
                              }`}
                        </span>
                      </div>

                      <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/30 bg-[#090909]/75 text-[#F8F5EF] transition-colors group-hover:border-[#D6B77A] group-hover:text-[#D6B77A] backdrop-blur-sm">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </div>

                      <div className="absolute bottom-3 left-4 right-4">
                        <p className="text-[10px] font-medium tracking-[0.2em] text-[#D6B77A] uppercase">
                          {categoryLabel}
                        </p>
                        <h3 className="mt-1 font-serif-luxury text-xl font-medium text-[#F8F5EF] group-hover:text-[#E6CB96] transition-colors">
                          {title}
                        </h3>
                      </div>
                    </div>
                  </button>

                  {/* Album Details + Direct Thumbnail Jump Strip */}
                  <div className="flex flex-1 flex-col justify-between p-4 border-t border-[#D6B77A]/12 bg-[#131313]">
                    <p className="text-xs leading-relaxed text-[#B9B2A5] line-clamp-2">
                      {subtitle}
                    </p>

                    {/* Sequential Mini Filmstrip for This Album */}
                    <div className="mt-4 grid grid-cols-4 gap-1.5">
                      {previewThumbs.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          data-dslr-skip-shutter="true"
                          onClick={() => openAlbumLightbox(album.albumId, idx)}
                          aria-label={`Open photo ${idx + 1} of ${album.photos.length} in ${title}`}
                          className="relative aspect-square overflow-hidden border border-[#D6B77A]/20 bg-[#0D0D0D] hover:border-[#D6B77A] transition-colors"
                        >
                          <ResilientImage
                            src={photo.thumbnailUrl}
                            fallbackSrc={photo.imageUrl}
                            alt={lang === 'bn' ? photo.altBangla : photo.altEnglish}
                            className={`h-full w-full ${
                              photo.hasWhiteBorder
                                ? 'object-contain bg-[#111111]'
                                : `object-cover ${photo.focalPosition}`
                            }`}
                          />
                          {idx === 3 && extraCount > 0 && (
                            <span className="absolute inset-0 flex items-center justify-center bg-[#090909]/70 text-xs font-semibold text-[#E6CB96] tabular-nums">
                              +{extraCount}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#D6B77A]/12 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        data-dslr-skip-shutter="true"
                        onClick={() => openAlbumLightbox(album.albumId, 0)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#D6B77A] uppercase hover:text-[#E6CB96] transition-colors py-1"
                      >
                        <span>
                          {lang === 'bn' ? 'অ্যালবাম দেখুন' : 'Open Album Story'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {album.isUnsorted && (
                        <span className="text-[10px] tracking-[0.12em] text-[#B9B2A5]/75 uppercase">
                          {lang === 'bn' ? 'স্টুডিও হাইলাইট' : 'Highlights'}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* VIEW 2: ALL PHOTOS NATURAL-ASPECT MASONRY (CLICKS OPEN THAT PHOTO'S ALBUM IN SEQUENCE) */}
        {viewMode === 'photos' && (
          <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5">
            {filteredPhotos.map((photo) => {
              const title = lang === 'bn' ? photo.titleBangla : photo.titleEnglish;
              const albumTitle =
                lang === 'bn' ? photo.albumTitleBn : photo.albumTitleEn;
              const altText = lang === 'bn' ? photo.altBangla : photo.altEnglish;
              const caption =
                lang === 'bn' ? photo.captionBangla : photo.captionEnglish;

              return (
                <motion.article
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mb-5 break-inside-avoid border border-[#D6B77A]/18 bg-[#141414] overflow-hidden group hover:border-[#D6B77A]/50 transition-colors"
                >
                  <button
                    type="button"
                    data-dslr-skip-shutter="true"
                    onClick={() => openPhotoInOwnAlbum(photo)}
                    className="block w-full text-left focus-visible:outline-[#D6B77A]"
                    aria-label={`Open ${title} inside ${albumTitle} album`}
                  >
                    <div
                      className={`relative w-full overflow-hidden ${
                        photo.hasWhiteBorder ? 'bg-[#121212] p-1.5' : 'bg-[#101010]'
                      }`}
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                    >
                      <ResilientImage
                        src={photo.thumbnailUrl}
                        fallbackSrc={photo.imageUrl}
                        alt={altText}
                        fallbackTitle={title}
                        className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                          photo.hasWhiteBorder
                            ? 'object-contain'
                            : `object-cover ${photo.focalPosition}`
                        }`}
                      />

                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        aria-hidden="true"
                      />

                      <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/30 bg-[#090909]/70 text-[#F8F5EF] opacity-85 transition-all duration-200 group-hover:border-[#D6B77A] group-hover:text-[#D6B77A] group-hover:opacity-100 backdrop-blur-sm">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="px-4 py-3.5 border-t border-[#D6B77A]/12 bg-[#131313]">
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#D6B77A] uppercase">
                        {albumTitle}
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
        )}
      </div>

      {/* SEQUENTIAL ALBUM CINEMA LIGHTBOX VIEWER */}
      <AnimatePresence>
        {activeAlbum && activePhoto && lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#090909]/97 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={
              lang === 'bn' ? activeAlbum.albumTitleBn : activeAlbum.albumTitle
            }
            onClick={() => setLightbox(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Subtle Brief Camera Shutter Flash Upon Opening Album */}
            <div
              key={flashKey}
              aria-hidden="true"
              className="lightbox-shutter-flash pointer-events-none fixed inset-0 z-50"
            />

            {/* Top Album Lightbox Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3 border-b border-[#D6B77A]/18 bg-[#0B0B0B]/90"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="inline-flex items-center gap-1.5 border border-[#D6B77A]/30 bg-[#141414] px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors shrink-0 min-h-[36px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {lang === 'bn' ? 'গ্যালারিতে ফিরুন' : 'Return to Gallery'}
                  </span>
                </button>

                <div className="min-w-0">
                  <p className="truncate font-serif-luxury text-sm sm:text-base text-[#F8F5EF]">
                    {lang === 'bn'
                      ? activeAlbum.albumTitleBn
                      : activeAlbum.albumTitle}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#B9B2A5]">
                    <span className="tabular-nums text-[#D6B77A] font-medium">
                      {lang === 'bn'
                        ? `ছবি ${lightbox.photoIndex + 1} / ${activeAlbum.photos.length}`
                        : `Photo ${lightbox.photoIndex + 1} of ${activeAlbum.photos.length}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">
                      {lang === 'bn'
                        ? activeAlbum.eventCategoryLabelBn
                        : activeAlbum.eventCategoryLabelEn}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={buildWhatsAppImageShareUrl({
                    title: `${activePhoto.titleEnglish} — ${activeAlbum.albumTitle}`,
                    category: activeAlbum.eventCategoryLabelEn,
                    imageUrl: activePhoto.imageUrl,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D6B77A]/40 bg-[#12110E] px-3 py-2 text-xs font-medium text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[38px]"
                  title={
                    lang === 'bn'
                      ? 'এই ছবির লিংক হোয়াটসঅ্যাপে শেয়ার করুন'
                      : 'Share this photograph link on WhatsApp'
                  }
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">
                    {lang === 'bn' ? 'শেয়ার' : 'Share'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close full-screen album viewer"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#D6B77A]/35 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center High-Resolution Photograph & Sequential Controls */}
            <div
              className="relative flex flex-1 items-center justify-center px-3 py-3 sm:px-14 sm:py-5 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {(activeAlbum.photos.length > 1 || prevAlbum) && (
                <button
                  type="button"
                  onClick={() => stepWithinAlbum(-1)}
                  aria-label="Previous photograph in album"
                  className="absolute left-2 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/45 bg-[#090909]/85 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24 }}
                className="relative flex max-h-[60vh] sm:max-h-[64vh] max-w-5xl items-center justify-center overflow-hidden border border-[#D6B77A]/35 bg-[#0F0F0F] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              >
                <ResilientImage
                  src={activePhoto.lightboxUrl}
                  fallbackSrc={activePhoto.imageUrl}
                  alt={
                    lang === 'bn' ? activePhoto.altBangla : activePhoto.altEnglish
                  }
                  fallbackTitle={
                    lang === 'bn'
                      ? activePhoto.titleBangla
                      : activePhoto.titleEnglish
                  }
                  loading="eager"
                  className="max-h-[60vh] sm:max-h-[64vh] w-auto max-w-full object-contain"
                />
              </motion.div>

              {(activeAlbum.photos.length > 1 || nextAlbum) && (
                <button
                  type="button"
                  onClick={() => stepWithinAlbum(1)}
                  aria-label={
                    isLastPhotoInAlbum && nextAlbum
                      ? `Continue to next album: ${nextAlbum.albumTitle}`
                      : 'Next photograph in album'
                  }
                  className="absolute right-2 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D6B77A]/45 bg-[#090909]/85 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Bottom Album Filmstrip, Caption, Next-Album Transition & "I WANT THIS STYLE" WhatsApp CTA */}
            <div
              className="border-t border-[#D6B77A]/18 bg-[#0D0D0D] px-4 sm:px-8 py-3.5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto max-w-5xl">
                {/* Active Album Thumbnail Sequence Strip */}
                {activeAlbum.photos.length > 1 && (
                  <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1">
                    {activeAlbum.photos.map((photo, idx) => {
                      const isCurrent = idx === lightbox.photoIndex;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              albumId: activeAlbum.albumId,
                              photoIndex: idx,
                            })
                          }
                          aria-label={`View photo ${idx + 1} of ${activeAlbum.photos.length}`}
                          className={`relative h-11 w-14 shrink-0 overflow-hidden border transition-all ${
                            isCurrent
                              ? 'border-[#D6B77A] ring-1 ring-[#D6B77A] opacity-100'
                              : 'border-[#D6B77A]/20 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <ResilientImage
                            src={photo.thumbnailUrl}
                            fallbackSrc={photo.imageUrl}
                            alt={
                              lang === 'bn' ? photo.altBangla : photo.altEnglish
                            }
                            className={`h-full w-full ${
                              photo.hasWhiteBorder
                                ? 'object-contain bg-[#111111]'
                                : `object-cover ${photo.focalPosition}`
                            }`}
                          />
                        </button>
                      );
                    })}

                    {/* Clean Transition Chip to Next Album Once on Final Frame */}
                    {isLastPhotoInAlbum && nextAlbum && (
                      <button
                        type="button"
                        onClick={() => openAlbumLightbox(nextAlbum.albumId, 0)}
                        className="ml-auto inline-flex items-center gap-1.5 border border-[#D6B77A]/50 bg-[#171410] px-3 py-2 text-[11px] font-medium text-[#E6CB96] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>
                          {lang === 'bn'
                            ? `পরবর্তী অ্যালবাম: ${nextAlbum.albumTitleBn}`
                            : `Next Album: ${nextAlbum.albumTitle}`}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h4 className="font-serif-luxury text-base sm:text-lg text-[#F8F5EF]">
                      {lang === 'bn'
                        ? activePhoto.titleBangla
                        : activePhoto.titleEnglish}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#B9B2A5] line-clamp-2">
                      {lang === 'bn'
                        ? activePhoto.captionBangla
                        : activePhoto.captionEnglish}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello JUST A CLICK — Photography & Wedding Studio! I WANT THIS STYLE from your "${activeAlbum.albumTitle}" album ("${activePhoto.titleEnglish}"). Please share booking availability and package details.\nReference: ${activePhoto.imageUrl}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors whitespace-nowrap min-h-[42px]"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'bn'
                          ? 'আমি এই স্টাইল চাই'
                          : 'I WANT THIS STYLE'}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
