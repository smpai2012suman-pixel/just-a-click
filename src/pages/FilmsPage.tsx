import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { CinematicFilmsShowcase } from '../components/CinematicFilmsShowcase';
import { Booking2027Banner } from '../components/Booking2027Banner';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';

export function FilmsPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.filmsKicker)}
        heading={t(UI_COPY.filmsHeading)}
        subtitle={
          lang === 'bn'
            ? 'ওয়েডিং হাইলাইটস, সিনেম্যাটিক বিবাহ চলচ্চিত্র, প্রি-ওয়েডিং ফিল্ম, কাপল স্টোরি এবং টিজার—যেখানে প্রতিটি দৃশ্য কথা বলে।'
            : 'Discover our five signature wedding film formats—Wedding Highlights, Cinematic Wedding Films, Pre-Wedding Films, Couple Stories, and Wedding Teasers.'
        }
        image={STUDIO_MEDIA.royalReception}
        imageAlt="Bengali reception couple embracing in royal purple Banarasi and crimson velvet stole before floral arch"
      />

      <CinematicFilmsShowcase showHeader={false} />
      <Booking2027Banner />
      <BookingEnquiryForm />
    </div>
  );
}
