import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface PageHeroProps {
  kicker: string;
  heading: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export function PageHero({
  kicker,
  heading,
  subtitle,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#090909] border-b border-[#D6B77A]/15">
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={image}
          alt={imageAlt}
          loading="eager"
          className="h-full w-full object-cover object-center opacity-40 animate-ken-burns"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#090909]/85 via-[#090909]/70 to-[#090909]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#D6B77A]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.24em] text-[#D6B77A] uppercase">
              {kicker}
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl font-medium leading-tight text-[#F8F5EF] sm:text-5xl lg:text-6xl">
            {heading}
          </h1>

          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#B9B2A5]">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
