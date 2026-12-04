import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { PACKAGES_LIST, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { SectionHeader } from './SectionHeader';

interface PackagesShowcaseProps {
  showHeader?: boolean;
}

export function PackagesShowcase({ showHeader = true }: PackagesShowcaseProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#090909]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            align="center"
            kicker={t(UI_COPY.packagesKicker)}
            heading={t(UI_COPY.packagesHeading)}
            subtitle={
              lang === 'bn'
                ? 'প্রতিটি বিয়ের অনুষ্ঠান, দিনসংখ্যা এবং চাহিদা আলাদা। আপনার অনুষ্ঠানের জন্য ব্যক্তিগতভাবে সাজানো প্যাকেজ পেতে আমাদের সাথে যোগাযোগ করুন।'
                : 'Every Bengali and Indian wedding is uniquely celebrated. Our collections serve as tailored starting points shaped entirely around your rituals and schedule.'
            }
          />
        )}

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
          {PACKAGES_LIST.map((pkg, index) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={`flex flex-col justify-between p-7 sm:p-9 border transition-colors ${
                pkg.featured
                  ? 'border-[#D6B77A]/60 bg-[#151310]'
                  : 'border-[#D6B77A]/20 bg-[#111111] hover:border-[#D6B77A]/40'
              }`}
            >
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#D6B77A] uppercase">
                  {t(pkg.tierLabel)}
                </p>

                <h3 className="mt-3 font-serif-luxury text-2xl sm:text-[1.7rem] font-medium text-[#F8F5EF]">
                  {t(pkg.title)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#F8F5EF]/85">
                  {t(pkg.tagline)}
                </p>

                <div className="my-6 h-px w-full bg-[#D6B77A]/15" aria-hidden="true" />

                <p className="text-sm leading-relaxed text-[#B9B2A5]">
                  {t(pkg.description)}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.focusAreas[lang].map((point) => (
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

              <div className="mt-8 pt-6 border-t border-[#D6B77A]/15">
                <p className="text-xs italic text-[#D6B77A]/90 mb-4">
                  {t(UI_COPY.packagesCustomNote)}
                </p>

                <a
                  href={buildWhatsAppUrl(
                    WHATSAPP_MESSAGES.packageEnquiry(pkg.title.en)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors min-h-[48px] whitespace-nowrap ${
                    pkg.featured
                      ? 'bg-[#D6B77A] text-[#090909] hover:bg-[#E6CB96]'
                      : 'border border-[#D6B77A] text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.getPackageDetails)}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
