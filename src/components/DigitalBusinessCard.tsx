import { useCallback, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Download,
  UserPlus,
  ExternalLink,
  Check,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  STUDIO_INFO,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import {
  downloadDigitalBusinessCardImage,
  downloadStudioVCard,
} from '../utils/vcard';
import { QrCodeCard } from './QrCodeCard';

export function DigitalBusinessCard() {
  const { lang } = useLanguage();
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [savedVcf, setSavedVcf] = useState(false);
  const [downloadedPng, setDownloadedPng] = useState(false);

  const handleQrReady = useCallback((url: string) => {
    setQrDataUrl(url);
  }, []);

  const handleSaveVCard = () => {
    downloadStudioVCard();
    setSavedVcf(true);
    window.setTimeout(() => setSavedVcf(false), 2600);
  };

  const handleDownloadCard = () => {
    downloadDigitalBusinessCardImage(qrDataUrl);
    setDownloadedPng(true);
    window.setTimeout(() => setDownloadedPng(false), 2600);
  };

  return (
    <section
      id="digital-card"
      className="scroll-mt-24 py-16 sm:py-24 bg-[#090909] border-t border-[#D6B77A]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D6B77A] uppercase">
            {lang === 'bn'
              ? 'ডিজিটাল বিজনেস কার্ড ও QR কোড'
              : 'Digital Business Card & QR Code'}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl font-medium text-[#F8F5EF]">
            {lang === 'bn'
              ? 'এক ক্লিকে স্টুডিওর কন্ট্যাক্ট সংরক্ষণ করুন।'
              : 'Save Studio Contact in One Tap.'}
          </h2>
        </div>

        {/* Luxury Black-and-Gold Digital Card Container */}
        <div className="relative border border-[#D6B77A]/40 bg-gradient-to-br from-[#161410] via-[#0D0D0D] to-[#12100C] p-6 sm:p-10 lg:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          {/* Subtle Architectural Corner Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#D6B77A]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#D6B77A]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#D6B77A]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#D6B77A]/70"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Side: Brand Identity, Verified Owner & Direct Actions */}
            <div className="lg:col-span-8">
              <div className="border-b border-[#D6B77A]/20 pb-6">
                <p className="text-xs tracking-[0.28em] text-[#D6B77A] uppercase">
                  {lang === 'bn'
                    ? STUDIO_INFO.brandFullBn
                    : 'Photography & Wedding Studio'}
                </p>
                <h3 className="mt-2 font-serif-luxury text-3xl sm:text-4xl font-medium tracking-[0.12em] text-[#F8F5EF]">
                  JUST A CLICK
                </h3>
                <p className="mt-2 text-sm text-[#B9B2A5]">
                  <span className="text-[#D6B77A] font-medium">
                    {lang === 'bn' ? 'স্বত্বাধিকারী:' : 'Owner:'}
                  </span>{' '}
                  <span className="text-[#F8F5EF] font-medium">
                    {lang === 'bn'
                      ? `${STUDIO_INFO.ownerNameBn} (${STUDIO_INFO.ownerNameEn})`
                      : STUDIO_INFO.ownerNameEn}
                  </span>
                </p>
              </div>

              {/* Verified Contact Details */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[#D6B77A] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'ফোন ও হোয়াটসঅ্যাপ' : 'Phone & WhatsApp'}
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-0.5 inline-block text-sm font-medium text-[#F8F5EF] hover:text-[#D6B77A] tabular-nums transition-colors"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="h-4 w-4 text-[#D6B77A] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'ইমেইল' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="mt-0.5 inline-block text-sm font-medium text-[#F8F5EF] hover:text-[#D6B77A] break-all transition-colors"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin
                    className="h-4 w-4 text-[#D6B77A] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#B9B2A5]">
                      {lang === 'bn' ? 'স্টুডিও ঠিকানা' : 'Studio Address'}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#F8F5EF]/95">
                      {lang === 'bn'
                        ? STUDIO_INFO.addressBn
                        : STUDIO_INFO.addressEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/35 bg-[#121212] px-3 py-3 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[44px]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'কল' : 'Call'}</span>
                </a>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.generalEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/35 bg-[#121212] px-3 py-3 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[44px]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                </a>

                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/35 bg-[#121212] px-3 py-3 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[44px]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
                </a>

                <a
                  href={STUDIO_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#D6B77A]/35 bg-[#121212] px-3 py-3 text-xs font-medium text-[#F8F5EF] hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors min-h-[44px]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D6B77A]" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'ম্যাপ' : 'Maps'}</span>
                  <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                </a>
              </div>

              {/* Save vCard (.vcf) & Download Digital Card PNG */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleSaveVCard}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#D6B77A] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090909] uppercase hover:bg-[#E6CB96] transition-colors min-h-[46px]"
                >
                  {savedVcf ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'bn' ? 'কন্ট্যাক্ট ফাইল ডাউনলোড হয়েছে' : 'Contact (.vcf) Downloaded'}
                      </span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'bn' ? 'কন্ট্যাক্ট সেভ করুন (.vcf)' : 'Save Contact (.vcf)'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCard}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#D6B77A]/50 px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#D6B77A] uppercase hover:bg-[#D6B77A] hover:text-[#090909] transition-colors min-h-[46px]"
                >
                  {downloadedPng ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'bn' ? 'কার্ড ডাউনলোড হয়েছে' : 'Card Image Downloaded'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'bn'
                          ? 'ডিজিটাল কার্ড ডাউনলোড'
                          : 'Download Digital Card'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side: Live Scannable QR Code */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <QrCodeCard onQrReady={handleQrReady} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
