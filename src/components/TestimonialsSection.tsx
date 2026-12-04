import { TESTIMONIAL_PLACEHOLDERS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './SectionHeader';

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0D0D0D] border-t border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          kicker={t(UI_COPY.testimonialsKicker)}
          heading={t(UI_COPY.testimonialsHeading)}
          subtitle={t(UI_COPY.testimonialsNotice)}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIAL_PLACEHOLDERS.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col justify-between border border-dashed border-[#D6B77A]/30 bg-[#131210] p-7 sm:p-8"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#D6B77A] uppercase">
                  {t(slot.slotLabel)}
                </p>
                <p className="mt-5 font-serif-luxury text-lg italic leading-relaxed text-[#F8F5EF]/85">
                  &ldquo;{t(slot.placeholderQuote)}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D6B77A]/15">
                <p className="text-sm font-medium text-[#F8F5EF]">
                  {t(slot.placeholderCouple)}
                </p>
                <p className="mt-1 text-xs text-[#B9B2A5]">
                  {t(slot.placeholderEvent)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
