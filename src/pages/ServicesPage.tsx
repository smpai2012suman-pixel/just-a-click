import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { Booking2027Banner } from '../components/Booking2027Banner';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';

export function ServicesPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.servicesKicker)}
        heading={t(UI_COPY.servicesHeading)}
        subtitle={
          lang === 'bn'
            ? 'বিবাহ ফটোগ্রাফি, সিনেম্যাটোগ্রাফি, প্রি-ওয়েডিং, গায়ে হলুদ, মেহেন্দি, রিসেপশন থেকে পারিবারিক অনুষ্ঠান ও অ্যালবাম—সকল ১৮টি পরিষেবা এক জায়গায়।'
            : 'Explore all 18 bespoke photography, cinematography, aerial drone, portrait, and heirloom album services offered across Kolkata and West Bengal.'
        }
        image={STUDIO_MEDIA.weddingAisleWide}
        imageAlt="Bengali newlywed couple walking beneath crimson wedding drapes and chandeliers"
      />

      <ServicesShowcase compactHome={false} showHeader={false} />
      <Booking2027Banner />
      <BookingEnquiryForm />
    </div>
  );
}
