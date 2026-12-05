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
            ? 'বাঙালি বিবাহ, ঐতিহ্যবাহী সিঁদুরদান, গাঁটছড়া, গায়ে হলুদ, প্রি-ওয়েডিং, রিসেপশন, কাপল এবং শিশু ফটোগ্রাফির বাস্তব স্টুডিও গ্যালারি।'
            : 'Explore authentic photographs captured by JUST A CLICK — Photography & Wedding Studio across Bengali weddings, rituals, pre-wedding sessions, haldi, receptions, couples, and baby milestones.'
        }
        image={STUDIO_MEDIA.heroWedding}
        imageAlt="Just A Click Photography & Wedding Studio Portfolio Showcase"
      />

      <PortfolioGallery showHeader={false} />
      <Booking2027Banner />
    </div>
  );
}
