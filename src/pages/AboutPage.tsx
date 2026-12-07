import { STUDIO_MEDIA } from '../data/media';
import { UI_COPY } from '../data/studioContent';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { AboutSection } from '../components/AboutSection';
import { FounderProfileSection } from '../components/FounderProfileSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Booking2027Banner } from '../components/Booking2027Banner';
import { SectionHeader } from '../components/SectionHeader';

export function AboutPage() {
  const { lang, t } = useLanguage();

  const approachSteps =
    lang === 'bn'
      ? [
          {
            step: '০১.',
            title: 'আপনার গল্প শোনা',
            body: 'বিয়ের প্রতিটি অনুষ্ঠান, পারিবারিক ঐতিহ্য এবং আপনার পছন্দের ধরন বুঝে আমরা ফটোগ্রাফি ও ফিল্মের পরিকল্পনা শুরু করি।',
          },
          {
            step: '০২.',
            title: 'নীরব ও আন্তরিক উপস্থিতি',
            body: 'অনুষ্ঠানের স্বাভাবিক আনন্দ ব্যাহত না করে আমরা প্রতিটি আবেগ, হাসি এবং পবিত্র মুহূর্ত ক্যামেরায় ধরে রাখি।',
          },
          {
            step: '০৩.',
            title: 'চিরন্তন উপস্থাপনা',
            body: 'মার্জিত কালার টোন, নিখুঁত এডিটিং এবং যত্নে ডিজাইন করা ওয়েডিং অ্যালবামে আপনার স্মৃতিগুলো প্রাণ পায়।',
          },
        ]
      : [
          {
            step: '01.',
            title: 'Listening to Your Story',
            body: 'Every celebration begins with an unhurried conversation about your Bengali or Indian wedding rituals, family dynamics, and aesthetic sensibilities.',
          },
          {
            step: '02.',
            title: 'Unobtrusive Presence',
            body: 'On your wedding days, we move calmly beside you—guiding portraits gently while preserving spontaneous laughter, rituals, and blessings naturally.',
          },
          {
            step: '03.',
            title: 'Heirloom Curation',
            body: 'From timeless color grading to editorial wedding album layout, every image and film frame is crafted to age with quiet elegance.',
          },
        ];

  return (
    <div>
      <PageHero
        kicker={t(UI_COPY.aboutKicker)}
        heading={t(UI_COPY.aboutHeading)}
        subtitle={
          lang === 'bn'
            ? 'Just A Click Photography & Wedding Studio — কলকাতার ভালোবাসা, ঐতিহ্য এবং মানবিক অনুভূতির শৈল্পিক দলিল।'
            : 'Just A Click Photography & Wedding Studio in Kolkata — dedicated to preserving the genuine emotion, grace, and heritage of every wedding celebration.'
        }
        image={STUDIO_MEDIA.hinduRitual}
        imageAlt="Bengali bride and groom smiling while lifting their sacred Gatchhora knot during their wedding ceremony"
      />

      <AboutSection showReadMore={false} />
      <FounderProfileSection />

      {/* Studio Creative Process Section */}
      <section className="py-20 sm:py-28 bg-[#090909]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={lang === 'bn' ? 'আমাদের কাজের ধারা' : 'Our Editorial Approach'}
            heading={
              lang === 'bn'
                ? 'প্রথম আলাপ থেকে প্রিমিয়াম ওয়েডিং অ্যালবাম পর্যন্ত।'
                : 'From First Conversation to Heirloom Keepsake.'
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {approachSteps.map((item) => (
              <div
                key={item.step}
                className="border border-[#D6B77A]/20 bg-[#121212] p-8"
              >
                <span className="font-serif-luxury text-lg text-[#D6B77A] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif-luxury text-2xl font-medium text-[#F8F5EF]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B2A5]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <TestimonialsSection />
      <Booking2027Banner />
    </div>
  );
}
