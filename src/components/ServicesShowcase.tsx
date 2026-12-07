import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, MessageCircle, X, Check } from 'lucide-react';
import {
  SERVICES_LIST,
  SERVICE_CATEGORIES,
  ServiceItem,
  UI_COPY,
} from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface ServicesShowcaseProps {
  compactHome?: boolean;
  showHeader?: boolean;
}

function ServiceSpecialtyGraphic({
  type,
  lang,
}: {
  type: 'drone' | 'album';
  lang: 'en' | 'bn';
}) {
  if (type === 'drone') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#171511] via-[#101010] to-[#090909] p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#D6B77A]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#D6B77A]/8 blur-2xl"
        />
        {/* Precision Aerial Drone & Viewfinder SVG Emblem */}
        <svg
          viewBox="0 0 180 110"
          className="relative z-10 h-24 w-40 text-[#D6B77A] transition-transform duration-500 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          {/* Subtle Aerial Horizon Arcs */}
          <path
            d="M20 90 Q90 66 160 90"
            stroke="#D6B77A"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Rotors */}
          <ellipse cx="36" cy="36" rx="22" ry="5" stroke="#E6CB96" strokeWidth="1.2" strokeOpacity="0.8" />
          <ellipse cx="144" cy="36" rx="22" ry="5" stroke="#E6CB96" strokeWidth="1.2" strokeOpacity="0.8" />
          {/* Arms */}
          <path d="M36 38 L70 50 M144 38 L110 50" stroke="#D6B77A" strokeWidth="1.8" strokeLinecap="round" />
          {/* Central Cinema Chassis */}
          <rect x="66" y="42" width="48" height="16" rx="5" fill="#171717" stroke="#D6B77A" strokeWidth="1.4" />
          {/* Gimbal & Lens */}
          <path d="M84 58 L84 65 M96 58 L96 65" stroke="#D6B77A" strokeWidth="1.2" />
          <circle cx="90" cy="70" r="8" fill="#0D0D0D" stroke="#E6CB96" strokeWidth="1.4" />
          <circle cx="90" cy="70" r="3.2" fill="#D6B77A" fillOpacity="0.85" />
          {/* Viewfinder Corner Marks */}
          <path d="M18 22 H28 M18 22 V32" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M162 22 H152 M162 22 V32" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M18 94 H28 M18 94 V84" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M162 94 H152 M162 94 V84" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
        <p className="relative z-10 mt-2 text-[10px] font-medium tracking-[0.26em] text-[#D6B77A]/85 uppercase">
          {lang === 'bn' ? 'সিনেম্যাটিক এরিয়াল দৃশ্য' : '4K Aerial Cinema Perspective'}
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#191611] via-[#11100E] to-[#090909] p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#D6B77A]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#D6B77A]/8 blur-2xl"
      />
      {/* Heirloom Layflat Wedding Album Spread SVG Emblem */}
      <svg
        viewBox="0 0 180 110"
        className="relative z-10 h-24 w-40 text-[#D6B77A] transition-transform duration-500 group-hover:scale-105"
        fill="none"
        aria-hidden="true"
      >
        {/* Left & Right Layflat Pages */}
        <path
          d="M24 24 H84 C88 24 90 26 90 30 V86 C90 83 88 81 84 81 H24 V24 Z"
          fill="#151412"
          stroke="#D6B77A"
          strokeWidth="1.3"
        />
        <path
          d="M156 24 H96 C92 24 90 26 90 30 V86 C90 83 92 81 96 81 H156 V24 Z"
          fill="#181613"
          stroke="#D6B77A"
          strokeWidth="1.3"
        />
        {/* Editorial Framed Photo Spread Inside Album */}
        <rect x="33" y="33" width="44" height="34" stroke="#E6CB96" strokeOpacity="0.65" strokeWidth="1" />
        <line x1="33" y1="73" x2="64" y2="73" stroke="#D6B77A" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="103" y="33" width="20" height="24" stroke="#E6CB96" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="127" y="33" width="20" height="24" stroke="#E6CB96" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="103" y="61" width="44" height="12" stroke="#D6B77A" strokeOpacity="0.45" strokeWidth="1" />
        {/* Center Spine Gold Highlight */}
        <line x1="90" y1="26" x2="90" y2="88" stroke="#E6CB96" strokeWidth="1.4" />
      </svg>
      <p className="relative z-10 mt-2 text-[10px] font-medium tracking-[0.26em] text-[#D6B77A]/85 uppercase">
        {lang === 'bn' ? 'হ্যান্ডক্রাফটেড ওয়েডিং অ্যালবাম' : 'Bespoke Heirloom Album Craft'}
      </p>
    </div>
  );
}

export function ServicesShowcase({
  compactHome = false,
  showHeader = true,
}: ServicesShowcaseProps) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'wedding' | 'rituals' | 'portraits' | 'celebrations'
  >('all');
  const [showAllOnHome, setShowAllOnHome] = useState(!compactHome);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? SERVICES_LIST
        : SERVICES_LIST.filter((s) => s.category === activeCategory);
    if (compactHome && !showAllOnHome && activeCategory === 'all') {
      return base.slice(0, 9);
    }
    return base;
  }, [activeCategory, compactHome, showAllOnHome]);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section className="py-20 sm:py-28 bg-[#090909]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              kicker={t(UI_COPY.servicesKicker)}
              heading={t(UI_COPY.servicesHeading)}
              subtitle={
                lang === 'bn'
                  ? 'বাঙালি ও ভারতীয় বিবাহের প্রতিটি অনুষ্ঠান, পোর্ট্রেট, ড্রোন শট এবং প্রিমিয়াম অ্যালবাম ডিজাইন—১৮টি বিশেষায়িত পরিষেবা।'
                  : 'Eighteen dedicated photography, cinematography, and heirloom album services crafted for Bengali and Indian celebrations across Kolkata.'
              }
            />
            <p className="text-xs text-[#B9B2A5] lg:max-w-xs lg:text-right">
              {lang === 'bn'
                ? 'আমাদের স্টুডিওর বাস্তব ক্লায়েন্ট ফটোগ্রাফি সমৃদ্ধ পরিষেবা তালিকা।'
                : 'Featuring real client photography captured by JUST A CLICK Studio.'}
            </p>
          </div>
        )}

        {/* Interactive Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#D6B77A]/15 pb-4"
          role="tablist"
          aria-label="Filter photography services"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                  active
                    ? 'bg-[#D6B77A] text-[#090909]'
                    : 'bg-[#171717] text-[#F8F5EF]/80 hover:text-[#D6B77A] border border-[#D6B77A]/15'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Services Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border border-[#D6B77A]/15 bg-[#121212] transition-colors duration-200 hover:border-[#D6B77A]/45"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#171717]">
                {service.visualTreatment ? (
                  <ServiceSpecialtyGraphic
                    type={service.visualTreatment}
                    lang={lang}
                  />
                ) : (
                  <>
                    <ResilientImage
                      src={service.image}
                      alt={t(service.alt)}
                      fallbackTitle={t(service.title)}
                      className={`h-full w-full object-cover ${
                        service.imagePosition || 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-[#090909]/15 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                )}
                <span className="absolute bottom-3 left-4 font-serif-luxury text-sm tracking-widest text-[#D6B77A] tabular-nums">
                  {service.number}.
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif-luxury text-xl font-medium text-[#F8F5EF] group-hover:text-[#D6B77A] transition-colors">
                  {t(service.title)}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B9B2A5]">
                  {t(service.shortDescription)}
                </p>

                <div className="mt-6 pt-4 border-t border-[#D6B77A]/12 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase hover:text-[#D6B77A] transition-colors py-2 whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.exploreService)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.serviceEnquiry(service.title.en)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#D6B77A]/40 px-3 py-2 text-[11px] font-medium tracking-[0.1em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors whitespace-nowrap min-h-[38px]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expand All 18 Services on Home */}
        {compactHome && activeCategory === 'all' && !showAllOnHome && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAllOnHome(true)}
              className="inline-flex items-center gap-2 border border-[#D6B77A] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[46px]"
            >
              <span>
                {lang === 'bn'
                  ? 'সকল ১৮টি পরিষেবা দেখুন'
                  : 'View All 18 Photography Services'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedService.title)}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-[#D6B77A]/30 bg-[#121212] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 bg-[#090909]/85 text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] bg-[#171717]">
                {selectedService.visualTreatment ? (
                  <ServiceSpecialtyGraphic
                    type={selectedService.visualTreatment}
                    lang={lang}
                  />
                ) : (
                  <>
                    <ResilientImage
                      src={selectedService.image}
                      alt={t(selectedService.alt)}
                      className={`h-full w-full object-cover ${
                        selectedService.imagePosition || 'object-center'
                      }`}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/25 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                )}
                <p className="absolute bottom-3 left-6 text-[11px] tracking-[0.18em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? `পরিষেবা ${selectedService.number} · জাস্ট আ ক্লিক স্টুডিও`
                    : `Service ${selectedService.number} · JUST A CLICK Studio`}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#F8F5EF]">
                  {t(selectedService.title)}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B9B2A5]">
                  {t(selectedService.fullDescription)}
                </p>

                <div className="mt-6 pt-6 border-t border-[#D6B77A]/15">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#D6B77A] uppercase mb-3">
                    {lang === 'bn' ? 'আমাদের দৃষ্টিভঙ্গি' : 'Artistic Focus'}
                  </p>
                  <ul className="space-y-2.5">
                    {selectedService.highlights[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#F8F5EF]/90"
                      >
                        <Check
                          className="h-4 w-4 text-[#D6B77A] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      WHATSAPP_MESSAGES.serviceEnquiry(selectedService.title.en)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#D6B77A] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_COPY.whatsappEnquiry)}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center justify-center border border-[#D6B77A]/35 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
                  >
                    {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
