import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { PackagesShowcase } from '../components/PackagesShowcase';
import { Booking2027Banner } from '../components/Booking2027Banner';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { FaqAccordion } from '../components/FaqAccordion';

export function PackagesPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.packagesKicker)}
        heading={t(UI_COPY.packagesHeading)}
        subtitle={
          lang === 'bn'
            ? 'এসেনশিয়াল, প্রিমিয়াম এবং লাক্সারি সিনেম্যাটিক প্যাকেজ—আপনার অনুষ্ঠানের দিন ও চাহিদা অনুযায়ী প্রতিটি প্যাকেজ কাস্টমাইজ করা হয়।'
            : 'Essential, Premium, and Luxury Cinematic collections tailored personally around your ceremonies, days of celebration, and visual goals.'
        }
        image={STUDIO_MEDIA.preWeddingKolkata}
        imageAlt="Couple touching foreheads at golden sunset during an outdoor pre-wedding session"
      />

      <PackagesShowcase showHeader={false} />
      <Booking2027Banner />
      <BookingEnquiryForm />
      <FaqAccordion />
    </div>
  );
}
