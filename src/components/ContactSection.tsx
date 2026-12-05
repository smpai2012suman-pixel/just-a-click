import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Calendar,
  ExternalLink,
  Navigation,
  Instagram,
  Facebook,
  Youtube,
  User,
} from 'lucide-react';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  showHeader?: boolean;
}

export function ContactSection({ showHeader = true }: ContactSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E0E] border-t border-[#D6B77A]/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <SectionHeader
            kicker={t(UI_COPY.contactKicker)}
            heading={t(UI_COPY.contactHeading)}
            subtitle={
              lang === 'bn'
                ? 'আপনার ২০২৭ বিবাহ বা যেকোনো অনুষ্ঠানের ফটোগ্রাফি ও সিনেম্যাটোগ্রাফি নিয়ে কথা বলতে সরাসরি কল, হোয়াটসঅ্যাপ, ইমেইল করুন অথবা আমাদের দমদম ক্যান্টনমেন্ট স্টুডিওতে আসুন।'
                : 'Reach out directly to discuss your 2027 wedding dates, pre-wedding ideas, or bespoke photography and film requirements in Kolkata and across West Bengal.'
            }
          />
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Verified Studio & Owner Details Card */}
          <div className="lg:col-span-6 border border-[#D6B77A]/20 bg-[#141414] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D6B77A] uppercase">
                {lang === 'bn'
                  ? STUDIO_INFO.brandFullBn
                  : STUDIO_INFO.brandFullEn}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 sm:col-span-2">
                  <User
                    className="h-5 w-5 text-[#D6B77A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn'
                        ? 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী'
                        : 'Founder & Studio Owner'}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F8F5EF]">
                      {lang === 'bn'
                        ? `${STUDIO_INFO.ownerNameBn} (${STUDIO_INFO.ownerNameEn})`
                        : STUDIO_INFO.ownerNameEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:col-span-2">
                  <MapPin
                    className="h-5 w-5 text-[#D6B77A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'স্টুডিওর ঠিকানা' : 'Studio Address'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[#F8F5EF]">
                      {lang === 'bn'
                        ? STUDIO_INFO.addressBn
                        : STUDIO_INFO.addressEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="h-5 w-5 text-[#D6B77A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'ফোন ও হোয়াটসঅ্যাপ' : 'Phone & WhatsApp'}
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#F8F5EF] hover:text-[#D6B77A] tabular-nums transition-colors"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="h-5 w-5 text-[#D6B77A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'ইমেইল' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="mt-1 inline-block text-sm font-medium text-[#F8F5EF] hover:text-[#D6B77A] break-all transition-colors"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Verified Social Links */}
              <div className="mt-8 pt-6 border-t border-[#D6B77A]/15">
                <p className="text-xs uppercase tracking-[0.16em] text-[#B9B2A5] mb-3.5">
                  {lang === 'bn'
                    ? 'অফিশিয়াল সোশ্যাল মিডিয়া'
                    : 'Follow Our Studio'}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={STUDIO_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D6B77A]/30 bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[42px]"
                  >
                    <Instagram className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={STUDIO_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D6B77A]/30 bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[42px]"
                  >
                    <Facebook className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={STUDIO_INFO.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D6B77A]/30 bg-[#101010] px-4 py-2.5 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[42px]"
                  >
                    <Youtube className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 4 Working Direct Action Buttons */}
            <div className="mt-8 pt-7 border-t border-[#D6B77A]/15 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/40 px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
              >
                <Phone className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'এখনই কল করুন' : 'Call Now'}</span>
              </a>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/40 px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ করুন' : 'WhatsApp Us'}</span>
              </a>

              <a
                href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                  'Wedding Photography Enquiry — JUST A CLICK'
                )}`}
                className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/40 px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F8F5EF] uppercase hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[46px]"
              >
                <Mail className="h-4 w-4 text-[#D6B77A]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ইমেইল পাঠান' : 'Send Email'}</span>
              </a>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#D6B77A] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bn' ? '২০২৭ বিবাহ বুকিং' : '2027 Wedding Booking'}
                </span>
              </a>
            </div>
          </div>

          {/* Verified Interactive Google Maps Embed & Get Directions Card */}
          <div className="lg:col-span-6 border border-[#D6B77A]/20 bg-[#12110E] flex flex-col justify-between overflow-hidden">
            <div className="p-6 sm:p-8 pb-5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#D6B77A] uppercase">
                {lang === 'bn'
                  ? 'স্টুডিও লোকেশন · দমদম ক্যান্টনমেন্ট, কলকাতা'
                  : 'Studio Location · Dum Dum Cantonment, Kolkata'}
              </p>

              <h3 className="mt-2.5 font-serif-luxury text-2xl font-medium text-[#F8F5EF]">
                {lang === 'bn'
                  ? 'বিবেকানন্দ পল্লী, রবীন্দ্রনগর'
                  : 'Vivekananda Pally, Rabindra Nagar'}
              </h3>

              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B9B2A5]">
                {lang === 'bn' ? STUDIO_INFO.addressBn : STUDIO_INFO.addressEn}
              </p>
            </div>

            {/* Embedded Verified Google Map */}
            <div className="relative w-full flex-1 min-h-[270px] sm:min-h-[320px] border-y border-[#D6B77A]/20 bg-[#0B0B0B]">
              <iframe
                title={
                  lang === 'bn'
                    ? 'জাস্ট আ ক্লিক স্টুডিও — গুগল ম্যাপ লোকেশন'
                    : 'JUST A CLICK — Photography & Wedding Studio on Google Maps'
                }
                src={STUDIO_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full min-h-[270px] sm:min-h-[320px] border-0 opacity-95"
              />
            </div>

            <div className="p-6 sm:px-8 sm:py-6 flex flex-col sm:flex-row gap-3">
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#D6B77A] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bn' ? 'দিকনির্দেশনা দেখুন' : 'Get Directions'}
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
