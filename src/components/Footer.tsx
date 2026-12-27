import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Youtube,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import { STUDIO_LOGO_URL } from '../data/media';
import { QrCodeCard } from './QrCodeCard';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-[#D6B77A]/15 bg-[#090909] text-[#F8F5EF] pb-20 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-4 group"
            >
              <span className="inline-flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D6B77A]/50 bg-[#FAF9F6] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors group-hover:border-[#D6B77A]">
                <img
                  src={STUDIO_LOGO_URL}
                  alt="Just A Click Photography & Wedding Studio logo"
                  className="h-full w-full object-contain scale-[1.45]"
                />
              </span>
              <div>
                <span className="block font-serif-luxury text-2xl font-medium tracking-[0.18em] text-[#F8F5EF] group-hover:text-[#D6B77A] transition-colors">
                  JUST A CLICK
                </span>
                <span className="mt-1.5 block text-xs tracking-[0.2em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? STUDIO_INFO.brandFullBn
                    : 'Photography & Wedding Studio'}
                </span>
              </div>
            </Link>
            <p className="mt-4 text-xs text-[#B9B2A5]">
              {lang === 'bn'
                ? `স্বত্বাধিকারী: ${STUDIO_INFO.ownerNameBn}`
                : `Owner: ${STUDIO_INFO.ownerNameEn}`}
            </p>
            <p className="mt-4 font-serif-luxury text-base italic text-[#F8F5EF]/90">
              &ldquo;{t(UI_COPY.footerMotto)}&rdquo;
            </p>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#B9B2A5]">
              {t(UI_COPY.brandTaglineMain)} {t(UI_COPY.brandTaglineSecondary)}
            </p>

            {/* Official Verified Social Media Links */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp JUST A CLICK"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 text-[#D6B77A] hover:border-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JUST A CLICK on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/25 text-[#F8F5EF]/85 hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JUST A CLICK on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/25 text-[#F8F5EF]/85 hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JUST A CLICK on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/25 text-[#F8F5EF]/85 hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D6B77A] uppercase">
              {lang === 'bn' ? 'ওয়েবসাইট লিংক' : 'Explore Studio'}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#B9B2A5] hover:text-[#D6B77A] transition-colors"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact#digital-card"
                  className="text-sm text-[#B9B2A5] hover:text-[#D6B77A] transition-colors"
                >
                  {lang === 'bn' ? 'ডিজিটাল বিজনেস কার্ড' : 'Digital Business Card'}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="text-sm text-[#B9B2A5] hover:text-[#D6B77A] transition-colors"
                >
                  {lang === 'bn'
                    ? 'সিনেম্যাটিক ইন্ট্রো আবার দেখুন'
                    : 'Replay Opening Experience'}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Full Verified Address Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D6B77A] uppercase">
              {lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'Studio Concierge'}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#B9B2A5]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-[#D6B77A] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="leading-relaxed text-[#F8F5EF]/85">
                    {lang === 'bn'
                      ? STUDIO_INFO.addressBn
                      : STUDIO_INFO.addressEn}
                  </p>
                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#D6B77A] hover:underline"
                  >
                    <span>
                      {lang === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'View on Google Maps'}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-[#D6B77A] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 text-[#D6B77A] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="flex items-center gap-3 hover:text-[#D6B77A] transition-colors break-all"
                >
                  <Mail
                    className="h-4 w-4 text-[#D6B77A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-1 border border-[#D6B77A]/50 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[42px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.book2027Cta)}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Side Compact Scannable QR Code */}
          <div className="lg:col-span-2 flex flex-col items-start lg:items-end">
            <QrCodeCard compact />
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-8 border-t border-[#D6B77A]/12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B9B2A5]/80">
          <p>
            {lang === 'bn'
              ? `© ২০২৭ ${STUDIO_INFO.brandFullBn}। সর্বস্বত্ব সংরক্ষিত।`
              : `© 2027 ${STUDIO_INFO.brandFullEn}. All Rights Reserved.`}
          </p>
          <p>
            {lang === 'bn'
              ? 'দমদম ক্যান্টনমেন্ট, কলকাতা — ৭০০০৬৫ · ২০২৭ বিবাহ প্রি-বুকিং চলছে'
              : 'Dum Dum Cantonment, Kolkata — 700065 · 2027 Wedding Pre-Booking Open'}
          </p>
        </div>
      </div>
    </footer>
  );
}
