import { STUDIO_INFO } from './whatsapp';

/**
 * Generates a standards-compliant vCard 3.0 (.vcf) string using only verified
 * Just A Click Photography & Wedding Studio details for mobile/desktop contacts import.
 */
export function generateStudioVCard(websiteUrl?: string): string {
  const safeSite =
    websiteUrl && websiteUrl.startsWith('http')
      ? websiteUrl
      : typeof window !== 'undefined'
        ? window.location.origin
        : '';

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:Dutta;Surajit;;;`,
    `FN:${STUDIO_INFO.ownerNameEn} — ${STUDIO_INFO.brandShort}`,
    `ORG:${STUDIO_INFO.brandFullEn}`,
    'TITLE:Founder & Studio Owner',
    `TEL;TYPE=CELL,VOICE,WHATSAPP:+919477468114`,
    `EMAIL;TYPE=PREF,INTERNET:${STUDIO_INFO.email}`,
    'ADR;TYPE=WORK:;;Vivekananda Pally\\, Rabindra Nagar\\, Dum Dum Cantonment\\, South Dum Dum;Kolkata;West Bengal;700065;India',
    safeSite ? `URL:${safeSite}` : null,
    `URL;TYPE=MAPS:${STUDIO_INFO.googleMapsUrl}`,
    `URL;TYPE=INSTAGRAM:${STUDIO_INFO.socials.instagram}`,
    `URL;TYPE=FACEBOOK:${STUDIO_INFO.socials.facebook}`,
    `URL;TYPE=YOUTUBE:${STUDIO_INFO.socials.youtube}`,
    `NOTE:${STUDIO_INFO.brandFullEn} | Owner: ${STUDIO_INFO.ownerNameEn} | WhatsApp: ${STUDIO_INFO.phoneDisplay}`,
    'END:VCARD',
  ].filter((line): line is string => Boolean(line));

  return lines.join('\r\n');
}

/**
 * Triggers a clean browser download of the studio's .vcf contact file.
 */
export function downloadStudioVCard(): void {
  const vcard = generateStudioVCard();
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Just-A-Click-Studio-Surajit-Dutta.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Generates and downloads a high-resolution luxury obsidian & champagne-gold
 * Digital Business Card PNG image using only verified studio details.
 */
export function downloadDigitalBusinessCardImage(qrDataUrl?: string | null): void {
  const canvas = document.createElement('canvas');
  const width = 1200;
  const height = 680;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    downloadStudioVCard();
    return;
  }

  // Deep obsidian background with subtle warm vignette
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#12110E');
  bg.addColorStop(0.55, '#090909');
  bg.addColorStop(1, '#14120D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Outer & inner champagne gold architectural borders
  ctx.strokeStyle = 'rgba(214, 183, 122, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  ctx.strokeStyle = 'rgba(214, 183, 122, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  // Subtle top gold accent line
  ctx.fillStyle = '#D6B77A';
  ctx.fillRect(76, 92, 68, 2);

  // Studio Brand Title
  ctx.fillStyle = '#F8F5EF';
  ctx.font = '600 50px Georgia, serif';
  ctx.fillText('JUST A CLICK', 76, 158);

  ctx.fillStyle = '#D6B77A';
  ctx.font = '500 18px sans-serif';
  ctx.fillText('PHOTOGRAPHY & WEDDING STUDIO', 76, 194);

  // Owner
  ctx.fillStyle = '#B9B2A5';
  ctx.font = '400 17px sans-serif';
  ctx.fillText('FOUNDER & STUDIO OWNER', 76, 256);

  ctx.fillStyle = '#F8F5EF';
  ctx.font = '500 30px Georgia, serif';
  ctx.fillText(STUDIO_INFO.ownerNameEn, 76, 296);

  // Divider
  ctx.fillStyle = 'rgba(214, 183, 122, 0.3)';
  ctx.fillRect(76, 330, 680, 1);

  // Contact Details
  ctx.font = '400 21px sans-serif';
  ctx.fillStyle = '#D6B77A';
  ctx.fillText('Phone / WhatsApp:', 76, 382);
  ctx.fillStyle = '#F8F5EF';
  ctx.fillText(STUDIO_INFO.phoneDisplay, 286, 382);

  ctx.fillStyle = '#D6B77A';
  ctx.fillText('Email:', 76, 424);
  ctx.fillStyle = '#F8F5EF';
  ctx.fillText(STUDIO_INFO.email, 286, 424);

  ctx.fillStyle = '#D6B77A';
  ctx.fillText('Studio Address:', 76, 472);
  ctx.fillStyle = '#E6E0D4';
  ctx.font = '400 19px sans-serif';
  ctx.fillText('Vivekananda Pally, Rabindra Nagar, Dum Dum Cantonment,', 76, 504);
  ctx.fillText('South Dum Dum, Kolkata, West Bengal, India — 700065.', 76, 534);

  ctx.fillStyle = '#B9B2A5';
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('“Your Story. Your Moments. Our Photography.”', 76, 598);

  const finalizeDownload = () => {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'Just-A-Click-Digital-Business-Card.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (qrDataUrl) {
    const qrImg = new Image();
    qrImg.onload = () => {
      ctx.fillStyle = '#F8F5EF';
      ctx.fillRect(884, 190, 224, 224);
      ctx.drawImage(qrImg, 894, 200, 204, 204);
      ctx.fillStyle = '#D6B77A';
      ctx.font = '500 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SCAN TO SAVE CONTACT', 996, 448);
      finalizeDownload();
    };
    qrImg.onerror = finalizeDownload;
    qrImg.src = qrDataUrl;
  } else {
    finalizeDownload();
  }
}
