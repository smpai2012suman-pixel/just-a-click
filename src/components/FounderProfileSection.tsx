import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  OWNER_PORTRAIT_OPTIMIZED_URL,
  OWNER_PORTRAIT_URL,
} from '../data/media';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function FounderProfileSection() {
  const { lang } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-y border-[#D6B77A]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Verified Studio Owner Portrait (Natural Proportions, Face & DSLR Clearly Visible) */}
          <div className="lg:col-span-5 flex justify-center">
            <figure className="relative w-full max-w-[340px]">
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-[#D6B77A]/60 bg-[#141414] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                <ResilientImage
                  src={OWNER_PORTRAIT_OPTIMIZED_URL}
                  fallbackSrc={OWNER_PORTRAIT_URL}
                  alt={
                    lang === 'bn'
                      ? 'সুরজিৎ দত্ত — জাস্ট আ ক্লিক ফটোগ্রাফি অ্যান্ড ওয়েডিং স্টুডিওর প্রতিষ্ঠাতা ও স্বত্বাধিকারী ক্যামেরা হাতে'
                      : 'Surajit Dutta — Founder and Studio Owner of JUST A CLICK Photography & Wedding Studio holding his DSLR camera'
                  }
                  fallbackTitle={STUDIO_INFO.ownerNameEn}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#D6B77A]/25"
                />
              </div>

              <figcaption className="mt-4 text-center">
                <p className="font-serif-luxury text-lg font-medium text-[#F8F5EF]">
                  {lang === 'bn'
                    ? STUDIO_INFO.ownerNameBn
                    : STUDIO_INFO.ownerNameEn}
                </p>
                <p className="mt-0.5 text-[11px] tracking-[0.2em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? 'প্রতিষ্ঠাতা ও প্রধান ফটোগ্রাফার'
                    : 'Founder & Lead Photographer'}
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Verified Founder & Studio Ownership Details */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.28em] text-[#D6B77A] uppercase">
              {lang === 'bn'
                ? 'স্টুডিওর নেতৃত্বে'
                : 'Founder & Studio Owner'}
            </p>

            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-medium text-[#F8F5EF]">
              {lang === 'bn'
                ? STUDIO_INFO.ownerNameBn
                : STUDIO_INFO.ownerNameEn}
            </h2>

            <p className="mt-2 text-sm tracking-[0.14em] text-[#D6B77A]/90 uppercase">
              {lang === 'bn'
                ? STUDIO_INFO.brandFullBn
                : STUDIO_INFO.brandFullEn}
            </p>

            <div className="mt-6 h-px w-20 bg-[#D6B77A]/55" aria-hidden="true" />

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#B9B2A5]">
              {lang === 'bn'
                ? 'সুরজিৎ দত্তের পরিচালনায় কলকাতার দমদম ক্যান্টনমেন্টে অবস্থিত জাস্ট আ ক্লিক — ফটোগ্রাফি অ্যান্ড ওয়েডিং স্টুডিও বিবাহ, প্রি-ওয়েডিং, গায়ে হলুদ, রিসেপশন এবং পারিবারিক উৎসবের প্রতিটি আবেগঘন মুহূর্ত যত্ন ও শৈল্পিক দৃষ্টিভঙ্গিতে ধারণ করে।'
                : 'Led by Surajit Dutta from Dum Dum Cantonment, Kolkata, JUST A CLICK — Photography & Wedding Studio is dedicated to capturing authentic wedding traditions, pre-wedding stories, family milestones, and timeless celebrations across Kolkata and West Bengal.'}
            </p>

            <div className="mt-8 space-y-3.5 border-y border-[#D6B77A]/15 py-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-[#D6B77A] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[#F8F5EF]/90 leading-relaxed">
                  {lang === 'bn' ? STUDIO_INFO.addressBn : STUDIO_INFO.addressEn}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 text-[#D6B77A] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="text-[#F8F5EF] hover:text-[#D6B77A] tabular-nums transition-colors"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 text-[#D6B77A] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="text-[#F8F5EF] hover:text-[#D6B77A] break-all transition-colors"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D6B77A] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bn' ? 'হোয়াটসঅ্যাপে কথা বলুন' : 'Connect on WhatsApp'}
                </span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 border border-[#D6B77A]/45 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
              >
                <Phone className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'কল করুন' : 'Call Studio'}</span>
              </a>

              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center gap-2 border border-[#D6B77A]/45 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
              >
                <Mail className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
