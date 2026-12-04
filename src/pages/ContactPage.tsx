import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { ContactSection } from '../components/ContactSection';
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
            ? 'কলকাতা, পশ্চিমবঙ্গ — আপনার ২০২৭ সালের বিবাহ ফটোগ্রাফি ও সিনেম্যাটোগ্রাফি বুকিংয়ের জন্য সরাসরি যোগাযোগ করুন।'
            : 'Connect directly with Just A Click Photography & Wedding Studio in Kolkata via phone, WhatsApp, email, or our tailored booking enquiry form.'
        }
        image={STUDIO_MEDIA.bridalPortrait}
        imageAlt="Fine-art Bengali bridal portrait in warm light — editorial visual sample"
      />

      <ContactSection showHeader={false} />
      <BookingEnquiryForm />
      <FaqAccordion />
    </div>
  );
}
