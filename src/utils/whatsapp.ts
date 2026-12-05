export const STUDIO_INFO = {
  brandShort: 'JUST A CLICK',
  brandFullEn: 'JUST A CLICK — Photography & Wedding Studio',
  brandFullBn: 'জাস্ট আ ক্লিক — ফটোগ্রাফি অ্যান্ড ওয়েডিং স্টুডিও',
  brandFull: 'JUST A CLICK — Photography & Wedding Studio',
  ownerNameEn: 'Surajit Dutta',
  ownerNameBn: 'সুরজিৎ দত্ত',
  locationEn: 'Kolkata, West Bengal, India',
  locationBn: 'কলকাতা, পশ্চিমবঙ্গ, ভারত',
  addressEn:
    'Vivekananda Pally, Rabindra Nagar, Dum Dum Cantonment, South Dum Dum, Kolkata, West Bengal, India — 700065.',
  addressBn:
    'বিবেকানন্দ পল্লী, রবীন্দ্রনগর, দমদম ক্যান্টনমেন্ট, দক্ষিণ দমদম, কলকাতা, পশ্চিমবঙ্গ — ৭০০০৬৫।',
  email: 'justaclickstudio@gmail.com',
  phoneDisplay: '+91 94774 68114',
  phoneHref: 'tel:+919477468114',
  whatsappNumber: '919477468114',
  whatsappBaseUrl: 'https://wa.me/919477468114',
  googleMapsUrl: 'https://maps.app.goo.gl/38CcrkxTAqJdcfUw7',
  /** Resolved directly from the supplied Google Maps link https://maps.app.goo.gl/38CcrkxTAqJdcfUw7 */
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=22.648983,88.412804&z=16&output=embed',
  /** Kept as alias so existing references remain compatible */
  mapsPlaceholderUrl: 'https://maps.app.goo.gl/38CcrkxTAqJdcfUw7',
  socials: {
    facebook: 'https://www.facebook.com/share/1cQHnaoACM/',
    instagram:
      'https://www.instagram.com/just_a_click_studio?cnvx=MWU2dGxtdmtyNWo3bw==',
    youtube: 'https://youtube.com/@justaclickstudio?si=y1Znn1zVgdIglsFi',
  },
  cloudinaryCollectionUrl:
    'https://collection.cloudinary.com/oze8bmch/ab29c4cc9b63d2ef5dbb9447aad128d9',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  return `${STUDIO_INFO.whatsappBaseUrl}?text=${encodeURIComponent(trimmed)}`;
}

/**
 * Generates a WhatsApp share URL (lets the visitor share a portfolio photograph's
 * public Cloudinary link and studio contact details with friends or family).
 */
export function buildWhatsAppImageShareUrl(params: {
  title: string;
  category: string;
  imageUrl: string;
}): string {
  const lines = [
    `${STUDIO_INFO.brandFullEn}`,
    `Photograph: ${params.title}`,
    `Category: ${params.category}`,
    `View Photo: ${params.imageUrl}`,
    `Contact: ${STUDIO_INFO.phoneDisplay}`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const WHATSAPP_MESSAGES = {
  booking2027:
    'Hello Just A Click! I am interested in booking wedding photography for 2027. Please share your packages and availability.',
  generalEnquiry:
    'Hello Just A Click Photography & Wedding Studio! I would love to enquire about your photography and cinematography services in Kolkata. Please share details.',
  preWedding:
    'Hello Just A Click! I am interested in planning a Pre-Wedding Photoshoot in Kolkata. Please share your availability and bespoke options.',
  filmsEnquiry:
    'Hello Just A Click! I would like to view your actual studio wedding film showreels and enquire about cinematic wedding cinematography.',
  serviceEnquiry: (serviceName: string) =>
    `Hello Just A Click! I am interested in your "${serviceName}" service. Please share details, availability, and customised options.`,
  packageEnquiry: (packageName: string) =>
    `Hello Just A Click! I would like to enquire about the "${packageName}" and discuss customised options for our upcoming celebration.`,
} as const;

export interface BookingEnquiryData {
  fullName: string;
  mobileNumber: string;
  email: string;
  weddingDate: string;
  eventType: string;
  weddingLocation: string;
  preferredService: string;
  additionalMessage: string;
}

export function buildEnquiryWhatsAppMessage(data: BookingEnquiryData): string {
  const lines = [
    'Hello JUST A CLICK — Photography & Wedding Studio!',
    'I would like to make a photography booking enquiry:',
    '',
    `Full Name: ${data.fullName.trim()}`,
    `Mobile Number: ${data.mobileNumber.trim()}`,
    data.email.trim() ? `Email Address: ${data.email.trim()}` : null,
    data.weddingDate.trim()
      ? `Event / Wedding Date: ${data.weddingDate.trim()}`
      : null,
    data.eventType.trim() ? `Event Type: ${data.eventType.trim()}` : null,
    data.weddingLocation.trim()
      ? `Event Location: ${data.weddingLocation.trim()}`
      : null,
    `Preferred Service: ${data.preferredService.trim()}`,
    data.additionalMessage.trim()
      ? `Message: ${data.additionalMessage.trim()}`
      : null,
    '',
    'Please share your availability and customised package details. Thank you!',
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}
