import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  OWNER_PORTRAIT_OPTIMIZED_URL,
  OWNER_PORTRAIT_URL,
  STUDIO_MEDIA,
} from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { STUDIO_INFO } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface AboutSectionProps {
  showReadMore?: boolean;
}

export function AboutSection({ showReadMore = true }: AboutSectionProps) {
  const { lang, t } = useLanguage();

  const pillars =
    lang === 'bn'
      ? [
          'অকৃত্রিম আবেগ ও চোখের ভাষা',
          'স্বতঃস্ফূর্ত ক্যান্ডিড মুহূর্ত',
          'পবিত্র বিবাহ আচার ও ঐতিহ্য',
          'পরিবারের আনন্দঘন উদযাপন',
          'মার্জিত বর-কনের পোর্ট্রেট',
          'হৃদয়ছোঁয়া সিনেম্যাটিক গল্পবুনন',
        ]
      : [
          'Real emotions & quiet glances',
          'Unscripted candid moments',
          'Sacred wedding rituals & heritage',
          'Joyous multi-generational family celebrations',
          'Fine-art bridal & couple portraits',
          'Atmospheric cinematic storytelling',
        ];

  return (
    <section className="py-20 sm:py-28 bg-[#0D0D0D] border-b border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-stretch">
          {/* Authentic Bengali Bridal Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative overflow-hidden border border-[#D6B77A]/20 bg-[#171717] min-h-[420px]"
          >
            <ResilientImage
              src={STUDIO_MEDIA.bridalPortrait}
              alt="Smiling Bengali bride in shola mukut and chandan art during sacred Sindoor Daan captured by Just A Click Studio"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-4 left-5 right-5 text-[11px] tracking-[0.16em] text-[#D6B77A]/90 uppercase">
              {lang === 'bn'
                ? 'শুভ সিঁদুরদান · জাস্ট আ ক্লিক স্টুডিও, কলকাতা'
                : 'Bengali Bridal Ritual · JUST A CLICK Studio, Kolkata'}
            </p>
          </motion.div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeader
              kicker={t(UI_COPY.aboutKicker)}
              heading={t(UI_COPY.aboutHeading)}
            />

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#B9B2A5]">
              {lang === 'bn' ? (
                <>
                  <p>
                    বিয়ে কেবল একটি দিনের অনুষ্ঠান নয়—এটি দুইটি হৃদয় এবং দুইটি
                    পরিবারের চিরন্তন বন্ধনের সূচনা। শঙ্খধ্বনি, উলুধ্বনি, শুভদৃষ্টির
                    লাজুক হাসি আর বাবা-মায়ের আশীর্বাদের অশ্রু—এই মুহূর্তগুলো জীবনে
                    একবারই আসে।
                  </p>
                  <p>
                    কলকাতার{' '}
                    <strong className="font-medium text-[#F8F5EF]">
                      Just A Click Photography &amp; Wedding Studio
                    </strong>
                    -তে আমরা শুধু ছবি তুলি না; আমরা আপনার গল্পের প্রতিটি সূক্ষ্ম অনুভূতি,
                    ঐতিহ্যবাহী আচার এবং সিনেম্যাটিক সৌন্দর্যকে চিরকালীন স্মৃতিতে রূপান্তর
                    করি।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    A wedding day passes in a breathtaking rush of conch shells,
                    sacred mantras, warm embraces, and fleeting glances. Long after
                    the flowers fade and the evening lights dim, your photographs
                    and wedding films remain the living heirloom of how it truly
                    felt.
                  </p>
                  <p>
                    At{' '}
                    <strong className="font-medium text-[#F8F5EF]">
                      Just A Click Photography &amp; Wedding Studio
                    </strong>{' '}
                    in Kolkata, we approach every celebration with patience, artistic
                    restraint, and deep respect for family traditions—crafting
                    imagery that feels intimate today and timeless decades from now.
                  </p>
                </>
              )}
            </div>

            {/* Compact Studio Owner Portrait Introduction Strip */}
            <div className="mt-7 flex items-center gap-4 border border-[#D6B77A]/22 bg-[#131210] p-3.5 sm:p-4">
              <div className="h-20 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D6B77A]/60 bg-[#171717] shadow-md">
                <ResilientImage
                  src={OWNER_PORTRAIT_OPTIMIZED_URL}
                  fallbackSrc={OWNER_PORTRAIT_URL}
                  alt={
                    lang === 'bn'
                      ? 'সুরজিৎ দত্ত — স্টুডিও স্বত্বাধিকারী'
                      : 'Surajit Dutta — Founder and Studio Owner'
                  }
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী'
                    : 'Founder & Studio Owner'}
                </p>
                <p className="mt-0.5 font-serif-luxury text-lg font-medium text-[#F8F5EF]">
                  {lang === 'bn'
                    ? STUDIO_INFO.ownerNameBn
                    : STUDIO_INFO.ownerNameEn}
                </p>
                <p className="mt-0.5 text-xs text-[#B9B2A5]">
                  {lang === 'bn'
                    ? 'দমদম ক্যান্টনমেন্ট, কলকাতা — ৭০০০৬৫'
                    : 'Dum Dum Cantonment, Kolkata — 700065'}
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 pt-6 border-t border-[#D6B77A]/15">
              {pillars.map((item, idx) => (
                <div key={item} className="flex items-baseline gap-2.5 text-sm text-[#F8F5EF]/90">
                  <span className="font-serif-luxury text-xs text-[#D6B77A] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {showReadMore && (
              <div className="mt-9">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 border border-[#D6B77A]/50 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[46px]"
                >
                  <span>
                    {lang === 'bn' ? 'আমাদের সম্পর্কে আরও জানুন' : 'Discover Our Philosophy'}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
