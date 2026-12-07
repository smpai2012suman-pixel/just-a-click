import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { ContactSection } from '../components/ContactSection';
import { DigitalBusinessCard } from '../components/DigitalBusinessCard';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';

export function ContactPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.contactKicker)}
        heading={t(UI_COPY.contactHeading)}
        subtitle={
          lang === 'bn'
            ? 'বিবেকানন্দ পল্লী, রবীন্দ্রনগর, দমদম ক্যান্টনমেন্ট, কলকাতা — ৭০০০৬৫। সরাসরি কল, হোয়াটসঅ্যাপ, ডিজিটাল বিজনেস কার্ড বা বুকিং ফর্মের মাধ্যমে যোগাযোগ করুন।'
            : 'Vivekananda Pally, Rabindra Nagar, Dum Dum Cantonment, Kolkata — 700065. Connect directly via phone, WhatsApp, email, Google Maps, or our Digital Business Card.'
        }
        image={STUDIO_MEDIA.bridalWide}
        imageAlt="Bengali bride in crimson veil, chandan art, and gold jewellery during Sindoor Daan"
      />

      <ContactSection showHeader={false} />
      <DigitalBusinessCard />
      <BookingEnquiryForm />
      <FaqAccordion />
    </div>
  );
}
