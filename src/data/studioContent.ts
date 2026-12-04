import { STUDIO_MEDIA } from './media';

export type Language = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export const WELCOME_SCRIPTS: BilingualText = {
  en: 'Welcome to Just A Click Photography and Wedding Studio. We capture your most beautiful moments and turn them into timeless memories. Our 2027 wedding bookings are now open. Explore our world of photography.',
  bn: 'স্বাগতম Just A Click Photography and Wedding Studio-তে। জীবনের প্রতিটি বিশেষ মুহূর্তকে আমরা ক্যামেরায় ধরে রাখি সুন্দর স্মৃতি হিসেবে। ২০২৭ সালের বিয়ের ফটোগ্রাফির বুকিং শুরু হয়েছে। আজই যোগাযোগ করুন।',
};

export interface NavItem {
  path: string;
  label: BilingualText;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: { en: 'HOME', bn: 'হোম' } },
  { path: '/about', label: { en: 'ABOUT', bn: 'আমাদের পরিচয়' } },
  { path: '/services', label: { en: 'SERVICES', bn: 'পরিষেবা' } },
  { path: '/portfolio', label: { en: 'PORTFOLIO', bn: 'ফটোগ্যালারি' } },
  { path: '/films', label: { en: 'FILMS', bn: 'সিনেম্যাটিক ফিল্ম' } },
  { path: '/packages', label: { en: 'PACKAGES', bn: 'প্যাকেজ' } },
  { path: '/contact', label: { en: 'CONTACT', bn: 'যোগাযোগ' } },
];

export interface ServiceItem {
  id: string;
  number: string;
  category: 'wedding' | 'rituals' | 'portraits' | 'celebrations';
  title: BilingualText;
  shortDescription: BilingualText;
  fullDescription: BilingualText;
  highlights: { en: string[]; bn: string[] };
  image: string;
  imagePosition?: string;
  alt: BilingualText;
}

export const SERVICE_CATEGORIES: {
  id: 'all' | 'wedding' | 'rituals' | 'portraits' | 'celebrations';
  label: BilingualText;
}[] = [
  { id: 'all', label: { en: 'All 18 Services', bn: 'সকল ১৮টি পরিষেবা' } },
  { id: 'wedding', label: { en: 'Weddings & Cinema', bn: 'বিবাহ ও সিনেমা' } },
  { id: 'rituals', label: { en: 'Pre-Wedding & Rituals', bn: 'প্রি-ওয়েডিং ও আচার' } },
  { id: 'portraits', label: { en: 'Bridal & Couple Portraits', bn: 'ব্রাইডাল ও কাপল পোর্ট্রেট' } },
  { id: 'celebrations', label: { en: 'Family & Heirloom Craft', bn: 'পরিবার ও অ্যালবাম' } },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'wedding-photography',
    number: '01',
    category: 'wedding',
    title: { en: 'Wedding Photography', bn: 'বিবাহ ফটোগ্রাফি' },
    shortDescription: {
      en: 'Complete storytelling of Bengali and Indian weddings, capturing every sacred vow, tender tear, and joyous family embrace.',
      bn: 'বাঙালি ও ভারতীয় বিয়ের প্রতিটি পবিত্র আচার, আবেগ এবং পরিবারের আনন্দের মুহূর্তের পরিপূর্ণ ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'From quiet bridal preparations to the grandeur of Shubho Drishti, Mala Badal, and Sindoor Daan, we document your wedding day with artistic sensitivity and respect for every family tradition.',
      bn: 'কনের সাজ থেকে শুরু করে শুভদৃষ্টি, মালাবদল ও সিঁদুরদান—আপনার বিয়ের প্রতিটি অধ্যায় আমরা গভীর যত্ন ও শৈল্পিক দৃষ্টিভঙ্গিতে ফ্রেমবন্দি করি।',
    },
    highlights: {
      en: ['Sacred wedding rituals', 'Emotional family portraits', 'Editorial couple frames'],
      bn: ['পবিত্র বিবাহ আচার', 'পরিবারের আবেগঘন মুহূর্ত', 'এডিটোরিয়াল কাপল ফ্রেম'],
    },
    image: STUDIO_MEDIA.heroWedding,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a Bengali bride and groom in a heritage Kolkata courtyard',
      bn: 'কলকাতার ঐতিহ্যবাহী প্রাঙ্গণে বাঙালি বর-কনের বিবাহ ফটোগ্রাফি স্যাম্পল',
    },
  },
  {
    id: 'wedding-cinematography',
    number: '02',
    category: 'wedding',
    title: { en: 'Wedding Cinematography', bn: 'বিবাহ সিনেম্যাটোগ্রাফি' },
    shortDescription: {
      en: 'Atmospheric, emotion-led wedding films crafted with evocative pacing, natural audio moments, and timeless visual grading.',
      bn: 'আবেগঘন গল্প, প্রাণবন্ত দৃশ্য এবং সিনেম্যাটিক রঙের ছোঁয়ায় নির্মিত বিয়ের বিশেষ ফিল্ম।',
    },
    fullDescription: {
      en: 'We weave fleeting glances, laughter, rituals, and music into a deeply personal wedding film you will return to for decades.',
      bn: 'হাসি, আবেগ, সুর এবং বিয়ের প্রতিটি বিশেষ মুহূর্তকে আমরা একটি হৃদয়স্পর্শী সিনেম্যাটিক গল্পে রূপ দিই।',
    },
    highlights: {
      en: ['Cinematic storytelling', 'Wedding teasers & highlights', 'Full ceremony narratives'],
      bn: ['সিনেম্যাটিক গল্পবুনন', 'ওয়েডিং টিজার ও হাইলাইটস', 'সম্পূর্ণ অনুষ্ঠানের ডকুমেন্টেশন'],
    },
    image: STUDIO_MEDIA.royalReception,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a luxury Indian wedding reception film frame under warm fairy lights',
      bn: 'আলোকসজ্জিত রিসেপশন হলে সিনেম্যাটিক বিবাহ ফিল্মের স্যাম্পল দৃশ্য',
    },
  },
  {
    id: 'candid-photography',
    number: '03',
    category: 'wedding',
    title: { en: 'Candid Photography', bn: 'ক্যান্ডিড ফটোগ্রাফি' },
    shortDescription: {
      en: 'Unscripted laughter, quiet glances, and genuine human emotion preserved naturally without interrupting the flow of your day.',
      bn: 'কোনো কৃত্রিমতা ছাড়াই স্বাভাবিক হাসি, চোখের ভাষা এবং অকৃত্রিম আবেগের মুহূর্ত ধরা।',
    },
    fullDescription: {
      en: 'The finest wedding memories happen between posed frames. Our candid approach remains unobtrusive so you and your loved ones stay fully present in the celebration.',
      bn: 'পোজের বাইরে থাকা স্বতঃস্ফূর্ত মুহূর্তগুলোই সবচেয়ে মূল্যবান। আমরা নীরবে ও সাবলীলভাবে সেই প্রকৃত অনুভূতিগুলো ক্যামেরায় ধরে রাখি।',
    },
    highlights: {
      en: ['Natural unscripted expressions', 'Intimate family interactions', 'Story-first documentary framing'],
      bn: ['স্বতঃস্ফূর্ত অভিব্যক্তি', 'পরিবারের অন্তরঙ্গ মুহূর্ত', 'গল্পনির্ভর ডকুমেন্টারি ফ্রেমিং'],
    },
    image: STUDIO_MEDIA.haldiMehendi,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a candid smiling Indian bride amidst floating marigold petals',
      bn: 'গাঁদা ফুলের পাপড়ির মাঝে হাস্যোজ্জ্বল কনের ক্যান্ডিড ফটোগ্রাফি স্যাম্পল',
    },
  },
  {
    id: 'traditional-photography',
    number: '04',
    category: 'wedding',
    title: { en: 'Traditional Photography', bn: 'ঐতিহ্যবাহী ফটোগ্রাফি' },
    shortDescription: {
      en: 'Respectful, thorough documentation of every guest, elder blessing, ritual detail, and timeless family group portrait.',
      bn: 'প্রত্যেক অতিথি, গুরুজনদের আশীর্বাদ, শাস্ত্রীয় আচার এবং পারিবারিক গ্রুপ ছবির নিখুঁত সংরক্ষণ।',
    },
    fullDescription: {
      en: 'Ensuring no relative, ritual step, or ceremonial detail is missed—preserving a complete visual archive for your entire family.',
      bn: 'বিয়ের কোনো প্রিয়জন বা রীতিনীতি যেন বাদ না পড়ে—পুরো পরিবারের জন্য একটি সম্পূর্ণ স্মৃতির দলিল তৈরি করি।',
    },
    highlights: {
      en: ['Complete ritual coverage', 'Family & elder portraits', 'Well-lit classic compositions'],
      bn: ['সম্পূর্ণ আচার-অনুষ্ঠান কভারেজ', 'পরিবার ও গুরুজনদের পোর্ট্রেট', 'ক্ল্যাসিক ও পরিচ্ছন্ন কম্পোজিশন'],
    },
    image: STUDIO_MEDIA.hinduRitual,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a traditional Bengali Hindu wedding ceremony by the sacred fire',
      bn: 'হোমাগ্নির পাশে ঐতিহ্যবাহী বাঙালি বিবাহ অনুষ্ঠানের স্যাম্পল ছবি',
    },
  },
  {
    id: 'pre-wedding-photoshoot',
    number: '05',
    category: 'rituals',
    title: { en: 'Pre-Wedding Photoshoot', bn: 'প্রি-ওয়েডিং ফটোশুট' },
    shortDescription: {
      en: 'Romantic, editorial couple sessions across Kolkata heritage landmarks, serene riverfronts, and scenic destinations.',
      bn: 'কলকাতার ঐতিহ্যবাহী স্থাপত্য, নদীর তীর এবং মনোরম লোকেশনে রোমান্টিক প্রি-ওয়েডিং ফটোশুট।',
    },
    fullDescription: {
      en: 'Celebrate your chemistry before the wedding whirlwind begins. We guide you through relaxed, cinematic storytelling tailored to your personality as a couple.',
      bn: 'বিয়ের ব্যস্ততার আগে আপনাদের ভালোবাসার গল্পকে রোমান্টিক ও নান্দনিক ফ্রেমে তুলে ধরার বিশেষ ফটোশুট।',
    },
    highlights: {
      en: ['Kolkata heritage & outdoor concepts', 'Relaxed natural posing guidance', 'Golden-hour editorial aesthetic'],
      bn: ['কলকাতার ঐতিহ্য ও আউটডোর কনসেপ্ট', 'স্বচ্ছন্দ পোজিং গাইডেন্স', 'সোনালি আলোর এডিটোরিয়াল শট'],
    },
    image: STUDIO_MEDIA.preWeddingKolkata,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a Kolkata golden hour pre-wedding couple portrait under heritage arches',
      bn: 'কলকাতার ঐতিহ্যবাহী খিলানের নিচে সোনালি আলোয় প্রি-ওয়েডিং ফটোশুট স্যাম্পল',
    },
  },
  {
    id: 'engagement-photography',
    number: '06',
    category: 'rituals',
    title: { en: 'Engagement Photography', bn: 'এনগেজমেন্ট ও আশীর্বাদ' },
    shortDescription: {
      en: 'Capturing the grace of Ashirbaad, ring exchange, and the joyful coming together of two families.',
      bn: 'আশীর্বাদ, আংটি বদল এবং দুই পরিবারের আনন্দের মিলনের চিরস্মরণীয় ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'From intimate home Ashirbaad blessings to grand engagement evenings, we capture the anticipation and warmth that begin your wedding journey.',
      bn: 'ঘরোয়া আশীর্বাদ থেকে জাঁকজমকপূর্ণ এনগেজমেন্ট—আপনার নতুন জীবনের প্রথম অধ্যায়ের প্রতিটি উষ্ণ মুহূর্ত।',
    },
    highlights: {
      en: ['Ring & Ashirbaad close-ups', 'Couple romance portraits', 'Warm family celebration frames'],
      bn: ['আংটি বদল ও আশীর্বাদের ক্লোজ-আপ', 'কাপল পোর্ট্রেট', 'দুই পরিবারের মিলনের ছবি'],
    },
    image: STUDIO_MEDIA.royalReception,
    imagePosition: 'object-top',
    alt: {
      en: 'Editorial sample of a couple celebrating their engagement evening in Kolkata',
      bn: 'কলকাতায় এনগেজমেন্ট সন্ধ্যায় নবদম্পতির স্যাম্পল ছবি',
    },
  },
  {
    id: 'haldi-ceremony',
    number: '07',
    category: 'rituals',
    title: { en: 'Haldi Ceremony', bn: 'গায়ে হলুদ অনুষ্ঠান' },
    shortDescription: {
      en: 'Sun-drenched frames of Gaye Holud—glowing turmeric traditions, marigold showers, and exuberant family laughter.',
      bn: 'গায়ে হলুদের উজ্জ্বল রোদ, হলুদের ছোঁয়া, গাঁদা ফুলের বৃষ্টি এবং পরিবারের প্রাণবন্ত উল্লাসের ছবি।',
    },
    fullDescription: {
      en: 'We capture the vibrant warmth, rituals, and playful energy of morning Haldi celebrations with rich natural color and authentic documentary timing.',
      bn: 'সকালের গায়ে হলুদের প্রাণবন্ত রঙ, ঐতিহ্যবাহী রীতি এবং আনন্দের খুনসুটি জীবন্তভাবে ধরা থাকে প্রতিটি ছবিতে।',
    },
    highlights: {
      en: ['Vibrant marigold & turmeric tones', 'Playful candid emotions', 'Traditional Bengali Gaye Holud moments'],
      bn: ['হলুদ ও গাঁদা ফুলের উজ্জ্বল রঙ', 'প্রাণবন্ত ক্যান্ডিড আবেগ', 'বাঙালি গায়ে হলুদের ঐতিহ্য'],
    },
    image: STUDIO_MEDIA.haldiMehendi,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a sunlit Indian Haldi ceremony with marigold petals',
      bn: 'গাঁদা ফুলের পাপড়িসহ গায়ে হলুদ অনুষ্ঠানের স্যাম্পল ছবি',
    },
  },
  {
    id: 'mehendi-ceremony',
    number: '08',
    category: 'rituals',
    title: { en: 'Mehendi Ceremony', bn: 'মেহেন্দি অনুষ্ঠান' },
    shortDescription: {
      en: 'Intricate henna artistry, rhythmic music, vibrant attire, and warm moments shared with friends and sisters.',
      bn: 'হাতের সূক্ষ্ম মেহেন্দি নকশা, গান-নাচ এবং প্রিয়জনদের সাথে আনন্দের প্রাণবন্ত মুহূর্ত।',
    },
    fullDescription: {
      en: 'Artful detail frames of henna motifs paired with energetic candid storytelling of music, dance, and heartfelt conversations.',
      bn: 'মেহেন্দির সূক্ষ্ম কারুকাজের পাশাপাশি প্রিয়জনদের হাসি, নাচ ও আড্ডার আন্তরিক মুহূর্তের ফটোগ্রাফি।',
    },
    highlights: {
      en: ['Fine henna detail photography', 'Music & celebration candids', 'Warm daylight portraiture'],
      bn: ['মেহেন্দির সূক্ষ্ম ডিটেইল ফটোগ্রাফি', 'নাচ-গান ও ক্যান্ডিড ফ্রেম', 'প্রাকৃতিক আলোয় পোর্ট্রেট'],
    },
    image: STUDIO_MEDIA.haldiMehendi,
    imagePosition: 'object-left',
    alt: {
      en: 'Editorial sample of an Indian bride showcasing intricate henna mehendi during celebrations',
      bn: 'মেহেন্দি অনুষ্ঠানে হাতে নকশা করা কনের স্যাম্পল ছবি',
    },
  },
  {
    id: 'reception-photography',
    number: '09',
    category: 'wedding',
    title: { en: 'Reception Photography', bn: 'রিসেপশন ও বৌভাত' },
    shortDescription: {
      en: 'Regal evening portraits and elegant event coverage celebrating your first grand appearance as a married couple.',
      bn: 'নবদম্পতি হিসেবে আপনাদের প্রথম জাঁকজমকপূর্ণ রিসেপশন সন্ধ্যার অভিজাত ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'Balancing editorial portraits under ambient reception lighting with warm hospitality moments as you welcome friends, colleagues, and extended family.',
      bn: 'রিসেপশন ও বৌভাতের আলোকসজ্জার মাঝে দম্পতির রাজকীয় পোর্ট্রেট এবং অতিথি আপ্যায়নের প্রতিটি সুন্দর মুহূর্ত।',
    },
    highlights: {
      en: ['Grand evening couple portraits', 'Decor & ambiance artistry', 'Guest & family hospitality frames'],
      bn: ['সন্ধ্যার রাজকীয় কাপল পোর্ট্রেট', 'সাজসজ্জা ও আলোকসজ্জার ছবি', 'অতিথি ও পরিবারের আন্তরিক ফ্রেম'],
    },
    image: STUDIO_MEDIA.royalReception,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of a grand Indian wedding reception portrait in Kolkata',
      bn: 'কলকাতার রিসেপশন সন্ধ্যায় নবদম্পতির অভিজাত স্যাম্পল ছবি',
    },
  },
  {
    id: 'bridal-photography',
    number: '10',
    category: 'portraits',
    title: { en: 'Bridal Photography', bn: 'ব্রাইডাল ফটোগ্রাফি' },
    shortDescription: {
      en: 'Magazine-worthy fine-art portraits honoring the grace of your Banarasi silk, heritage jewellery, and quiet bridal radiance.',
      bn: 'বেনারসি শাড়ি, সোনার গয়না এবং কনের স্নিগ্ধ সৌন্দর্যকে তুলে ধরা অভিজাত ব্রাইডাল পোর্ট্রেট।',
    },
    fullDescription: {
      en: 'Dedicated calm portrait time crafted with sculptural lighting to preserve your bridal trousseau, chandan motifs, jewellery, and poise as timeless works of art.',
      bn: 'নরম আলো ও নিখুঁত ফ্রেমিংয়ে কনের সাজ, চন্দনের আলপনা এবং অভিজাত সৌন্দর্যকে চিরন্তন শিল্পকর্মে রূপান্তর করা।',
    },
    highlights: {
      en: ['Fine-art editorial lighting', 'Silk, jewellery & chandan details', 'Graceful, poised direction'],
      bn: ['ফাইন-আর্ট এডিটোরিয়াল লাইটিং', 'বেনারসি, গয়না ও চন্দনের ডিটেইল', 'মার্জিত ও স্বাচ্ছন্দ্যময় নির্দেশনা'],
    },
    image: STUDIO_MEDIA.bridalPortrait,
    imagePosition: 'object-top',
    alt: {
      en: 'Editorial sample portrait of a Bengali bride in crimson Banarasi silk by a heritage doorway',
      bn: 'ঐতিহ্যবাহী দরজার পাশে লাল বেনারসি পরা বাঙালি কনের পোর্ট্রেট স্যাম্পল',
    },
  },
  {
    id: 'couple-portraits',
    number: '11',
    category: 'portraits',
    title: { en: 'Couple Portraits', bn: 'কাপল পোর্ট্রেট' },
    shortDescription: {
      en: 'Intimate, unhurried portraits designed to reflect your quiet connection, warmth, and shared love story.',
      bn: 'আপনাদের গভীর ভালোবাসা, উষ্ণতা এবং সম্পর্কের মাধুর্য ফুটিয়ে তোলা অন্তরঙ্গ কাপল পোর্ট্রেট।',
    },
    fullDescription: {
      en: 'Even amidst a bustling wedding celebration, we carve out serene moments to create iconic portraits worthy of framing in your home.',
      bn: 'বিয়ের ব্যস্ততার মাঝেও কিছু শান্ত মুহূর্ত বের করে আপনাদের জন্য তৈরি করি ঘরের দেয়ালে সাজিয়ে রাখার মতো অনন্য পোর্ট্রেট।',
    },
    highlights: {
      en: ['Intimate romantic framing', 'Editorial composition', 'Timeless color palettes'],
      bn: ['অন্তরঙ্গ রোমান্টিক ফ্রেমিং', 'এডিটোরিয়াল কম্পোজিশন', 'চিরন্তন ও মার্জিত কালার টোন'],
    },
    image: STUDIO_MEDIA.preWeddingKolkata,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of an Indian couple portrait bathed in golden sunset light',
      bn: 'সোনালি সূর্যাস্তের আলোয় ভারতীয় দম্পতির পোর্ট্রেট স্যাম্পল',
    },
  },
  {
    id: 'drone-photography-videography',
    number: '12',
    category: 'wedding',
    title: { en: 'Drone Photography & Videography', bn: 'ড্রোন ফটোগ্রাফি ও ভিডিওগ্রাফি' },
    shortDescription: {
      en: 'Sweeping aerial perspectives showcasing heritage wedding venues, grand processions, and open-air celebrations.',
      bn: 'বড় ভেন্যু, বরযাত্রী এবং খোলা আকাশের নিচের বিবাহ অনুষ্ঠানের রাজকীয় এরিয়াল দৃশ্য।',
    },
    fullDescription: {
      en: 'Where permitted by venue and local regulations, aerial visuals add cinematic scale to heritage properties, garden venues, and grand entrances.',
      bn: 'ভেন্যু ও স্থানীয় নিয়মাবলি মেনে খোলা প্রাঙ্গণ, ঐতিহ্যবাহী প্রাসাদ এবং গ্র্যান্ড এন্ট্রির সিনেম্যাটিক এরিয়াল দৃশ্য ধারণ।',
    },
    highlights: {
      en: ['Grand venue scale reveals', 'Aerial procession perspectives', 'Seamless cinema integration'],
      bn: ['ভেন্যুর বিশালত্বের এরিয়াল দৃশ্য', 'বরযাত্রী ও এন্ট্রির বিশেষ শট', 'সিনেম্যাটিক ফিল্মের সাথে সামঞ্জস্যপূর্ণ'],
    },
    image: STUDIO_MEDIA.heroWedding,
    imagePosition: 'object-top',
    alt: {
      en: 'Editorial sample showing architectural grandeur of a Kolkata heritage wedding venue',
      bn: 'কলকাতার ঐতিহ্যবাহী বিবাহ ভেন্যুর বিশাল প্রাঙ্গণের স্যাম্পল দৃশ্য',
    },
  },
  {
    id: 'birthday-photography',
    number: '13',
    category: 'celebrations',
    title: { en: 'Birthday Photography', bn: 'জন্মদিন ফটোগ্রাফি' },
    shortDescription: {
      en: 'Warm, celebratory coverage for milestone birthdays, children’s parties, and cherished family gatherings.',
      bn: 'শিশুদের জন্মদিন, বিশেষ মাইলফলক এবং পারিবারিক আড্ডার প্রাণবন্ত ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'Capturing genuine joy, cake-cutting excitement, thoughtful decor, and loved ones gathered together in crisp, lively frames.',
      bn: 'কেক কাটা, সাজসজ্জা, আনন্দঘন মুহূর্ত এবং প্রিয়জনদের সাথে কাটানো হাসিখুশি সময়ের নিখুঁত ফটোগ্রাফি।',
    },
    highlights: {
      en: ['Joyful candid moments', 'Decor & celebration highlights', 'Multi-generational family portraits'],
      bn: ['আনন্দঘন ক্যান্ডিড মুহূর্ত', 'সাজসজ্জা ও অনুষ্ঠানের হাইলাইটস', 'সব প্রজন্মের পারিবারিক ছবি'],
    },
    image: STUDIO_MEDIA.haldiMehendi,
    imagePosition: 'object-right',
    alt: {
      en: 'Editorial sample of joyful Indian family celebration photography',
      bn: 'পারিবারিক জন্মদিনের আনন্দঘন অনুষ্ঠানের স্যাম্পল ছবি',
    },
  },
  {
    id: 'anniversary-photography',
    number: '14',
    category: 'celebrations',
    title: { en: 'Anniversary Photography', bn: 'বিবাহবার্ষিকী ফটোগ্রাফি' },
    shortDescription: {
      en: 'Honoring years of togetherness with graceful couple portraits and memorable anniversary evening coverage.',
      bn: 'একসাথে পথচলার বছরগুলোকে উদযাপন করতে মার্জিত কাপল পোর্ট্রেট ও বিবাহবার্ষিকী কভারেজ।',
    },
    fullDescription: {
      en: 'Whether celebrating a first anniversary or a golden jubilee surrounded by children and grandchildren, we craft photographs filled with dignity and warmth.',
      bn: 'প্রথম বিবাহবার্ষিকী হোক বা সুবর্ণজয়ন্তী—পরিবার ও প্রিয়জনদের ভালোবাসা ঘেরা সন্ধ্যার চিরস্মরণীয় ছবি।',
    },
    highlights: {
      en: ['Timeless couple portraits', 'Evening celebration documentation', 'Heartfelt family toasts'],
      bn: ['চিরন্তন কাপল পোর্ট্রেট', 'সন্ধ্যার অনুষ্ঠানের কভারেজ', 'পরিবারের আবেগঘন মুহূর্ত'],
    },
    image: STUDIO_MEDIA.royalReception,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample of an elegant evening couple anniversary celebration',
      bn: 'মার্জিত সন্ধ্যায় বিবাহবার্ষিকী উদযাপনের স্যাম্পল ছবি',
    },
  },
  {
    id: 'maternity-photography',
    number: '15',
    category: 'portraits',
    title: { en: 'Maternity Photography', bn: 'ম্যাটারনিটি ফটোগ্রাফি' },
    shortDescription: {
      en: 'Tender, graceful portraits celebrating motherhood and the quiet anticipation of welcoming new life.',
      bn: 'মাতৃত্বের কোমল সৌন্দর্য এবং নতুন অতিথির আগমনের প্রতীক্ষাকে ধরে রাখার স্নিগ্ধ ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'Unhurried, comfort-first portrait sessions crafted with soft natural illumination to honor this sacred chapter for expecting parents.',
      bn: 'হবু মা-বাবার স্বাচ্ছন্দ্যকে সর্বোচ্চ গুরুত্ব দিয়ে নরম আলোয় মাতৃত্বের মধুর অধ্যায়ের শৈল্পিক ছবি।',
    },
    highlights: {
      en: ['Gentle, comfort-first pacing', 'Soft editorial illumination', 'Couple & solo motherhood portraits'],
      bn: ['স্বাচ্ছন্দ্যময় ও শান্ত পরিবেশ', 'নরম ও নান্দনিক আলো', 'দম্পতি ও মায়ের স্নিগ্ধ পোর্ট্রেট'],
    },
    image: STUDIO_MEDIA.bridalPortrait,
    imagePosition: 'object-center',
    alt: {
      en: 'Editorial sample showing soft window-lit fine-art Indian portraiture aesthetic',
      bn: 'জানালার নরম আলোয় ফাইন-আর্ট পোর্ট্রেটের স্যাম্পল দৃশ্য',
    },
  },
  {
    id: 'baby-newborn-photography',
    number: '16',
    category: 'celebrations',
    title: { en: 'Baby & Newborn Photography', bn: 'শিশু ও নবজাতক ফটোগ্রাফি' },
    shortDescription: {
      en: 'Delicate, patient photography preserving tiny expressions, Annaprashan milestones, and early childhood wonder.',
      bn: 'নবজাতকের মিষ্টি অভিব্যক্তি, অন্নপ্রাশন এবং শৈশবের প্রথম মাইলফলকের যত্নশীল ফটোগ্রাফি।',
    },
    fullDescription: {
      en: 'From peaceful newborn portraits to joyous Bengali Annaprashan ceremonies, we work gently at your little one’s rhythm.',
      bn: 'নবজাতকের নিষ্পাপ হাসি থেকে শুরু করে বাঙালির প্রিয় অন্নপ্রাশন—শিশুর স্বাচ্ছন্দ্য বজায় রেখে প্রতিটি স্মৃতি সংরক্ষণ।',
    },
    highlights: {
      en: ['Gentle, patient sessions', 'Annaprashan & milestone coverage', 'Warm parent-and-baby portraits'],
      bn: ['ধৈর্যশীল ও নিরাপদ ফটোশুট', 'অন্নপ্রাশন ও মাইলফলক কভারেজ', 'মা-বাবা ও শিশুর মধুর ছবি'],
    },
    image: STUDIO_MEDIA.hinduRitual,
    imagePosition: 'object-left',
    alt: {
      en: 'Editorial sample of warm traditional Bengali family celebration storytelling',
      bn: 'বাঙালি পারিবারিক ও অন্নপ্রাশন অনুষ্ঠানের উষ্ণ ফটোগ্রাফি স্যাম্পল',
    },
  },
  {
    id: 'family-photography',
    number: '17',
    category: 'celebrations',
    title: { en: 'Family Photography', bn: 'পারিবারিক ফটোগ্রাফি' },
    shortDescription: {
      en: 'Heirloom portraits celebrating generations together—parents, grandparents, siblings, and cherished bonds.',
      bn: 'বাবা-মা, দাদু-দিদা এবং পরিবারের সকল প্রজন্মের ভালোবাসা ও বন্ধনের চিরন্তন পোর্ট্রেট।',
    },
    fullDescription: {
      en: 'Photographs that grow more priceless with every passing year, bringing your family together in relaxed, dignified frames.',
      bn: 'সময়ের সাথে যে ছবির মূল্য আরও বাড়ে—পরিবারের সবার একসাথে কাটানো মধুর বন্ধনের স্থায়ী স্মৃতি।',
    },
    highlights: {
      en: ['Multi-generational portraits', 'Home or heritage settings', 'Natural warmth & connection'],
      bn: ['সকল প্রজন্মের একত্র পোর্ট্রেট', 'বাড়িতে বা ঐতিহ্যবাহী স্থানে শট', 'আন্তরিক ও স্বাভাবিক অভিব্যক্তি'],
    },
    image: STUDIO_MEDIA.heroWedding,
    imagePosition: 'object-bottom',
    alt: {
      en: 'Editorial sample of warm heritage family celebration framing in Kolkata',
      bn: 'কলকাতার পারিবারিক উদযাপনের স্যাম্পল ছবি',
    },
  },
  {
    id: 'wedding-album-designing-printing',
    number: '18',
    category: 'celebrations',
    title: { en: 'Wedding Album Designing & Printing', bn: 'ওয়েডিং অ্যালবাম ডিজাইন ও প্রিন্টিং' },
    shortDescription: {
      en: 'Bespoke editorial album curation, refined page storytelling, and tactile heirloom printing designed to last generations.',
      bn: 'নান্দনিক লেআউট, গল্পনির্ভর পৃষ্ঠা বিন্যাস এবং প্রজন্মের পর প্রজন্ম টিকে থাকার মতো প্রিমিয়াম ওয়েডিং অ্যালবাম।',
    },
    fullDescription: {
      en: 'Your photographs deserve to be held, not buried on a hard drive. Every album is thoughtfully sequenced like a luxury art monograph with clean layouts and enduring presentation.',
      bn: 'আপনার বিয়ের ছবিগুলো কেবল স্ক্রিনে নয়, হাতে ধরে অনুভব করার জন্য। প্রতিটি অ্যালবাম আমরা একটি লাক্সারি আর্ট বুকের মতো সাজিয়ে তুলি।',
    },
    highlights: {
      en: ['Minimal editorial page layouts', 'Curated narrative sequencing', 'Heirloom-grade presentation'],
      bn: ['মিনিমাল এডিটোরিয়াল লেআউট', 'ধারাবাহিক গল্পনির্ভর বিন্যাস', 'প্রিমিয়াম ও দীর্ঘস্থায়ী প্রিন্টিং'],
    },
    image: STUDIO_MEDIA.bridalPortrait,
    imagePosition: 'object-bottom',
    alt: {
      en: 'Editorial sample representing timeless fine-art wedding album presentation',
      bn: 'প্রিমিয়াম ওয়েডিং অ্যালবাম ডিজাইনের জন্য ফাইন-আর্ট স্যাম্পল ছবি',
    },
  },
];

export type PortfolioCategoryId =
  | 'all'
  | 'traditional-wedding'
  | 'bengali-wedding'
  | 'hindu-rituals'
  | 'bride-groom-portraits'
  | 'pre-wedding'
  | 'haldi-mehendi'
  | 'reception'
  | 'candid-moments';

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  label: BilingualText;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'all', label: { en: 'All Stories', bn: 'সকল গল্প' } },
  { id: 'bengali-wedding', label: { en: 'Bengali Wedding', bn: 'বাঙালি বিবাহ' } },
  { id: 'traditional-wedding', label: { en: 'Traditional Wedding', bn: 'ঐতিহ্যবাহী বিবাহ' } },
  { id: 'hindu-rituals', label: { en: 'Hindu Wedding Rituals', bn: 'হিন্দু বিবাহ আচার' } },
  { id: 'bride-groom-portraits', label: { en: 'Bride & Groom Portraits', bn: 'বর ও কনের পোর্ট্রেট' } },
  { id: 'pre-wedding', label: { en: 'Pre-Wedding', bn: 'প্রি-ওয়েডিং' } },
  { id: 'haldi-mehendi', label: { en: 'Haldi & Mehendi', bn: 'হলুদ ও মেহেন্দি' } },
  { id: 'reception', label: { en: 'Reception', bn: 'রিসেপশন' } },
  { id: 'candid-moments', label: { en: 'Candid Moments', bn: 'ক্যান্ডিড মুহূর্ত' } },
];

export interface PortfolioItem {
  id: string;
  title: BilingualText;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: BilingualText;
  location: BilingualText;
  caption: BilingualText;
  image: string;
  aspect: 'wide' | 'tall' | 'standard';
  objectPosition?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sample-bengali-courtyard',
    title: { en: 'Twilight in Heritage Kolkata', bn: 'ঐতিহ্যবাহী কলকাতার গোধূলি' },
    category: 'bengali-wedding',
    categoryLabel: { en: 'Bengali Wedding', bn: 'বাঙালি বিবাহ' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Sample editorial study of Banarasi crimson silk, gold zari, and chandelier warmth in a classical courtyard.',
      bn: 'ঐতিহ্যবাহী প্রাঙ্গণে লাল বেনারসি ও সোনালি ঝাড়বাতির আলোয় বাঙালি বিয়ের এডিটোরিয়াল স্যাম্পল।',
    },
    image: STUDIO_MEDIA.heroWedding,
    aspect: 'wide',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-bridal-window',
    title: { en: 'Quiet Grace Before the Vows', bn: 'শুভ মুহূর্তের আগের স্নিগ্ধতা' },
    category: 'bride-groom-portraits',
    categoryLabel: { en: 'Bride & Groom Portraits', bn: 'বর ও কনের পোর্ট্রেট' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Fine-art bridal portrait showcasing traditional Bengali chandan motifs, shakha pola, and window light.',
      bn: 'চন্দন, শাঁখা-পলা এবং জানালার সোনালি আলোয় বাঙালি কনের ফাইন-আর্ট পোর্ট্রেট স্যাম্পল।',
    },
    image: STUDIO_MEDIA.bridalPortrait,
    aspect: 'tall',
    objectPosition: 'object-top',
  },
  {
    id: 'sample-sacred-fire',
    title: { en: 'Vows by the Sacred Fire', bn: 'হোমাগ্নির সামনে পবিত্র শপথ' },
    category: 'hindu-rituals',
    categoryLabel: { en: 'Hindu Wedding Rituals', bn: 'হিন্দু বিবাহ আচার' },
    location: { en: 'Editorial Sample · West Bengal', bn: 'স্যাম্পল ভিজ্যুয়াল · পশ্চিমবঙ্গ' },
    caption: {
      en: 'Atmospheric documentary visual of sacred fire rituals, joined hands, and fragrant incense smoke.',
      bn: 'হোমাগ্নির আলো, ধূপের ধোঁয়া এবং পবিত্র বন্ধনের ডকুমেন্টারি স্যাম্পল ভিজ্যুয়াল।',
    },
    image: STUDIO_MEDIA.hinduRitual,
    aspect: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-golden-colonnade',
    title: { en: 'Golden Hour on the Hooghly', bn: 'গঙ্গাতীরে সোনালি বিকেল' },
    category: 'pre-wedding',
    categoryLabel: { en: 'Pre-Wedding', bn: 'প্রি-ওয়েডিং' },
    location: { en: 'Editorial Sample · Kolkata Heritage', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা হেরিটেজ' },
    caption: {
      en: 'Romantic pre-wedding editorial framed beneath timeless colonial arches bathed in sunset amber.',
      bn: 'কলকাতার ঐতিহ্যবাহী খিলান ও সূর্যাস্তের আলোয় রোমান্টিক প্রি-ওয়েডিং স্যাম্পল।',
    },
    image: STUDIO_MEDIA.preWeddingKolkata,
    aspect: 'wide',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-marigold-laughter',
    title: { en: 'Petals & Turmeric Laughter', bn: 'হলুদ ও গাঁদা ফুলের হাসি' },
    category: 'haldi-mehendi',
    categoryLabel: { en: 'Haldi & Mehendi', bn: 'হলুদ ও মেহেন্দি' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Sun-kissed Haldi and Mehendi study capturing floating marigold petals and joyful spontaneity.',
      bn: 'গাঁদা ফুলের পাপড়ি ও রোদমাখা সকালে গায়ে হলুদ এবং মেহেন্দির প্রাণবন্ত স্যাম্পল।',
    },
    image: STUDIO_MEDIA.haldiMehendi,
    aspect: 'standard',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-reception-lights',
    title: { en: 'Beneath a Canopy of Gold', bn: 'সোনালি আলোর চাঁদোয়ার নিচে' },
    category: 'reception',
    categoryLabel: { en: 'Reception', bn: 'রিসেপশন' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Grand evening reception framing with cascading warm lights, floral chandeliers, and timeless poise.',
      bn: 'উষ্ণ ঝাড়বাতি ও ফুলের সাজসজ্জার মাঝে রিসেপশন সন্ধ্যার অভিজাত স্যাম্পল ভিজ্যুয়াল।',
    },
    image: STUDIO_MEDIA.royalReception,
    aspect: 'wide',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-traditional-blessing',
    title: { en: 'Heirloom Rituals & Silk', bn: 'ঐতিহ্যবাহী আচার ও রেশমি সাজ' },
    category: 'traditional-wedding',
    categoryLabel: { en: 'Traditional Wedding', bn: 'ঐতিহ্যবাহী বিবাহ' },
    location: { en: 'Editorial Sample · West Bengal', bn: 'স্যাম্পল ভিজ্যুয়াল · পশ্চিমবঙ্গ' },
    caption: {
      en: 'Classic traditional wedding study honoring multi-generational customs and ceremonial dignity.',
      bn: 'প্রজন্মের ঐতিহ্য ও শাস্ত্রীয় মর্যাদা তুলে ধরা ঐতিহ্যবাহী বিবাহের স্যাম্পল ছবি।',
    },
    image: STUDIO_MEDIA.hinduRitual,
    aspect: 'standard',
    objectPosition: 'object-left',
  },
  {
    id: 'sample-candid-joy',
    title: { en: 'Unscripted Moments of Joy', bn: 'অকৃত্রিম আনন্দের মুহূর্ত' },
    category: 'candid-moments',
    categoryLabel: { en: 'Candid Moments', bn: 'ক্যান্ডিড মুহূর্ত' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Spontaneous, unposed happiness captured in natural daylight amidst showering floral petals.',
      bn: 'প্রাকৃতিক আলো ও পুষ্পবৃষ্টির মাঝে ধরা অকৃত্রিম হাসির ক্যান্ডিড স্যাম্পল ছবি।',
    },
    image: STUDIO_MEDIA.haldiMehendi,
    aspect: 'tall',
    objectPosition: 'object-center',
  },
  {
    id: 'sample-couple-silhouette',
    title: { en: 'A Quiet Glance Together', bn: 'নীরব ভালোবাসার দৃষ্টি' },
    category: 'bride-groom-portraits',
    categoryLabel: { en: 'Bride & Groom Portraits', bn: 'বর ও কনের পোর্ট্রেট' },
    location: { en: 'Editorial Sample · Kolkata', bn: 'স্যাম্পল ভিজ্যুয়াল · কলকাতা' },
    caption: {
      en: 'Editorial couple portrait balancing grand architectural heritage with tender human closeness.',
      bn: 'ঐতিহ্যবাহী স্থাপত্যের মাঝে বর ও কনের আন্তরিক নৈকট্যের স্যাম্পল পোর্ট্রেট।',
    },
    image: STUDIO_MEDIA.heroWedding,
    aspect: 'standard',
    objectPosition: 'object-center',
  },
];

export interface FilmItem {
  id: string;
  category: BilingualText;
  title: BilingualText;
  duration: string;
  description: BilingualText;
  poster: string;
  frames: {
    image: string;
    subtitle: BilingualText;
  }[];
}

export const WEDDING_FILMS: FilmItem[] = [
  {
    id: 'wedding-highlights',
    category: { en: 'Wedding Highlights', bn: 'ওয়েডিং হাইলাইটস' },
    title: { en: 'Crimson & Candlelight — A Bengali Wedding Highlight', bn: 'লাল বেনারসি ও সোনালি আলো — বিবাহ হাইলাইট' },
    duration: '03:45',
    description: {
      en: 'An evocative highlight reel weaving together bridal poise, sacred uludhwani rituals, and joyous family celebrations.',
      bn: 'কনের সাজ, শঙ্খধ্বনি, পবিত্র আচার এবং পরিবারের আনন্দের মুহূর্ত নিয়ে নির্মিত আবেগঘন হাইলাইট ফিল্ম।',
    },
    poster: STUDIO_MEDIA.heroWedding,
    frames: [
      {
        image: STUDIO_MEDIA.bridalPortrait,
        subtitle: {
          en: 'Chapter I — Quiet anticipation in Banarasi crimson and chandan.',
          bn: 'অধ্যায় ১ — লাল বেনারসি ও চন্দনের সাজে নীরব প্রতীক্ষা।',
        },
      },
      {
        image: STUDIO_MEDIA.hinduRitual,
        subtitle: {
          en: 'Chapter II — Sacred vows illuminated by the ceremonial fire.',
          bn: 'অধ্যায় ২ — হোমাগ্নির পবিত্র আলোয় জীবনের শপথ।',
        },
      },
      {
        image: STUDIO_MEDIA.heroWedding,
        subtitle: {
          en: 'Chapter III — Stepping into forever beneath heritage arches.',
          bn: 'অধ্যায় ৩ — ঐতিহ্যবাহী প্রাঙ্গণে চিরন্তন পথচলার সূচনা।',
        },
      },
    ],
  },
  {
    id: 'cinematic-wedding-films',
    category: { en: 'Cinematic Wedding Films', bn: 'সিনেম্যাটিক ওয়েডিং ফিল্ম' },
    title: { en: 'The Sacred Union — Feature Cinema Experience', bn: 'পবিত্র বন্ধন — পূর্ণদৈর্ঘ্য সিনেম্যাটিক ফিল্ম' },
    duration: '18:20',
    description: {
      en: 'A deeply personal feature narrative blending natural ceremony vows, elder blessings, and atmospheric cinema pacing.',
      bn: 'বিয়ের মন্ত্র, গুরুজনদের আশীর্বাদ ও হৃদয়ছোঁয়া গল্পে সাজানো পূর্ণদৈর্ঘ্য সিনেম্যাটিক বিবাহ চলচ্চিত্র।',
    },
    poster: STUDIO_MEDIA.hinduRitual,
    frames: [
      {
        image: STUDIO_MEDIA.haldiMehendi,
        subtitle: {
          en: 'Morning sunlit rituals filled with marigold petals and laughter.',
          bn: 'সকালের রোদে গাঁদা ফুল ও গায়ে হলুদের প্রাণবন্ত আনন্দ।',
        },
      },
      {
        image: STUDIO_MEDIA.hinduRitual,
        subtitle: {
          en: 'Every mantra, glance, and joining of hands preserved in rich detail.',
          bn: 'প্রতিটি মন্ত্র, চোখের ভাষা এবং হাতের বন্ধন নিখুঁতভাবে সংরক্ষিত।',
        },
      },
      {
        image: STUDIO_MEDIA.royalReception,
        subtitle: {
          en: 'Closing the celebrations under a canopy of golden reception lights.',
          bn: 'রিসেপশনের সোনালি আলোর নিচে উদযাপনের অভিজাত সমাপ্তি।',
        },
      },
    ],
  },
  {
    id: 'pre-wedding-films',
    category: { en: 'Pre-Wedding Films', bn: 'প্রি-ওয়েডিং ফিল্ম' },
    title: { en: 'Golden Hour in Kolkata — Pre-Wedding Motion Story', bn: 'কলকাতার সোনালি বিকেল — প্রি-ওয়েডিং ফিল্ম' },
    duration: '04:10',
    description: {
      en: 'Poetic slow-motion visuals across heritage architecture and riverside twilight capturing your story before the wedding day.',
      bn: 'ঐতিহ্যবাহী স্থাপত্য ও নদীর তীরের গোধূলিতে আপনাদের ভালোবাসার কাব্যিক প্রি-ওয়েডিং ফিল্ম।',
    },
    poster: STUDIO_MEDIA.preWeddingKolkata,
    frames: [
      {
        image: STUDIO_MEDIA.preWeddingKolkata,
        subtitle: {
          en: 'Amber sunlight pouring through timeless Kolkata colonnades.',
          bn: 'কলকাতার প্রাচীন খিলান বেয়ে নেমে আসা সোনালি বিকেলের রোদ।',
        },
      },
      {
        image: STUDIO_MEDIA.bridalPortrait,
        subtitle: {
          en: 'Intimate pauses, gentle smiles, and effortless natural movement.',
          bn: 'স্নিগ্ধ হাসি, অন্তরঙ্গ চাহনি ও স্বাভাবিক ভালোবাসার অভিব্যক্তি।',
        },
      },
    ],
  },
  {
    id: 'couple-stories',
    category: { en: 'Couple Stories', bn: 'কাপল স্টোরিজ' },
    title: { en: 'Two Families, One Story — Intimate Couple Film', bn: 'দুই পরিবার, এক গল্প — অন্তরঙ্গ কাপল ফিল্ম' },
    duration: '05:30',
    description: {
      en: 'Heartfelt spoken memories and candid visuals celebrating how two lives came together.',
      bn: 'দুটি জীবনের একসাথে পথচলার গল্প ও আন্তরিক অনুভূতি নিয়ে নির্মিত বিশেষ কাপল ফিল্ম।',
    },
    poster: STUDIO_MEDIA.royalReception,
    frames: [
      {
        image: STUDIO_MEDIA.royalReception,
        subtitle: {
          en: 'Celebrating togetherness surrounded by family and warm candlelight.',
          bn: 'পরিবার ও আলোর উষ্ণতায় ভালোবাসার নতুন অধ্যায়ের উদযাপন।',
        },
      },
      {
        image: STUDIO_MEDIA.preWeddingKolkata,
        subtitle: {
          en: 'Honest voices, tender glances, and memories crafted to last forever.',
          bn: 'সত্যিকারের অনুভূতি ও চিরস্থায়ী স্মৃতির মেলবন্ধন।',
        },
      },
    ],
  },
  {
    id: 'wedding-teasers',
    category: { en: 'Wedding Teasers', bn: 'ওয়েডিং টিজার' },
    title: { en: 'First Glimpse — 90-Second Luxury Wedding Teaser', bn: 'প্রথম ঝলক — ৯০ সেকেন্ডের লাক্সারি টিজার' },
    duration: '01:30',
    description: {
      en: 'A crisp, rhythmically edited first look designed to relive the magic of your celebration and share with loved ones.',
      bn: 'প্রিয়জনদের সাথে বিয়ের জাদুকরী মুহূর্ত ভাগ করে নেওয়ার জন্য নির্মিত সংক্ষিপ্ত ও অভিজাত ওয়েডিং টিজার।',
    },
    poster: STUDIO_MEDIA.haldiMehendi,
    frames: [
      {
        image: STUDIO_MEDIA.haldiMehendi,
        subtitle: {
          en: 'Bursting with color, music, and uncontainable joy.',
          bn: 'রঙ, সুর ও অকৃত্রিম আনন্দে ভরপুর প্রতিটি দৃশ্য।',
        },
      },
      {
        image: STUDIO_MEDIA.heroWedding,
        subtitle: {
          en: 'Timeless frames crafted for you to relive again and again.',
          bn: 'বারবার ফিরে দেখার মতো চিরন্তন সিনেম্যাটিক মুহূর্ত।',
        },
      },
    ],
  },
];

export interface WhyChooseItem {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: { en: 'Creative Photography', bn: 'সৃজনশীল ফটোগ্রাফি' },
    description: {
      en: 'Artful framing, considered lighting, and an editorial eye that elevates every ritual and portrait into fine visual craft.',
      bn: 'নান্দনিক ফ্রেমিং, আলো-ছায়ার নিখুঁত ব্যবহার এবং শৈল্পিক দৃষ্টিভঙ্গি প্রতিটি ছবিকে অসাধারণ করে তোলে।',
    },
  },
  {
    number: '02',
    title: { en: 'Beautiful Candid Moments', bn: 'অকৃত্রিম ক্যান্ডিড মুহূর্ত' },
    description: {
      en: 'Attentive, unobtrusive presence that preserves spontaneous tears, laughter, and quiet family warmth as they naturally unfold.',
      bn: 'কোনো হস্তক্ষেপ ছাড়াই স্বাভাবিক হাসি, আবেগঘন অশ্রু এবং পরিবারের আন্তরিক মুহূর্তগুলো নিখুঁতভাবে ধরে রাখা।',
    },
  },
  {
    number: '03',
    title: { en: 'Cinematic Storytelling', bn: 'সিনেম্যাটিক গল্পবুনন' },
    description: {
      en: 'Every photograph and film sequence is woven into a cohesive emotional arc that honors the rhythm of your wedding.',
      bn: 'প্রতিটি ছবি ও ফিল্মের দৃশ্যকে আমরা একটি হৃদয়স্পর্শী গল্পের ধারাবাহিকতায় সাজিয়ে তুলি।',
    },
  },
  {
    number: '04',
    title: { en: 'Professional Visual Presentation', bn: 'পেশাদার ভিজ্যুয়াল উপস্থাপনা' },
    description: {
      en: 'Refined color harmony, consistent editorial toning, and careful post-production that stays graceful and timeless.',
      bn: 'মার্জিত কালার টোন, নিখুঁত এডিটিং এবং পরিচ্ছন্ন উপস্থাপনা যা বহু বছর পরেও একই রকম সুন্দর থাকবে।',
    },
  },
  {
    number: '05',
    title: { en: 'Memorable Wedding Albums', bn: 'চিরস্মরণীয় ওয়েডিং অ্যালবাম' },
    description: {
      en: 'Thoughtfully designed physical albums curated like keepsake monographs for your family to treasure together.',
      bn: 'পরিবারের সবার সাথে বসে উপভোগ করার মতো যত্নে ডিজাইন করা প্রিমিয়াম ওয়েডিং অ্যালবাম।',
    },
  },
  {
    number: '06',
    title: { en: 'Personalised Photography Experience', bn: 'ব্যক্তিগতকৃত ফটোগ্রাফি অভিজ্ঞতা' },
    description: {
      en: 'Every celebration is distinct. We listen carefully to your rituals, timeline, and vision to tailor our approach around you.',
      bn: 'প্রতিটি বিয়ে অনন্য। আপনাদের রীতিনীতি, সময়সূচি ও পছন্দ বুঝে আমরা সম্পূর্ণ অভিজ্ঞতাটি সাজিয়ে নিই।',
    },
  },
];

export interface PackageItem {
  id: string;
  tierLabel: BilingualText;
  title: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  focusAreas: { en: string[]; bn: string[] };
  featured?: boolean;
}

export const PACKAGES_LIST: PackageItem[] = [
  {
    id: 'essential-wedding',
    tierLabel: { en: 'Collection 01', bn: 'কালেকশন ০১' },
    title: { en: 'Essential Wedding Package', bn: 'এসেনশিয়াল ওয়েডিং প্যাকেজ' },
    tagline: {
      en: 'Graceful coverage crafted for intimate weddings and single-day celebrations.',
      bn: 'অন্তরঙ্গ বিবাহ এবং একদিনের অনুষ্ঠানের জন্য মার্জিত ফটোগ্রাফি কভারেজ।',
    },
    description: {
      en: 'Designed around key wedding rituals, heartfelt candid storytelling, and timeless family & couple portraits tailored to your ceremony schedule.',
      bn: 'বিয়ের মূল আচার-অনুষ্ঠান, স্বাভাবিক ক্যান্ডিড মুহূর্ত এবং পরিবার ও দম্পতির চিরন্তন পোর্ট্রেটের জন্য পরিকল্পিত।',
    },
    focusAreas: {
      en: [
        'Traditional & Candid Photography Options',
        'Sacred Ceremony & Family Portraits',
        'Curated Visual Editing & Consultation',
        'Customisable Around Your Event Schedule',
      ],
      bn: [
        'ঐতিহ্যবাহী ও ক্যান্ডিড ফটোগ্রাফি অপশন',
        'পবিত্র আচার ও পারিবারিক পোর্ট্রেট',
        'নান্দনিক এডিটিং ও ব্যক্তিগত পরামর্শ',
        'আপনার অনুষ্ঠানের সময়সূচি অনুযায়ী কাস্টমাইজযোগ্য',
      ],
    },
  },
  {
    id: 'premium-wedding',
    tierLabel: { en: 'Collection 02 · Most Enquired', bn: 'কালেকশন ০২ · সর্বাধিক পছন্দের' },
    title: { en: 'Premium Wedding Package', bn: 'প্রিমিয়াম ওয়েডিং প্যাকেজ' },
    tagline: {
      en: 'Multi-event storytelling covering wedding ceremonies, Haldi, Mehendi, and Reception.',
      bn: 'গায়ে হলুদ, মেহেন্দি, বিবাহ এবং রিসেপশন—সব অনুষ্ঠানের পরিপূর্ণ গল্পবুনন।',
    },
    description: {
      en: 'Our balanced multi-ceremony experience bringing together editorial photography, emotive candid storytelling, and cinematic visual memories.',
      bn: 'একাধিক অনুষ্ঠানের জন্য এডিটোরিয়াল ফটোগ্রাফি, ক্যান্ডিড আবেগ এবং সিনেম্যাটিক স্মৃতির সমন্বিত অভিজ্ঞতা।',
    },
    focusAreas: {
      en: [
        'Multi-Day Ceremony & Reception Coverage',
        'Editorial Bridal & Couple Portrait Sessions',
        'Cinematic Film & Highlight Options',
        'Bespoke Wedding Album Consultation',
      ],
      bn: [
        'একাধিক দিনের বিবাহ ও রিসেপশন কভারেজ',
        'এডিটোরিয়াল ব্রাইডাল ও কাপল পোর্ট্রেট সেশন',
        'সিনেম্যাটিক ফিল্ম ও হাইলাইট অপশন',
        'কাস্টমাইজড ওয়েডিং অ্যালবাম পরামর্শ',
      ],
    },
    featured: true,
  },
  {
    id: 'luxury-cinematic',
    tierLabel: { en: 'Collection 03 · Bespoke Signature', bn: 'কালেকশন ০৩ · সিগনেচার এক্সপেরিয়েন্স' },
    title: { en: 'Luxury Cinematic Package', bn: 'লাক্সারি সিনেম্যাটিক প্যাকেজ' },
    tagline: {
      en: 'Our complete bespoke wedding photography, pre-wedding, and luxury film experience.',
      bn: 'প্রি-ওয়েডিং, সম্পূর্ণ বিবাহ ফটোগ্রাফি এবং লাক্সারি সিনেম্যাটিক ফিল্মের পূর্ণাঙ্গ অভিজ্ঞতা।',
    },
    description: {
      en: 'An end-to-end artistic collaboration from pre-wedding planning through every ritual, reception evening, cinematic film storytelling, and heirloom album craft.',
      bn: 'প্রি-ওয়েডিং পরিকল্পনা থেকে শুরু করে প্রতিটি আচার, রিসেপশন সন্ধ্যা, সিনেম্যাটিক ফিল্ম এবং প্রিমিয়াম অ্যালবাম পর্যন্ত সম্পূর্ণ অভিজ্ঞতা।',
    },
    focusAreas: {
      en: [
        'Pre-Wedding, Rituals, Wedding & Reception',
        'Complete Candid, Traditional & Cinema Storytelling',
        'Aerial Drone Perspectives (Venue Permitting)',
        'Heirloom Album Design & Dedicated Consultation',
      ],
      bn: [
        'প্রি-ওয়েডিং, আচার, বিবাহ ও রিসেপশন',
        'সম্পূর্ণ ক্যান্ডিড, ঐতিহ্যবাহী ও সিনেম্যাটিক স্টোরিটেলিং',
        'এরিয়াল ড্রোন শট (ভেন্যুর অনুমতি সাপেক্ষে)',
        'প্রিমিয়াম অ্যালবাম ডিজাইন ও নিবেদিত পরামর্শ',
      ],
    },
  },
];

export interface TestimonialPlaceholder {
  id: string;
  slotLabel: BilingualText;
  placeholderQuote: BilingualText;
  placeholderCouple: BilingualText;
  placeholderEvent: BilingualText;
}

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'slot-1',
    slotLabel: { en: 'Editable Sample Slot 01', bn: 'নমুনা স্থান ০১ (সম্পাদনাযোগ্য)' },
    placeholderQuote: {
      en: 'Reserved for verified client feedback from a Bengali wedding couple in Kolkata once submitted by the studio.',
      bn: 'স্টুডিওর পক্ষ থেকে প্রকৃত দম্পতির অনুমোদিত মতামত যুক্ত করার জন্য এই স্থানটি সংরক্ষিত রয়েছে।',
    },
    placeholderCouple: { en: 'Client Name — To Be Added', bn: 'ক্লায়েন্টের নাম — শীঘ্রই যুক্ত হবে' },
    placeholderEvent: { en: 'Verified Bengali Wedding · Kolkata', bn: 'অনুমোদিত বাঙালি বিবাহ · কলকাতা' },
  },
  {
    id: 'slot-2',
    slotLabel: { en: 'Editable Sample Slot 02', bn: 'নমুনা স্থান ০২ (সম্পাদনাযোগ্য)' },
    placeholderQuote: {
      en: 'Reserved for an authentic couple testimonial sharing their candid photography and cinematic wedding film experience.',
      bn: 'ক্যান্ডিড ফটোগ্রাফি ও সিনেম্যাটিক ওয়েডিং ফিল্মের প্রকৃত অভিজ্ঞতা যুক্ত করার জন্য সংরক্ষিত।',
    },
    placeholderCouple: { en: 'Client Name — To Be Added', bn: 'ক্লায়েন্টের নাম — শীঘ্রই যুক্ত হবে' },
    placeholderEvent: { en: 'Verified Pre-Wedding & Reception · West Bengal', bn: 'প্রি-ওয়েডিং ও রিসেপশন · পশ্চিমবঙ্গ' },
  },
  {
    id: 'slot-3',
    slotLabel: { en: 'Editable Sample Slot 03', bn: 'নমুনা স্থান ০৩ (সম্পাদনাযোগ্য)' },
    placeholderQuote: {
      en: 'Reserved for verified family feedback about their heirloom wedding album and celebration photography with Just A Click.',
      bn: 'ওয়েডিং অ্যালবাম এবং পারিবারিক ফটোগ্রাফির প্রকৃত অভিজ্ঞতা প্রকাশের জন্য সংরক্ষিত স্থান।',
    },
    placeholderCouple: { en: 'Family Name — To Be Added', bn: 'পরিবারের নাম — শীঘ্রই যুক্ত হবে' },
    placeholderEvent: { en: 'Verified Family Celebration · Kolkata', bn: 'পারিবারিক অনুষ্ঠান · কলকাতা' },
  },
];

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-book-2027',
    question: {
      en: 'How can I book wedding photography for 2027?',
      bn: '২০২৭ সালের বিয়ের ফটোগ্রাফি কীভাবে বুক করব?',
    },
    answer: {
      en: 'You can reach us directly on WhatsApp (+91 94774 68114), call us, send an email to justaclickstudio@gmail.com, or submit our Booking Enquiry Form with your preferred 2027 dates and events. Our studio will check availability and confirm directly with you.',
      bn: 'আপনি সরাসরি হোয়াটসঅ্যাপ (+91 94774 68114), ফোন কল, ইমেইল (justaclickstudio@gmail.com) অথবা আমাদের বুকিং এনকোয়ারি ফর্মের মাধ্যমে আপনার ২০২৭ সালের তারিখ ও অনুষ্ঠানের বিবরণ পাঠাতে পারেন। স্টুডিও সরাসরি তারিখ যাচাই করে আপনার সাথে যোগাযোগ করবে।',
    },
  },
  {
    id: 'faq-services',
    question: {
      en: 'What photography services do you offer?',
      bn: 'আপনারা কী কী ফটোগ্রাফি পরিষেবা প্রদান করেন?',
    },
    answer: {
      en: 'We offer Wedding Photography, Wedding Cinematography, Candid and Traditional Photography, Pre-Wedding Photoshoots, Engagement, Haldi, Mehendi, Reception, Bridal & Couple Portraits, Drone Photography & Videography, Birthday, Anniversary, Maternity, Baby & Newborn, Family Photography, and Wedding Album Designing & Printing.',
      bn: 'আমরা বিবাহ ফটোগ্রাফি, সিনেম্যাটোগ্রাফি, ক্যান্ডিড ও ঐতিহ্যবাহী ফটোগ্রাফি, প্রি-ওয়েডিং, এনগেজমেন্ট, গায়ে হলুদ, মেহেন্দি, রিসেপশন, ব্রাইডাল ও কাপল পোর্ট্রেট, ড্রোন শুট, জন্মদিন, বিবাহবার্ষিকী, ম্যাটারনিটি, শিশু ও নবজাতক, পারিবারিক ফটোগ্রাফি এবং ওয়েডিং অ্যালবাম ডিজাইন ও প্রিন্টিং পরিষেবা দিয়ে থাকি।',
    },
  },
  {
    id: 'faq-prewedding',
    question: {
      en: 'Do you provide pre-wedding photoshoots?',
      bn: 'আপনারা কি প্রি-ওয়েডিং ফটোশুট করেন?',
    },
    answer: {
      en: 'Yes. We craft personalised pre-wedding photoshoots and pre-wedding films across Kolkata and scenic locations, thoughtfully planned around your style, comfort, and story as a couple.',
      bn: 'হ্যাঁ। আমরা কলকাতা ও সুন্দর লোকেশনে আপনাদের পছন্দ ও স্বাচ্ছন্দ্য অনুযায়ী ব্যক্তিগতকৃত প্রি-ওয়েডিং ফটোশুট এবং প্রি-ওয়েডিং ফিল্ম তৈরি করি।',
    },
  },
  {
    id: 'faq-films',
    question: {
      en: 'Do you provide cinematic wedding films?',
      bn: 'আপনারা কি সিনেম্যাটিক ওয়েডিং ফিল্ম তৈরি করেন?',
    },
    answer: {
      en: 'Yes. Alongside still photography, we create Wedding Highlights, Cinematic Wedding Films, Pre-Wedding Films, Couple Stories, and Wedding Teasers crafted to preserve the voices, music, and emotion of your celebration.',
      bn: 'হ্যাঁ। ফটোগ্রাফির পাশাপাশি আমরা ওয়েডিং হাইলাইটস, সিনেম্যাটিক ওয়েডিং ফিল্ম, প্রি-ওয়েডিং ফিল্ম, কাপল স্টোরি এবং ওয়েডিং টিজার তৈরি করি।',
    },
  },
  {
    id: 'faq-customise',
    question: {
      en: 'Can I customise a photography package?',
      bn: 'আমি কি আমার প্রয়োজন অনুযায়ী ফটোগ্রাফি প্যাকেজ কাস্টমাইজ করতে পারি?',
    },
    answer: {
      en: 'Absolutely. Every wedding has its own rituals, guest size, and number of days. Whether you are considering our Essential, Premium, or Luxury Cinematic collection, contact us and we will tailor a package specifically for your celebration.',
      bn: 'অবশ্যই। প্রতিটি বিয়ের অনুষ্ঠান ও দিনসংখ্যা ভিন্ন হয়। আমাদের এসেনশিয়াল, প্রিমিয়াম বা লাক্সারি সিনেম্যাটিক প্যাকেজ—আপনার প্রয়োজন অনুযায়ী যেকোনো প্যাকেজ কাস্টমাইজ করে দেওয়া হয়।',
    },
  },
  {
    id: 'faq-contact',
    question: {
      en: 'How can I contact Just A Click?',
      bn: 'Just A Click-এর সাথে কীভাবে যোগাযোগ করব?',
    },
    answer: {
      en: 'You can call or message us on WhatsApp at +91 94774 68114, or email justaclickstudio@gmail.com. We are based in Kolkata, West Bengal, India.',
      bn: 'আপনি +91 94774 68114 নম্বরে কল বা হোয়াটসঅ্যাপ করতে পারেন, অথবা justaclickstudio@gmail.com ঠিকানায় ইমেইল পাঠাতে পারেন। আমাদের অবস্থান কলকাতা, পশ্চিমবঙ্গ, ভারত।',
    },
  },
  {
    id: 'faq-how-early',
    question: {
      en: 'How early should I reserve my wedding date?',
      bn: 'বিয়ের কতদিন আগে তারিখ বুক করা উচিত?',
    },
    answer: {
      en: 'Popular Bengali and Indian wedding seasons in Kolkata fill up quickly, especially auspicious dates. We recommend reaching out as soon as your wedding dates are finalised—our 2027 wedding pre-bookings are currently open, subject to studio confirmation.',
      bn: 'কলকাতায় শুভ বিবাহের তারিখগুলোতে চাহিদা খুব বেশি থাকে। তাই আপনার বিয়ের তারিখ চূড়ান্ত হওয়ার সাথে সাথেই যোগাযোগ করার পরামর্শ দিই। ২০২৭ সালের প্রি-বুকিং এখন চলছে (স্টুডিওর নিশ্চিতকরণ সাপেক্ষে)।',
    },
  },
];

export const EVENT_TYPE_OPTIONS: { value: string; label: BilingualText }[] = [
  { value: 'Wedding', label: { en: 'Wedding', bn: 'বিবাহ (Wedding)' } },
  { value: 'Pre-Wedding', label: { en: 'Pre-Wedding', bn: 'প্রি-ওয়েডিং (Pre-Wedding)' } },
  { value: 'Engagement', label: { en: 'Engagement', bn: 'এনগেজমেন্ট ও আশীর্বাদ (Engagement)' } },
  { value: 'Haldi', label: { en: 'Haldi', bn: 'গায়ে হলুদ (Haldi)' } },
  { value: 'Mehendi', label: { en: 'Mehendi', bn: 'মেহেন্দি (Mehendi)' } },
  { value: 'Reception', label: { en: 'Reception', bn: 'রিসেপশন ও বৌভাত (Reception)' } },
  { value: 'Birthday', label: { en: 'Birthday', bn: 'জন্মদিন (Birthday)' } },
  { value: 'Other', label: { en: 'Other', bn: 'অন্যান্য অনুষ্ঠান (Other)' } },
];

export const UI_COPY = {
  brandTaglineMain: {
    en: 'Your Story. Your Moments. Our Photography.',
    bn: 'আপনার গল্প। আপনার মুহূর্ত। আমাদের ফটোগ্রাফি।',
  },
  brandTaglineSecondary: {
    en: 'Turning Beautiful Moments Into Timeless Memories.',
    bn: 'সুন্দর মুহূর্তগুলোকে চিরন্তন স্মৃতিতে রূপান্তর করি।',
  },
  footerMotto: {
    en: 'Capturing Moments. Creating Memories.',
    bn: 'মুহূর্ত ধরি, স্মৃতি গড়ি।',
  },
  introTagline: {
    en: 'Every Frame Tells A Love Story.',
    bn: 'প্রতিটি ফ্রেম বলে একটি ভালোবাসার গল্প।',
  },
  enterWebsite: {
    en: 'ENTER WEBSITE',
    bn: 'ওয়েবসাইটে প্রবেশ করুন',
  },
  campaignBadge: {
    en: '2027 WEDDING PRE-BOOKING OPEN',
    bn: '২০২৭ সালের বিবাহ প্রি-বুকিং শুরু হয়েছে',
  },
  heroHeading: {
    en: 'WE CAPTURE LOVE. YOU KEEP IT FOREVER.',
    bn: 'ভালোবাসার মুহূর্ত, স্মৃতিতে চিরকাল।',
  },
  heroSubtitle: {
    en: 'Luxury Wedding Photography & Cinematography in Kolkata, West Bengal.',
    bn: 'কলকাতা, পশ্চিমবঙ্গে লাক্সারি ওয়েডিং ফটোগ্রাফি ও সিনেম্যাটোগ্রাফি।',
  },
  book2027Cta: {
    en: 'BOOK YOUR 2027 WEDDING',
    bn: '২০২৭ বিবাহ বুক করুন',
  },
  exploreWorkCta: {
    en: 'EXPLORE OUR WORK',
    bn: 'আমাদের কাজ দেখুন',
  },
  aboutHeading: {
    en: "WE DON'T JUST TAKE PHOTOGRAPHS. WE PRESERVE EMOTIONS.",
    bn: 'আমরা শুধু ছবি তুলি না, আমরা আবেগ সংরক্ষণ করি।',
  },
  aboutKicker: {
    en: 'About Just A Click',
    bn: 'আমাদের পরিচয়',
  },
  servicesKicker: {
    en: 'Our Photography Services',
    bn: 'আমাদের ফটোগ্রাফি পরিষেবা',
  },
  servicesHeading: {
    en: 'Crafted For Every Celebration & Sacred Ritual.',
    bn: 'প্রতিটি উৎসব ও পবিত্র আচারের জন্য নিবেদিত।',
  },
  portfolioKicker: {
    en: 'Featured Wedding Portfolio',
    bn: 'নির্বাচিত ওয়েডিং ফটোগ্যালারি',
  },
  portfolioHeading: {
    en: 'STORIES WE HAVE CAPTURED.',
    bn: 'আমাদের ফ্রেমে ধরা ভালোবাসার গল্প।',
  },
  sampleNoticeTitle: {
    en: 'Curated Editorial Visual Samples',
    bn: 'নমুনা এডিটোরিয়াল ভিজ্যুয়াল',
  },
  sampleNoticeText: {
    en: 'The photographs displayed below are curated editorial Indian & Bengali wedding visual samples presented to illustrate our aesthetic direction. Contact Just A Click on WhatsApp to preview verified studio client galleries.',
    bn: 'নিচে প্রদর্শিত ছবিগুলো আমাদের শৈল্পিক দৃষ্টিভঙ্গি তুলে ধরার জন্য কিউরেটেড বাঙালি ও ভারতীয় বিয়ের স্যাম্পল ভিজ্যুয়াল। স্টুডিওর আসল ক্লায়েন্ট গ্যালারি দেখতে হোয়াটসঅ্যাপে যোগাযোগ করুন।',
  },
  filmsKicker: {
    en: 'Cinematic Wedding Films',
    bn: 'সিনেম্যাটিক ওয়েডিং ফিল্ম',
  },
  filmsHeading: {
    en: 'YOUR WEDDING. YOUR FILM. YOUR FOREVER.',
    bn: 'আপনার বিয়ে। আপনার ফিল্ম। আপনার চিরন্তন স্মৃতি।',
  },
  booking2027Heading: {
    en: '2027 WEDDING BOOKINGS ARE NOW OPEN!',
    bn: '২০২৭ সালের বিয়ের বুকিং এখন খোলা!',
  },
  booking2027Support: {
    en: 'Your special day deserves extraordinary photography. Reserve your wedding photography and cinematography dates for 2027.',
    bn: '২০২৭ সালের বিয়ের ফটোগ্রাফি ও সিনেম্যাটোগ্রাফির বুকিং শুরু হয়েছে। আপনার জীবনের বিশেষ দিনটিকে স্মরণীয় করে রাখতে আজই যোগাযোগ করুন।',
  },
  booking2027Note: {
    en: 'All wedding dates are subject to direct availability confirmation by Just A Click Photography & Wedding Studio.',
    bn: 'সকল তারিখের প্রাপ্যতা স্টুডিওর সরাসরি নিশ্চিতকরণ সাপেক্ষে।',
  },
  booking2027Cta: {
    en: 'BOOK YOUR 2027 DATE NOW',
    bn: '২০২৭ তারিখ এখনই বুক করুন',
  },
  whyChooseKicker: {
    en: 'Why Choose Just A Click',
    bn: 'কেন Just A Click বেছে নেবেন',
  },
  whyChooseHeading: {
    en: 'Artistry Rooted in Warmth, Poise & Human Connection.',
    bn: 'আন্তরিকতা, নান্দনিকতা ও মানবিক অনুভূতির মেলবন্ধন।',
  },
  packagesKicker: {
    en: 'Wedding Collections',
    bn: 'ওয়েডিং প্যাকেজ সমূহ',
  },
  packagesHeading: {
    en: 'Bespoke Photography & Film Collections.',
    bn: 'আপনার উদযাপনের জন্য কাস্টমাইজড প্যাকেজ।',
  },
  packagesCustomNote: {
    en: 'Contact us for customised packages.',
    bn: 'কাস্টমাইজড প্যাকেজের জন্য আমাদের সাথে যোগাযোগ করুন।',
  },
  getPackageDetails: {
    en: 'GET PACKAGE DETAILS',
    bn: 'প্যাকেজের বিস্তারিত জানুন',
  },
  enquiryKicker: {
    en: 'Booking Enquiry',
    bn: 'বুকিং এনকোয়ারি',
  },
  enquiryHeading: {
    en: 'Tell Us About Your Celebration.',
    bn: 'আপনার অনুষ্ঠানের বিস্তারিত জানান।',
  },
  testimonialsKicker: {
    en: 'Client Reflections',
    bn: 'দম্পতি ও পরিবারের কথা',
  },
  testimonialsHeading: {
    en: 'Words From Celebrations We Serve.',
    bn: 'আমাদের সাথে কাটানো স্মৃতির কথা।',
  },
  testimonialsNotice: {
    en: 'Editable placeholder layout — genuine client reviews will be published here only after verified submission to the studio.',
    bn: 'এটি সম্পাদনাযোগ্য নমুনা লেআউট — শুধুমাত্র প্রকৃত ক্লায়েন্টদের অনুমোদিত মতামতই এখানে প্রকাশ করা হবে।',
  },
  faqKicker: {
    en: 'Frequently Asked Questions',
    bn: 'সাধারণ জিজ্ঞাসা',
  },
  faqHeading: {
    en: 'Everything You Need To Know.',
    bn: 'বুকিং ও পরিষেবা সংক্রান্ত প্রশ্নোত্তর।',
  },
  contactKicker: {
    en: 'Studio Concierge · Kolkata',
    bn: 'যোগাযোগ · কলকাতা',
  },
  contactHeading: {
    en: "LET'S CAPTURE YOUR BEAUTIFUL STORY.",
    bn: 'আসুন, আপনার সুন্দর গল্পটি ফ্রেমবন্দি করি।',
  },
  exploreService: {
    en: 'Explore Service',
    bn: 'বিস্তারিত দেখুন',
  },
  whatsappEnquiry: {
    en: 'WhatsApp Enquiry',
    bn: 'হোয়াটসঅ্যাপ এনকোয়ারি',
  },
  soundOn: {
    en: 'Sound On',
    bn: 'শব্দ চালু',
  },
  soundOff: {
    en: 'Sound Off',
    bn: 'শব্দ বন্ধ',
  },
  replayVoice: {
    en: 'Replay Welcome Voice',
    bn: 'স্বাগতম ভয়েস আবার শুনুন',
  },
  playVoice: {
    en: 'Play Welcome Voice',
    bn: 'স্বাগতম ভয়েস শুনুন',
  },
  stopVoice: {
    en: 'Stop Voice',
    bn: 'ভয়েস থামান',
  },
} as const;
