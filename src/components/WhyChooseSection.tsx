import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0D0D0D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t(UI_COPY.whyChooseKicker)}
          heading={t(UI_COPY.whyChooseHeading)}
        />

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="pt-6 border-t border-[#D6B77A]/25"
            >
              <span className="font-serif-luxury text-sm tracking-[0.2em] text-[#D6B77A] tabular-nums">
                {item.number}.
              </span>
              <h3 className="mt-3 font-serif-luxury text-xl sm:text-2xl font-medium text-[#F8F5EF]">
                {t(item.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B9B2A5]">
                {t(item.description)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
