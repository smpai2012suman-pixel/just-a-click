import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface QrCodeCardProps {
  compact?: boolean;
  onQrReady?: (dataUrl: string) => void;
}

export function QrCodeCard({ compact = false, onQrReady }: QrCodeCardProps) {
  const { lang } = useLanguage();
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [targetUrl, setTargetUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : '';
    const destination = origin
      ? `${origin}/contact#digital-card`
      : 'https://wa.me/919477468114';

    setTargetUrl(destination);

    QRCode.toDataURL(destination, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: compact ? 180 : 280,
      color: {
        dark: '#090909',
        light: '#F8F5EF',
      },
    })
      .then((url) => {
        if (!active) return;
        setQrDataUrl(url);
        onQrReady?.(url);
      })
      .catch(() => {
        if (!active) return;
        setQrDataUrl(null);
      });

    return () => {
      active = false;
    };
  }, [compact, onQrReady]);

  const label =
    lang === 'bn' ? 'কন্ট্যাক্ট সেভ করতে স্ক্যান করুন' : 'Scan to Save Contact';

  if (compact) {
    return (
      <div className="inline-flex flex-col items-center border border-[#D6B77A]/30 bg-[#12110E] p-3.5 text-center">
        <div className="bg-[#F8F5EF] p-1.5 shadow-sm">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={
                lang === 'bn'
                  ? 'জাস্ট আ ক্লিক ডিজিটাল কন্ট্যাক্ট কার্ড QR কোড'
                  : 'Just A Click Studio Digital Contact Card QR Code'
              }
              width={112}
              height={112}
              className="h-28 w-28 block"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center bg-[#F8F5EF] text-[#090909]/60">
              <QrCode className="h-8 w-8" aria-hidden="true" />
            </div>
          )}
        </div>
        <p className="mt-2.5 text-[11px] font-medium tracking-[0.12em] text-[#D6B77A] uppercase">
          {label}
        </p>
        <p className="mt-0.5 text-[10px] text-[#B9B2A5]">
          {lang === 'bn' ? 'ডিজিটাল বিজনেস কার্ড' : 'Digital Business Card'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center border border-[#D6B77A]/30 bg-[#0E0D0B] p-6 text-center">
      <div className="border border-[#D6B77A]/40 bg-[#F8F5EF] p-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={
              lang === 'bn'
                ? 'জাস্ট আ ক্লিক স্টুডিও কন্ট্যাক্ট QR কোড'
                : 'Just A Click Photography & Wedding Studio Contact QR Code'
            }
            width={184}
            height={184}
            className="h-44 w-44 sm:h-48 sm:w-48 block"
          />
        ) : (
          <div className="flex h-44 w-44 items-center justify-center bg-[#F8F5EF] text-[#090909]/60">
            <QrCode className="h-10 w-10" aria-hidden="true" />
          </div>
        )}
      </div>

      <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#D6B77A] uppercase">
        {label}
      </p>
      <p className="mt-1.5 max-w-[230px] text-[11px] leading-relaxed text-[#B9B2A5]">
        {lang === 'bn'
          ? 'মোবাইল ক্যামেরায় স্ক্যান করে সরাসরি আমাদের ডিজিটাল বিজনেস কার্ড ও কন্ট্যাক্ট খুলুন।'
          : 'Scan with any smartphone camera to open this digital contact card instantly.'}
      </p>
      {targetUrl && (
        <p className="mt-2 max-w-[230px] truncate text-[10px] text-[#B9B2A5]/65" title={targetUrl}>
          {targetUrl.replace(/^https?:\/\//, '')}
        </p>
      )}
    </div>
  );
}
