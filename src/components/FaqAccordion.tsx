import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

interface FaqAccordionProps {
  showHeader?: boolean;
}

export function FaqAccordion({ showHeader = true }: FaqAccordionProps) {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="py-20 sm:py-28 bg-[#090909]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            align="center"
            kicker={t(UI_COPY.faqKicker)}
            heading={t(UI_COPY.faqHeading)}
          />
        )}

        <div className="mt-12 divide-y divide-[#D6B77A]/15 border-y border-[#D6B77A]/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-6 py-4 text-left group min-h-[52px]"
                >
                  <span
                    className={`font-serif-luxury text-lg sm:text-xl transition-colors ${
                      isOpen
                        ? 'text-[#D6B77A]'
                        : 'text-[#F8F5EF] group-hover:text-[#D6B77A]'
                    }`}
                  >
                    {t(item.question)}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D6B77A]/30 text-[#D6B77A]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#B9B2A5]">
                        {t(item.answer)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
