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
                ? 'প্রদর্শিত ছবিগুলো শৈল্পিক নমুনা ভিজ্যুয়াল।'
                : 'Service imagery shown uses curated editorial wedding visual samples.'}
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
                <p className="absolute bottom-3 left-6 text-[11px] tracking-[0.18em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? `পরিষেবা ${selectedService.number} · স্যাম্পল ভিজ্যুয়াল`
                    : `Service ${selectedService.number} · Editorial Sample Visual`}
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
