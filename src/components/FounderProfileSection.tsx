import { Camera, Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';

export function FounderProfileSection() {
  const { lang } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-y border-[#D6B77A]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Honest Studio Owner Portrait Slot (No Fake/Generated Person Image) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto border border-[#D6B77A]/35 bg-gradient-to-b from-[#171511] via-[#101010] to-[#0A0A0A] p-6 flex flex-col items-center justify-center text-center">
              {/* Subtle Gold Architectural Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#D6B77A]/18"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#D6B77A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#D6B77A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#D6B77A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#D6B77A]/65"
              />

              <div className="relative z-10 flex h-20 w-20 items-center justify-center border border-[#D6B77A]/40 bg-[#090909]/80 text-[#D6B77A]">
                <Camera className="h-8 w-8" aria-hidden="true" />
              </div>

              <p className="relative z-10 mt-6 font-serif-luxury text-2xl font-medium text-[#F8F5EF]">
                {lang === 'bn'
                  ? STUDIO_INFO.ownerNameBn
                  : STUDIO_INFO.ownerNameEn}
              </p>

              <p className="relative z-10 mt-1.5 text-xs tracking-[0.2em] text-[#D6B77A] uppercase">
                {lang === 'bn'
                  ? 'প্রতিষ্ঠাতা ও স্টুডিও স্বত্বাধিকারী'
                  : 'Founder & Studio Owner'}
              </p>

              <div className="relative z-10 mt-6 max-w-xs border border-[#D6B77A]/20 bg-[#090909]/75 px-4 py-3">
                <p className="text-[11px] leading-relaxed text-[#B9B2A5]">
                  {lang === 'bn'
                    ? 'স্বত্বাধিকারীর পোর্ট্রেট স্লট — স্টুডিও মালিক সুরজিৎ দত্তের আসল ছবি এখানে যুক্ত করার জন্য সংরক্ষিত।'
                    : 'Owner Portrait Slot — Reserved for uploading the actual portrait photograph of Surajit Dutta.'}
                </p>
              </div>
            </div>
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
