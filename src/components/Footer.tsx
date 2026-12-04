import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Instagram, Youtube, Facebook } from 'lucide-react';
import { NAV_ITEMS, UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const { lang, t } = useLanguage();
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialPlaceholder = (network: string) => {
    setSocialNotice(
      lang === 'bn'
        ? `${network} অফিসিয়াল প্রোফাইল লিংক শীঘ্রই যুক্ত হবে। ততক্ষণ সরাসরি হোয়াটসঅ্যাপে (+91 94774 68114) আমাদের সাথে যোগাযোগ করুন।`
        : `${network} official handle placeholder — connect with us directly on WhatsApp (+91 94774 68114) for our latest wedding galleries.`
    );
  };

  return (
    <footer className="border-t border-[#D6B77A]/15 bg-[#090909] text-[#F8F5EF] pb-20 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-serif-luxury text-2xl font-medium tracking-[0.18em] text-[#F8F5EF]"
            >
              JUST A CLICK
            </Link>
            <p className="mt-2 text-xs tracking-[0.24em] text-[#D6B77A] uppercase">
              Photography &amp; Wedding Studio
            </p>
            <p className="mt-5 font-serif-luxury text-lg italic text-[#F8F5EF]/90">
              &ldquo;{t(UI_COPY.footerMotto)}&rdquo;
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B9B2A5]">
              {t(UI_COPY.brandTaglineMain)} {t(UI_COPY.brandTaglineSecondary)}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Just A Click"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/35 text-[#D6B77A] hover:border-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#090909] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Instagram')}
                aria-label="Instagram Studio Placeholder"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/20 text-[#B9B2A5] hover:border-[#D6B77A]/50 hover:text-[#D6B77A] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('YouTube')}
                aria-label="YouTube Studio Placeholder"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/20 text-[#B9B2A5] hover:border-[#D6B77A]/50 hover:text-[#D6B77A] transition-colors"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Facebook')}
                aria-label="Facebook Studio Placeholder"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D6B77A]/20 text-[#B9B2A5] hover:border-[#D6B77A]/50 hover:text-[#D6B77A] transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {socialNotice ? (
              <p className="mt-3 max-w-md border border-[#D6B77A]/25 bg-[#151412] px-3 py-2 text-xs leading-relaxed text-[#D6B77A]">
                {socialNotice}
              </p>
            ) : (
              <p className="mt-2.5 text-[11px] text-[#B9B2A5]/70">
                {lang === 'bn'
                  ? 'সোশ্যাল মিডিয়া প্রোফাইল প্লেসহোল্ডার (স্টুডিও লিংক যুক্ত করার জন্য প্রস্তুত)'
                  : 'Social icons are studio placeholders ready for official Instagram, YouTube & Facebook links.'}
              </p>
            )}
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D6B77A] uppercase">
              {lang === 'bn' ? 'ওয়েবসাইট লিংক' : 'Explore Studio'}
            </h3>
            <ul className="mt-5 space-y-3">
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
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="text-sm text-[#B9B2A5] hover:text-[#D6B77A] transition-colors"
                >
                  {lang === 'bn' ? 'সিনেম্যাটিক ইন্ট্রো আবার দেখুন' : 'Replay Opening Experience'}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D6B77A] uppercase">
              {lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'Studio Concierge'}
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#B9B2A5]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D6B77A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'bn' ? STUDIO_INFO.locationBn : STUDIO_INFO.locationEn}
                </span>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex items-center gap-3 hover:text-[#D6B77A] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D6B77A] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="flex items-center gap-3 hover:text-[#D6B77A] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#D6B77A] shrink-0" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.booking2027)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 border border-[#D6B77A]/50 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[42px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.book2027Cta)}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-8 border-t border-[#D6B77A]/12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B9B2A5]/80">
          <p>
            {lang === 'bn'
              ? '© ২০২৭ Just A Click Photography & Wedding Studio. সর্বস্বত্ব সংরক্ষিত।'
              : '© 2027 Just A Click Photography & Wedding Studio. All Rights Reserved.'}
          </p>
          <p>
            {lang === 'bn'
              ? 'কলকাতা, পশ্চিমবঙ্গ, ভারত · ২০২৭ বিবাহ প্রি-বুকিং চলছে'
              : 'Kolkata, West Bengal, India · 2027 Wedding Pre-Booking Open'}
          </p>
        </div>
      </div>
    </footer>
  );
}
