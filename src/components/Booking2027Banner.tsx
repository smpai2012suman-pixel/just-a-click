import { motion } from 'motion/react';
import { MessageCircle, Calendar } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function Booking2027Banner() {
  const { lang, t } = useLanguage();

  return (
    <section
      aria-label="2027 Wedding Pre-Booking"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-[#090909] border-y border-[#D6B77A]/20"
    >
      {/* Full-bleed dark cinematic photography */}
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={STUDIO_MEDIA.preWeddingKolkata}
          alt="Romantic couple touching foreheads outdoors during golden sunset pre-wedding photoshoot"
          className="h-full w-full object-cover object-[50%_35%] opacity-45 animate-ken-burns"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090909]/95 via-[#090909]/80 to-[#090909]/85"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#D6B77A]/12 blur-[120px]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#D6B77A]" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#D6B77A] uppercase">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? '২০২৭ প্রি-বুকিং সিজন'
                  : '2027 Wedding Season · Kolkata'}
              </span>
            </span>
            <span className="h-px w-8 bg-[#D6B77A]" aria-hidden="true" />
          </div>

          <h2 className="font-serif-luxury text-3xl font-medium tracking-wide text-[#D6B77A] sm:text-5xl lg:text-6xl">
            {t(UI_COPY.booking2027Heading)}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F8F5EF]/90">
            {t(UI_COPY.booking2027Support)}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
              target="_blank"
              rel="noopener noreferrer"
              data-dslr-cta="true"
              className="inline-flex items-center justify-center gap-3 bg-[#D6B77A] px-9 py-4 text-xs font-semibold tracking-[0.2em] text-[#090909] uppercase transition-all duration-200 hover:bg-[#E6CB96] min-h-[52px] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.booking2027Cta)}</span>
            </a>

            <p className="max-w-lg text-xs text-[#B9B2A5]">
              {t(UI_COPY.booking2027Note)}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
