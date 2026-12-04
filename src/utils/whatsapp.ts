export const STUDIO_INFO = {
  brandShort: 'JUST A CLICK',
  brandFull: 'Just A Click Photography & Wedding Studio',
  locationEn: 'Kolkata, West Bengal, India',
  locationBn: 'কলকাতা, পশ্চিমবঙ্গ, ভারত',
  email: 'justaclickstudio@gmail.com',
  phoneDisplay: '+91 94774 68114',
  phoneHref: 'tel:+919477468114',
  whatsappNumber: '919477468114',
  whatsappBaseUrl: 'https://wa.me/919477468114',
  mapsPlaceholderUrl:
    'https://www.google.com/maps/search/?api=1&query=Kolkata,+West+Bengal,+India',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  return `${STUDIO_INFO.whatsappBaseUrl}?text=${encodeURIComponent(trimmed)}`;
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
    'Hello Just A Click Photography & Wedding Studio!',
    'I would like to make a photography booking enquiry:',
    '',
    `Full Name: ${data.fullName.trim()}`,
    `Mobile Number: ${data.mobileNumber.trim()}`,
    data.email.trim() ? `Email Address: ${data.email.trim()}` : null,
    `Event / Wedding Date: ${data.weddingDate.trim()}`,
    `Event Type: ${data.eventType.trim()}`,
    `Wedding Location: ${data.weddingLocation.trim()}`,
    `Preferred Service: ${data.preferredService.trim()}`,
    data.additionalMessage.trim()
      ? `Additional Message: ${data.additionalMessage.trim()}`
      : null,
    '',
    'Please let me know your availability and customised package details. Thank you!',
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}
