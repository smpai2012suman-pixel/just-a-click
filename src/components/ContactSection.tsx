import { Phone, Mail, MapPin, MessageCircle, Calendar, ExternalLink } from 'lucide-react';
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
                ? 'আপনার ২০২৭ বিবাহ বা যেকোনো অনুষ্ঠানের ফটোগ্রাফি ও সিনেম্যাটোগ্রাফি নিয়ে কথা বলতে সরাসরি কল, হোয়াটসঅ্যাপ বা ইমেইল করুন।'
                : 'Reach out directly to discuss your 2027 wedding dates, pre-wedding ideas, or bespoke photography and film requirements in Kolkata and across West Bengal.'
            }
          />
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Verified Studio Details Card */}
          <div className="lg:col-span-7 border border-[#D6B77A]/20 bg-[#141414] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D6B77A] uppercase">
                {STUDIO_INFO.brandFull}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="h-5 w-5 text-[#D6B77A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'অবস্থান' : 'Location'}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F8F5EF]">
                      {lang === 'bn'
                        ? STUDIO_INFO.locationBn
                        : STUDIO_INFO.locationEn}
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
                      {lang === 'bn' ? 'মোবাইল ও হোয়াটসঅ্যাপ' : 'Phone & WhatsApp'}
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#F8F5EF] hover:text-[#D6B77A] tabular-nums transition-colors"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:col-span-2">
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
            </div>

            {/* 4 Working Direct Action Buttons */}
            <div className="mt-10 pt-8 border-t border-[#D6B77A]/15 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                  'Wedding Photography Enquiry — Just A Click'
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

          {/* Google Maps Kolkata Location Placeholder Card */}
          <div className="lg:col-span-5 border border-[#D6B77A]/20 bg-[#12110E] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D6B77A] uppercase">
                {lang === 'bn'
                  ? 'স্টুডিও লোকেশন · গুগল ম্যাপ প্লেসহোল্ডার'
                  : 'Studio Location · Google Maps Placeholder'}
              </p>

              <h3 className="mt-4 font-serif-luxury text-2xl font-medium text-[#F8F5EF]">
                {lang === 'bn'
                  ? 'কলকাতা, পশ্চিমবঙ্গ, ভারত'
                  : 'Kolkata, West Bengal, India'}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#B9B2A5]">
                {lang === 'bn'
                  ? 'স্টুডিওর সুনির্দিষ্ট রাস্তার ঠিকানা যুক্ত না হওয়া পর্যন্ত এখানে কলকাতা লোকেশন ম্যাপ লিংক দেওয়া হয়েছে। সাক্ষাতের সময় নির্ধারণ করতে অনুগ্রহ করে কল বা হোয়াটসঅ্যাপ করুন।'
                  : 'Exact studio street address will be pinned here once supplied. We serve weddings across Kolkata and West Bengal — please call or message on WhatsApp to schedule a personal consultation.'}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D6B77A]/15">
              <a
                href={STUDIO_INFO.mapsPlaceholderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#D6B77A]/50 px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[46px]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'bn'
                    ? 'গুগল ম্যাপে কলকাতা দেখুন'
                    : 'Open Kolkata on Google Maps'}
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
