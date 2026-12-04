import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { Booking2027Banner } from '../components/Booking2027Banner';

export function PortfolioPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.portfolioKicker)}
        heading={t(UI_COPY.portfolioHeading)}
        subtitle={
          lang === 'bn'
            ? 'বাঙালি বিবাহ, ঐতিহ্যবাহী আচার, ব্রাইডাল পোর্ট্রেট, প্রি-ওয়েডিং, হলুদ-মেহেন্দি, রিসেপশন এবং ক্যান্ডিড মুহূর্তের কিউরেটেড স্যাম্পল গ্যালারি।'
            : 'Browse curated Indian and Bengali wedding visual samples across all eight signature categories. Click any frame to explore in full-screen lightbox view.'
        }
        image={STUDIO_MEDIA.heroWedding}
        imageAlt="Bengali wedding couple beneath heritage Kolkata arches — editorial visual sample"
      />

      <PortfolioGallery showHeader={false} />
      <Booking2027Banner />
    </div>
  );
}
