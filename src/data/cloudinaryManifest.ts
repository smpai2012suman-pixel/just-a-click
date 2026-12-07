/**
 * Verified Cloudinary Client Photography & Album Manifest
 *
 * Primary Collection (27 photos):
 *   https://collection.cloudinary.com/oze8bmch/7abc5b1b55edc741bf8a470c957297f9
 * Companion Studio Collection (14 photos):
 *   https://collection.cloudinary.com/oze8bmch/ab29c4cc9b63d2ef5dbb9447aad128d9
 *
 * Every photograph below was individually accessed and visually inspected.
 * Structured with explicit Firestore-compatible Album & Photo metadata so the
 * owner can later manage uploads, albums, categories, captions, ordering, and
 * publishing from a future Admin Panel without changing public components.
 */

export type AlbumCategoryId =
  | 'all'
  | 'wedding-photography'
  | 'pre-wedding-photography'
  | 'bride-and-groom'
  | 'reception'
  | 'haldi-ceremony'
  | 'traditional-ceremony'
  | 'annaprashan'
  | 'birthday-photography'
  | 'family-photography'
  | 'couple-portrait'
  | 'other-photography';

export interface AlbumCategoryOption {
  id: AlbumCategoryId;
  labelEn: string;
  labelBn: string;
}

export interface AlbumPhotoRecord {
  id: string;
  albumId: string;
  albumTitleEn: string;
  albumTitleBn: string;
  eventCategory: Exclude<AlbumCategoryId, 'all'>;
  eventCategoryLabelEn: string;
  eventCategoryLabelBn: string;
  publicId: string;
  imageUrl: string;
  thumbnailUrl: string;
  lightboxUrl: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape' | 'square';
  focalPosition: string;
  sortOrder: number;
  titleEnglish: string;
  titleBangla: string;
  captionEnglish: string;
  captionBangla: string;
  altEnglish: string;
  altBangla: string;
  eventDate?: string;
  featured: boolean;
  published: boolean;
  hasWhiteBorder?: boolean;
  collectionSource: 'primary-27' | 'companion-14';
  needsConfirmation?: string;
}

export interface ClientAlbumRecord {
  albumId: string;
  albumTitle: string;
  albumTitleBn: string;
  albumSubtitleEn: string;
  albumSubtitleBn: string;
  eventCategory: Exclude<AlbumCategoryId, 'all'>;
  eventCategoryLabelEn: string;
  eventCategoryLabelBn: string;
  coverImageUrl: string;
  coverThumbnailUrl: string;
  coverFocalPosition: string;
  sortOrder: number;
  eventDate?: string;
  featured: boolean;
  published: boolean;
  isUnsorted?: boolean;
  needsOwnerConfirmation?: string;
  photos: AlbumPhotoRecord[];
}

function cldOpt(originalUrl: string, transform: string): string {
  return originalUrl.replace('/image/upload/', `/image/upload/${transform}/`);
}

interface RawPhotoSeed {
  id: string;
  publicId: string;
  originalUrl: string;
  width: number;
  height: number;
  focalPosition?: string;
  titleEn: string;
  titleBn: string;
  captionEn: string;
  captionBn: string;
  altEn: string;
  altBn: string;
  featured?: boolean;
  hasWhiteBorder?: boolean;
  collectionSource: 'primary-27' | 'companion-14';
  needsConfirmation?: string;
}

interface RawAlbumSeed {
  albumId: string;
  albumTitle: string;
  albumTitleBn: string;
  albumSubtitleEn: string;
  albumSubtitleBn: string;
  eventCategory: Exclude<AlbumCategoryId, 'all'>;
  eventCategoryLabelEn: string;
  eventCategoryLabelBn: string;
  sortOrder: number;
  featured: boolean;
  isUnsorted?: boolean;
  needsOwnerConfirmation?: string;
  photos: RawPhotoSeed[];
}

const RAW_ALBUMS: RawAlbumSeed[] = [
  {
    albumId: 'album-golden-fairylight-reception',
    albumTitle: 'Golden Fairy-Light Reception',
    albumTitleBn: 'সোনালি আলোর রিসেপশন সন্ধ্যা',
    albumSubtitleEn:
      'Evening reception portraits beneath cascading golden fairy lights and reflective water.',
    albumSubtitleBn:
      'ঝলমলে সোনালি আলো ও জলের প্রতিফলনের মাঝে রিসেপশন সন্ধ্যার নবদম্পতি।',
    eventCategory: 'reception',
    eventCategoryLabelEn: 'Reception',
    eventCategoryLabelBn: 'রিসেপশন',
    sortOrder: 1,
    featured: true,
    needsOwnerConfirmation:
      'Grouped visually by matching attire and golden fairy-light courtyard setting; owner can rename or adjust in Admin Panel.',
    photos: [
      {
        id: 'p27-02-fairylight-selfie',
        publicId: '72768996-4d31-4eec-ad75-d09184635ae6',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/72768996-4d31-4eec-ad75-d09184635ae6.jpg?_s=public-apps',
        width: 1600,
        height: 1067,
        focalPosition: 'object-[50%_25%]',
        titleEn: 'Starlight Selfie Under Golden Lights',
        titleBn: 'সোনালি আলোর নিচে নবদম্পতির হাসি',
        captionEn:
          'Bride in royal-blue and magenta Banarasi saree with groom in matching blue bandhgala capturing a joyful moment under cascading fairy lights.',
        captionBn:
          'সোনালি আলোর চাঁদোয়ার নিচে নীল-গোলাপি বেনারসি ও নীল বন্ধগলায় নবদম্পতির প্রাণবন্ত মুহূর্ত।',
        altEn:
          'Bengali reception couple smiling together for a phone selfie beneath golden fairy lights reflecting on water',
        altBn:
          'সোনালি আলোর প্রতিফলনের মাঝে রিসেপশন সন্ধ্যায় হাস্যোজ্জ্বল বাঙালি নবদম্পতি',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-06-fairylight-playful',
        publicId: '401c828a-3eed-4d28-8b18-bdab735ea8a9',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/401c828a-3eed-4d28-8b18-bdab735ea8a9.jpg?_s=public-apps',
        width: 1600,
        height: 1067,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Playful Reception Candid',
        titleBn: 'রিসেপশন সন্ধ্যার মিষ্টি খুনসুটি',
        captionEn:
          'A candid, lighthearted moment as the smiling bride playfully pulls her groom’s cheeks beneath sparkling evening lights.',
        captionBn:
          'ঝলমলে সন্ধ্যার আলোয় বরের গালে কনের মিষ্টি খুনসুটির স্বতঃস্ফূর্ত ক্যান্ডিড ফ্রেম।',
        altEn:
          'Smiling Bengali bride in blue and pink Banarasi playfully pinching groom cheeks beneath golden bokeh lights',
        altBn:
          'সোনালি আলোর মাঝে বরের গালে ভালোবাসার খুনসুটিতে হাস্যোজ্জ্বল নববধূ',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-10-fairylight-portrait',
        publicId: 'f6fb7206-5cc4-4f44-82c4-d4322ba204e5',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626914/f6fb7206-5cc4-4f44-82c4-d4322ba204e5.jpg?_s=public-apps',
        width: 1600,
        height: 1067,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Evening Depth & Warm Bokeh',
        titleBn: 'সন্ধ্যার আলোয় গভীর পোর্ট্রেট',
        captionEn:
          'Cinematic shallow-depth portrait of the groom in royal blue with the bride softly framed in glowing golden bokeh.',
        captionBn:
          'সোনালি বোকেহ আলোর মাঝে বরের নিখুঁত ফোকাস ও নেপথ্যে কনের স্নিগ্ধ উপস্থিতি।',
        altEn:
          'Groom in navy bandhgala photographed in sharp focus with bride softly blurred against warm golden fairy lights',
        altBn:
          'সোনালি আলোর আবহে বরের পোর্ট্রেট ও নেপথ্যে নববধূর মধুর উপস্থিতি',
        featured: false,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-bengali-wedding-mandap',
    albumTitle: 'Traditional Bengali Wedding Ceremony',
    albumTitleBn: 'ঐতিহ্যবাহী বাঙালি বিবাহ আসর',
    albumSubtitleEn:
      'Bride and groom in shola mukut, topor, jasmine garlands, and vibrant Banarasi silk.',
    albumSubtitleBn:
      'শোলার মুকুট, টোপর, ফুলের মালা ও বেনারসি সাজে বাঙালি বিবাহের চিরন্তন মুহূর্ত।',
    eventCategory: 'wedding-photography',
    eventCategoryLabelEn: 'Wedding Photography',
    eventCategoryLabelBn: 'বিবাহ ফটোগ্রাফি',
    sortOrder: 2,
    featured: true,
    needsOwnerConfirmation:
      'Grouped visually by matching wedding attire and mandap decor; owner can assign custom album title.',
    photos: [
      {
        id: 'p27-08-mandap-embrace',
        publicId: '94cf69cc-887b-42c9-b89b-bdbb1629fc82',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626914/94cf69cc-887b-42c9-b89b-bdbb1629fc82.jpg?_s=public-apps',
        width: 1066,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Warm Embrace in Shola Topor & Mukut',
        titleBn: 'টোপর ও মুকুটে স্নিগ্ধ আলিঙ্গন',
        captionEn:
          'Smiling Bengali bride in crimson and violet Banarasi silk wrapping her henna-adorned arms around her groom wearing traditional topor and garlands.',
        captionBn:
          'শোলার মুকুট ও মেহেন্দি রাঙা হাতে টোপর পরিহিত বরকে জড়িয়ে ধরা কনের হাস্যোজ্জ্বল মুহূর্ত।',
        altEn:
          'Bengali bride in mukut and garlands embracing seated groom wearing traditional white topor and golden punjabi',
        altBn:
          'শোলার টোপর পরা বরকে জড়িয়ে ধরা বাঙালি নববধূর বিবাহ পোর্ট্রেট',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-22-mandap-glance',
        publicId: '1fbe4648-117a-4806-b67e-ce3723560e68',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626912/1fbe4648-117a-4806-b67e-ce3723560e68.jpg?_s=public-apps',
        width: 1066,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Tender Glance Under the Floral Arch',
        titleBn: 'ফুলের তোরণের নিচে ভালোবাসার চাহনি',
        captionEn:
          'Beneath pink wedding blooms, the bride touches her groom’s cheek as they share an affectionate newlywed glance.',
        captionBn:
          'গোলাপি ফুলের তোরণের নিচে বরের গালে কনের আদরের স্পর্শ ও আবেগঘন চাহনি।',
        altEn:
          'Bengali groom in traditional topor gazing warmly at smiling bride in red Banarasi beneath pink floral mandap arch',
        altBn:
          'ফুলের তোরণের নিচে টোপর পরা বর ও বেনারসি পরা কনের অন্তরঙ্গ চাহনি',
        featured: true,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-royal-purple-reception',
    albumTitle: 'Royal Purple Banarasi Reception',
    albumTitleBn: 'রাজকীয় বেগুনি বেনারসি রিসেপশন',
    albumSubtitleEn:
      'Regal indoor reception portraits framed by crimson floral arches and velvet gold accents.',
    albumSubtitleBn:
      'লাল গোলাপের তোরণ ও রাজকীয় বেনারসিতে রিসেপশন সন্ধ্যার অভিজাত পোর্ট্রেট।',
    eventCategory: 'reception',
    eventCategoryLabelEn: 'Reception',
    eventCategoryLabelBn: 'রিসেপশন',
    sortOrder: 3,
    featured: true,
    needsOwnerConfirmation:
      'Grouped visually by matching purple Banarasi, crimson velvet stole, and red rose arch.',
    photos: [
      {
        id: 'p27-18-purple-reception-wide',
        publicId: '7a76d0ba-fc71-45a2-a96d-8bf2faf0c602',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/7a76d0ba-fc71-45a2-a96d-8bf2faf0c602.jpg?_s=public-apps',
        width: 1600,
        height: 900,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Regal Reception Embrace',
        titleBn: 'রিসেপশন সন্ধ্যার অভিজাত আলিঙ্গন',
        captionEn:
          'Widescreen reception portrait of the bride in royal purple-and-gold Banarasi silk and groom in midnight sherwani with crimson stole.',
        captionBn:
          'বেগুনি-সোনালি বেনারসি ও মখমলের উত্তরীয়ে রিসেপশন মঞ্চে নবদম্পতির ওয়াইডস্ক্রিন পোর্ট্রেট।',
        altEn:
          'Newlywed bride in royal purple Banarasi saree embracing groom in midnight sherwani and red velvet stole before floral arch',
        altBn:
          'লাল ফুলের সাজসজ্জার সামনে বেগুনি বেনারসি ও শেরওয়ানিতে নবদম্পতির রিসেপশন ছবি',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-19-purple-reception-sofa',
        publicId: 'ba384cd1-8d6e-430f-87d0-2221d18259fc',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626912/ba384cd1-8d6e-430f-87d0-2221d18259fc.jpg?_s=public-apps',
        width: 1067,
        height: 1600,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Beneath the Crimson Rose Arch',
        titleBn: 'লাল গোলাপের তোরণের নিচে',
        captionEn:
          'Classic reception stage portrait with the bride poised on an ivory-and-gold settee and the groom standing gracefully behind her.',
        captionBn:
          'সোনালি সোফায় উপবিষ্ট কনে ও পাশে দণ্ডায়মান বরের রাজকীয় রিসেপশন পোর্ট্রেট।',
        altEn:
          'Bride in royal purple Banarasi seated on ivory and gold reception sofa with groom standing behind beneath red floral arch',
        altBn:
          'রিসেপশন মঞ্চের সোফায় কনে এবং পেছনে দাঁড়ানো বরের ক্লাসিক পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-bengali-rituals-archive',
    albumTitle: 'Sacred Bengali Wedding Rituals',
    albumTitleBn: 'পবিত্র বাঙালি বিবাহ আচার',
    albumSubtitleEn:
      'Authentic moments of Gatchhora, Sindoor Daan, and chandelier-lit newlywed warmth.',
    albumSubtitleBn:
      'গাঁটছড়া, শুভ সিঁদুরদান এবং ঝাড়বাতির আলোয় বাঙালি বিবাহের চিরস্মরণীয় অধ্যায়।',
    eventCategory: 'traditional-ceremony',
    eventCategoryLabelEn: 'Traditional Ceremony',
    eventCategoryLabelBn: 'ঐতিহ্যবাহী অনুষ্ঠান',
    sortOrder: 4,
    featured: true,
    needsOwnerConfirmation:
      'Curated ritual highlights from companion Cloudinary collection; owner may split by individual wedding client.',
    photos: [
      {
        id: 'c14-02-gatchhora',
        publicId: 'গাঠছড়া',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/%E0%A6%97%E0%A6%BE%E0%A6%A0%E0%A6%9B%E0%A7%9C%E0%A6%BE.jpg?_s=public-apps',
        width: 3481,
        height: 2323,
        focalPosition: 'object-[50%_25%]',
        titleEn: 'Sacred Gatchhora Knot',
        titleBn: 'পবিত্র গাঁটছড়া বাঁধন',
        captionEn:
          'Bride and groom sharing a joyous smile while lifting their knotted red-and-white Gatchhora cloth during the Bengali wedding ritual.',
        captionBn:
          'লাল বেনারসি ও শোলার মুকুটে সজ্জিত কনে এবং বরের পবিত্র গাঁটছড়া বাঁধার হাস্যোজ্জ্বল মুহূর্ত।',
        altEn:
          'Bengali bride and groom smiling while holding the knotted Gatchhora cloth during their wedding ceremony',
        altBn:
          'বাঙালি বিবাহে পবিত্র গাঁটছড়া ধরে বর ও কনের হাস্যোজ্জ্বল মুহূর্ত',
        featured: true,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-12-sindoor-closeup',
        publicId: 'সিঁদুরদান',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%B8%E0%A6%BF%E0%A6%81%E0%A6%A6%E0%A7%81%E0%A6%B0%E0%A6%A6%E0%A6%BE%E0%A6%A8.jpg?_s=public-apps',
        width: 1080,
        height: 1440,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Radiant Sindoor Daan',
        titleBn: 'শুভ সিঁদুরদান',
        captionEn:
          'Intimate close-up of a smiling Bengali bride in mukut and white chandan alpona during the sacred Sindoor Daan ritual.',
        captionBn:
          'চন্দনের আলপনা, সোনার নথ এবং মুকুটে সজ্জিত বাঙালি কনের শুভ সিঁদুরদানের আবেগঘন মুহূর্ত।',
        altEn:
          'Close-up of smiling Bengali bride in mukut and chandan art during the Sindoor Daan ritual',
        altBn:
          'শোলার মুকুট ও চন্দনের সাজে বাঙালি কনের শুভ সিঁদুরদানের ক্লোজ-আপ ছবি',
        featured: true,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-04-sindoor-gaze',
        publicId: 'c901af37-5253-453c-a75c-35022cdbf0da',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/c901af37-5253-453c-a75c-35022cdbf0da.jpg?_s=public-apps',
        width: 2560,
        height: 1706,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Eyes of the Bride — Sindoor Ritual',
        titleBn: 'সিঁদুরদানের মুহূর্তে কনের দৃষ্টি',
        captionEn:
          'Expressive documentary close-up of a Bengali bride framed in crimson silk and gold jewellery as vermilion is applied.',
        captionBn:
          'লাল ওড়না, শোলার মুকুট ও চন্দনের সাজে সিঁদুরদানের পবিত্র মুহূর্তে কনের গভীর দৃষ্টি।',
        altEn:
          'Bengali bride in crimson veil and gold jewellery looking at camera during Sindoor Daan',
        altBn:
          'সিঁদুরদানের সময় লাল বেনারসি ও সোনার গয়নায় সজ্জিত বাঙালি কনের ছবি',
        featured: true,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-05-chandelier-embrace',
        publicId: '36126075-eaaa-4f11-a9aa-ffe66e4fbe7f',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/36126075-eaaa-4f11-a9aa-ffe66e4fbe7f.jpg?_s=public-apps',
        width: 1708,
        height: 2560,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Tender Newlywed Embrace',
        titleBn: 'নবদম্পতির স্নেহময় আলিঙ্গন',
        captionEn:
          'Quiet affection after the vows as the bride leans peacefully on her groom’s shoulder beneath floral chandeliers.',
        captionBn:
          'লাল গোলাপ ও ঝাড়বাতির আলোর নিচে বরের কাঁধে মাথা রেখে নববধূর প্রশান্ত হাসির মুহূর্ত।',
        altEn:
          'Newlywed Bengali bride resting head affectionately on groom shoulder beneath floral chandeliers',
        altBn:
          'ফুলের সাজ ও ঝাড়বাতির আলোয় বরের কাঁধে মাথা রাখা বাঙালি নববধূর পোর্ট্রেট',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-11-crimson-aisle',
        publicId: '892f210f-eb83-422a-9435-ac3c9bea704d',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/892f210f-eb83-422a-9435-ac3c9bea704d.jpg?_s=public-apps',
        width: 1600,
        height: 1068,
        focalPosition: 'object-[50%_30%]',
        titleEn: 'Walking Together Beneath Crimson Lights',
        titleBn: 'লাল আলোর পথচলায় নবদম্পতি',
        captionEn:
          'Newlywed couple holding their Gatchhora knot along a crimson-draped wedding pavilion beneath glowing chandeliers.',
        captionBn:
          'লাল পর্দা ও ঝাড়বাতির মাঝে গাঁটছড়া ধরে একে অপরের দিকে তাকিয়ে থাকা বাঙালি নবদম্পতি।',
        altEn:
          'Newlywed Bengali couple holding knotted Gatchhora cloth beneath glowing crimson drapes and chandeliers',
        altBn:
          'লাল পর্দা ও ঝাড়বাতির আলোয় গাঁটছড়া ধরে থাকা বাঙালি নবদম্পতির বিবাহ ছবি',
        featured: false,
        collectionSource: 'companion-14',
      },
    ],
  },
  {
    albumId: 'album-haldi-bridal-morning',
    albumTitle: 'Gaye Holud & Mukut Morning',
    albumTitleBn: 'গায়ে হলুদ ও বধূবরণ সকাল',
    albumSubtitleEn:
      'Sunlit yellow-and-red Bengali bridal mornings beneath blooming gulmohar trees and turmeric blessings.',
    albumSubtitleBn:
      'কৃষ্ণচূড়ার ছায়ায় হলুদ-লাল শাড়ি, শোলার মুকুট ও গায়ে হলুদের সোনালি সকাল।',
    eventCategory: 'haldi-ceremony',
    eventCategoryLabelEn: 'Haldi Ceremony',
    eventCategoryLabelBn: 'গায়ে হলুদ',
    sortOrder: 5,
    featured: true,
    needsOwnerConfirmation:
      'Photos 1 & 2 share matching yellow-red saree & gulmohar lane; Photo 3 is a traditional Gaye Holud ritual highlight.',
    photos: [
      {
        id: 'p27-15-gulmohar-mukut',
        publicId: 'd08d8f65-af0e-4b05-bed7-d3ff3697fa60',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/d08d8f65-af0e-4b05-bed7-d3ff3697fa60.jpg?_s=public-apps',
        width: 1067,
        height: 1600,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Crowned Under Blooming Gulmohar',
        titleBn: 'কৃষ্ণচূড়ার নিচে শোলার মুকুট',
        captionEn:
          'Bengali bride in yellow-and-red woven saree, shakha-pola, and henna-painted hands gently placing her shola mukut outdoors.',
        captionBn:
          'কৃষ্ণচূড়া গাছের নিচে হলুদ-লাল শাড়ি ও মেহেন্দি রাঙা হাতে শোলার মুকুট পরার আনন্দঘন মুহূর্ত।',
        altEn:
          'Smiling Bengali bride in yellow and red saree placing white shola mukut on her head under blooming orange gulmohar tree',
        altBn:
          'কৃষ্ণচূড়া গাছের নিচে হলুদ শাড়িতে শোলার মুকুট পরা বাঙালি কনের ছবি',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-25-holding-mukut',
        publicId: '5b453579-a519-4b74-9484-0f20d89388d5',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626911/5b453579-a519-4b74-9484-0f20d89388d5.jpg?_s=public-apps',
        width: 1067,
        height: 1600,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Bridal Grace & Mehendi Details',
        titleBn: 'মেহেন্দি ও শোলার মুকুটে কনের হাসি',
        captionEn:
          'Close-up daylight portrait showcasing delicate bridal henna, shakha-pola bangles, and the traditional white shola mukut.',
        captionBn:
          'দিনের প্রাকৃতিক আলোয় মেহেন্দি, শাঁখা-পলা ও শোলার মুকুট হাতে বাঙালি কনের স্নিগ্ধ পোর্ট্রেট।',
        altEn:
          'Close-up portrait of Bengali bride in yellow saree holding white shola mukut with mehendi-decorated hands',
        altBn:
          'মেহেন্দি রাঙা হাতে শোলার মুকুট ধরা হলুদ শাড়ি পরা বাঙালি কনের ক্লোজ-আপ ছবি',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'c14-14-gaye-holud-blessing',
        publicId: 'গায়ে_হলুদ',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A7%87_%E0%A6%B9%E0%A6%B2%E0%A7%81%E0%A6%A6.jpg?_s=public-apps',
        width: 1366,
        height: 2048,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Bengali Gaye Holud Blessing',
        titleBn: 'ঐতিহ্যবাহী গায়ে হলুদ স্নান',
        captionEn:
          'Authentic Bengali Gaye Holud ritual as turmeric water is poured gently over a betel leaf into a traditional brass plate.',
        captionBn:
          'পানপাতার ওপর পিতলের ঘটি থেকে হলুদ জল ঢেলে বাঙালি কনের গায়ে হলুদের প্রাণবন্ত মুহূর্ত।',
        altEn:
          'Bengali bride smiling during Gaye Holud as turmeric water is poured over a betel leaf into a brass plate',
        altBn:
          'পানপাতা ও পিতলের থালায় বাঙালি কনের গায়ে হলুদ অনুষ্ঠানের ছবি',
        featured: true,
        collectionSource: 'companion-14',
      },
    ],
  },
  {
    albumId: 'album-prewedding-outdoor-stories',
    albumTitle: 'Outdoor Pre-Wedding Stories',
    albumTitleBn: 'আউটডোর প্রি-ওয়েডিং গল্প',
    albumSubtitleEn:
      'Golden-hour silhouettes, lush park candids, and breezy waterfront couple sessions.',
    albumSubtitleBn:
      'গোধূলির সোনালি আলো, সবুজ উদ্যান ও জলাশয়ের ধারে রোমান্টিক প্রি-ওয়েডিং ফটোশুট।',
    eventCategory: 'pre-wedding-photography',
    eventCategoryLabelEn: 'Pre-Wedding Photography',
    eventCategoryLabelBn: 'প্রি-ওয়েডিং ফটোগ্রাফি',
    sortOrder: 6,
    featured: true,
    photos: [
      {
        id: 'c14-03-sunset-silhouette',
        publicId: 'e6016302-9c4b-4475-8473-6dccb6ad4ed7',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/e6016302-9c4b-4475-8473-6dccb6ad4ed7.jpg?_s=public-apps',
        width: 2560,
        height: 1706,
        focalPosition: 'object-[50%_35%]',
        titleEn: 'Golden Sunset Forehead Touch',
        titleBn: 'গোধূলি সূর্যাস্তে ভালোবাসার স্পর্শ',
        captionEn:
          'Poetic backlit pre-wedding frame capturing a couple sharing a forehead touch with the setting sun glowing softly between them.',
        captionBn:
          'অস্তগামী সূর্যের সোনালি আলো দুটি মুখের মাঝে রেখে প্রি-ওয়েডিং ফটোশুটের কাব্যিক মুহূর্ত।',
        altEn:
          'Couple touching foreheads outdoors at sunset with the golden sun glowing between their profiles',
        altBn:
          'সোনালি সূর্যাস্তের আলোয় খোলা আকাশের নিচে দম্পতির রোমান্টিক প্রি-ওয়েডিং ছবি',
        featured: true,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-06-garden-handkiss',
        publicId: '027265bb-17ed-467f-ac38-06e48bf79f58',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/027265bb-17ed-467f-ac38-06e48bf79f58.jpg?_s=public-apps',
        width: 2560,
        height: 1706,
        focalPosition: 'object-[50%_25%]',
        titleEn: 'A Playful Promise in the Garden',
        titleBn: 'উদ্যানে ভালোবাসার মিষ্টি মুহূর্ত',
        captionEn:
          'Spontaneous laughter and tender romance outdoors as he kneels to gently kiss his partner’s hand.',
        captionBn:
          'সবুজ উদ্যানের প্রাকৃতিক আলোয় প্রিয়তমার হাতে ভালোবাসার চুম্বন ও অকৃত্রিম হাসির প্রি-ওয়েডিং মুহূর্ত।',
        altEn:
          'Man kneeling outdoors in a palm park to kiss his smiling partner hand during a pre-wedding photoshoot',
        altBn:
          'খোলা উদ্যানে প্রি-ওয়েডিং ফটোশুটে প্রিয়তমার হাতে চুম্বন ও হাসির মুহূর্ত',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-10-waterfront-walk',
        publicId: '5c5efe0e-665d-4b04-85d7-65be00e20a6f',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/5c5efe0e-665d-4b04-85d7-65be00e20a6f.jpg?_s=public-apps',
        width: 2560,
        height: 1706,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Looking Ahead Together',
        titleBn: 'একসাথে আগামী দিনের পথে',
        captionEn:
          'Breezy natural-light outdoor pre-wedding candid capturing relaxed laughter along a palm-lined waterfront.',
        captionBn:
          'জলাশয়ের ধারে প্রাকৃতিক আলোয় হাস্যোজ্জ্বল দম্পতির প্রাণবন্ত প্রি-ওয়েডিং ক্যান্ডিড ছবি।',
        altEn:
          'Smiling couple embracing along a waterfront walkway during an outdoor pre-wedding photoshoot',
        altBn:
          'জলাশয়ের ধারে হাসিখুশি দম্পতির প্রাণবন্ত আউটডোর প্রি-ওয়েডিং ছবি',
        featured: false,
        collectionSource: 'companion-14',
      },
    ],
  },
  {
    albumId: 'album-maternity-family-story',
    albumTitle: 'Maternity & Family Celebration',
    albumTitleBn: 'মাতৃত্ব ও পারিবারিক উদযাপন',
    albumSubtitleEn:
      'Outdoor maternity portraits celebrating the tender joy of expecting parents.',
    albumSubtitleBn:
      'নতুন অতিথির আগমনের প্রতীক্ষায় হবু মা-বাবার স্নিগ্ধ ও আবেগঘন ম্যাটারনিটি অ্যালবাম।',
    eventCategory: 'family-photography',
    eventCategoryLabelEn: 'Family Photography',
    eventCategoryLabelBn: 'পারিবারিক ও ম্যাটারনিটি',
    sortOrder: 7,
    featured: true,
    needsOwnerConfirmation:
      'Grouped visually by matching black floral maternity gown, tree-lined location, and maternity props.',
    photos: [
      {
        id: 'p27-05-maternity-embrace',
        publicId: '4516e340-382b-43b1-807d-bc3b74c14e5e',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/4516e340-382b-43b1-807d-bc3b74c14e5e.jpg?_s=public-apps',
        width: 1072,
        height: 1600,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Waiting Together in Soft Daylight',
        titleBn: 'নরম আলোয় ভালোবাসার প্রতীক্ষা',
        captionEn:
          'Expecting couple embracing gently along a shaded green avenue, hands cradling their upcoming blessing.',
        captionBn:
          'সবুজ গাছের ছায়ায় হবু মা-বাবার কোমল আলিঙ্গন ও নতুন অতিথির জন্য স্নিগ্ধ প্রতীক্ষা।',
        altEn:
          'Expecting couple embracing outdoors in black attire with floral headband along a green tree-lined path',
        altBn:
          'সবুজ পথের ধারে হবু মা-বাবার আবেগঘন ম্যাটারনিটি পোর্ট্রেট',
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-09-maternity-banyan',
        publicId: '91c97b42-e8f5-494c-a462-3ebf058ae3ce',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626914/91c97b42-e8f5-494c-a462-3ebf058ae3ce.jpg?_s=public-apps',
        width: 1040,
        height: 1600,
        focalPosition: 'object-[50%_22%]',
        titleEn: 'Under the Banyan Shade',
        titleBn: 'বটবৃক্ষের ছায়ায় মধুর মুহূর্ত',
        captionEn:
          'Warm forehead-to-forehead maternity portrait framed by lush banyan roots and natural afternoon light.',
        captionBn:
          'প্রকৃতির মাঝে বটগাছের নিচে হবু মা-বাবার স্নেহময় ও আন্তরিক ম্যাটারনিটি ফ্রেম।',
        altEn:
          'Expecting parents touching foreheads beneath green banyan tree with hands resting on baby bump',
        altBn:
          'সবুজ বটগাছের নিচে হবু মা-বাবার মধুর ম্যাটারনিটি ছবি',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-13-maternity-booties',
        publicId: '8b867ffa-db8e-4ced-b982-171a5acbc223',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/8b867ffa-db8e-4ced-b982-171a5acbc223.jpg?_s=public-apps',
        width: 1117,
        height: 1600,
        focalPosition: 'object-[50%_24%]',
        titleEn: 'Tiny Shoes, Big Dreams',
        titleBn: 'ছোট্ট জুতো, বিশাল স্বপ্ন',
        captionEn:
          'Radiant expecting mother wearing a delicate tiara smiling softly behind tiny baby booties held in foreground.',
        captionBn:
          'ছোট্ট শিশুর জুতো হাতে নিয়ে টিয়ারা পরা হবু মায়ের উজ্জ্বল ও কোমল হাসি।',
        altEn:
          'Smiling expecting mother wearing a tiara photographed behind tiny baby booties held in foreground',
        altBn:
          'শিশুর ছোট্ট জুতোর পেছনে টিয়ারা পরা হবু মায়ের সুন্দর পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-20-maternity-sashes',
        publicId: '6a9feb49-0134-42a9-a784-e95e9a060f2d',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626912/6a9feb49-0134-42a9-a784-e95e9a060f2d.jpg?_s=public-apps',
        width: 1070,
        height: 1600,
        focalPosition: 'object-[50%_25%]',
        titleEn: 'Mom To Be & Dad To Be',
        titleBn: 'হবু মা ও হবু বাবা',
        captionEn:
          'Joyful outdoor frame as the expecting couple holds hands wearing celebratory Mom To Be and Dad To Be sashes.',
        captionBn:
          'হাত ধরে ভালোবাসার দৃষ্টিতে তাকিয়ে থাকা হবু মা ও হবু বাবার প্রাণবন্ত আউটডোর ফ্রেম।',
        altEn:
          'Expecting parents holding hands outdoors wearing Mom To Be and Dad To Be sashes against lush foliage',
        altBn:
          'সবুজ প্রকৃতির মাঝে হাত ধরে থাকা হবু মা ও হবু বাবার ছবি',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-21-maternity-welcome',
        publicId: 'b4a722e8-0073-4877-82dc-d4b02f80907c',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626912/b4a722e8-0073-4877-82dc-d4b02f80907c.jpg?_s=public-apps',
        width: 1600,
        height: 1600,
        focalPosition: 'object-center',
        titleEn: 'Welcome Little One',
        titleBn: 'স্বাগতম নতুন অতিথি',
        captionEn:
          'Expecting parents holding up a festive WELCOME banner with tiny baby outfits suspended between them.',
        captionBn:
          'ছোট্ট জামা ও ওয়েলকাম ব্যানার হাতে নতুন অতিথিকে স্বাগত জানানোর মধুর মুহূর্ত।',
        altEn:
          'Expecting couple holding a WELCOME bunting banner with tiny baby clothes outdoors against greenery',
        altBn:
          'নতুন অতিথির ছোট্ট পোশাক ও ব্যানার হাতে হবু মা-বাবার ছবি',
        hasWhiteBorder: true,
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-23-maternity-lamppost',
        publicId: '5daf0c16-3c04-41da-8c50-a754d3da62bf',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626912/5daf0c16-3c04-41da-8c50-a754d3da62bf.jpg?_s=public-apps',
        width: 1060,
        height: 1600,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Quiet Elegance by the Vintage Lamp',
        titleBn: 'পুরোনো ল্যাম্পপোস্টের পাশে স্নিগ্ধ ফ্রেম',
        captionEn:
          'Editorial outdoor maternity portrait framed beside a heritage cast-iron lamp post.',
        captionBn:
          'ঐতিহ্যবাহী ল্যাম্পপোস্টের পাশে হবু মা-বাবার মার্জিত আউটডোর পোর্ট্রেট।',
        altEn:
          'Expecting couple posing gracefully beside a vintage black street lamp post outdoors',
        altBn:
          'ঐতিহ্যবাহী ল্যাম্পপোস্টের পাশে হবু মা-বাবার পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-27-maternity-ribbon',
        publicId: '2cf57ef5-e022-4c81-81ac-03d4b10733f5',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626911/2cf57ef5-e022-4c81-81ac-03d4b10733f5.jpg?_s=public-apps',
        width: 1075,
        height: 1600,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'A Precious Gift on the Way',
        titleBn: 'আগামী দিনের সবচেয়ে সুন্দর উপহার',
        captionEn:
          'Heartwarming maternity portrait with a handmade countdown ribbon celebrating their upcoming arrival.',
        captionBn:
          'হাতে লেখা মিষ্টি রিবন ব্যানারের সাথে হবু মা-বাবার স্মরণীয় ম্যাটারনিটি ছবি।',
        altEn:
          'Expecting couple outdoors holding a ribbon countdown banner over the baby bump',
        altBn:
          'রিবন ব্যানার হাতে হবু মা-বাবার আবেগঘন ম্যাটারনিটি পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-annaprashan-baby-milestones',
    albumTitle: 'Annaprashan & Baby Milestones',
    albumTitleBn: 'অন্নপ্রাশন ও শিশুর মাইলফলক',
    albumSubtitleEn:
      'Joyful Bengali baby milestone portraits amidst lotus props, marigold garlands, and festive colour.',
    albumSubtitleBn:
      'পদ্মফুল, গাঁদা মালা এবং রঙিন সাজসজ্জায় শিশুর অন্নপ্রাশন ও প্রথম মাইলফলকের মিষ্টি অ্যালবাম।',
    eventCategory: 'annaprashan',
    eventCategoryLabelEn: 'Annaprashan',
    eventCategoryLabelBn: 'অন্নপ্রাশন ও শিশু',
    sortOrder: 8,
    featured: true,
    needsOwnerConfirmation:
      'Grouped visually by matching marigold-draped baby setup; owner can confirm if all four belong to the same Annaprashan album.',
    photos: [
      {
        id: 'p27-04-baby-lotus',
        publicId: 'a1ef03a0-e588-4e83-939f-e990eb5907eb',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/a1ef03a0-e588-4e83-939f-e990eb5907eb.jpg?_s=public-apps',
        width: 1600,
        height: 1600,
        focalPosition: 'object-center',
        titleEn: 'Blossoming Smile in the Pink Lotus',
        titleBn: 'গোলাপি পদ্মে ছোট্ট শিশুর হাসি',
        captionEn:
          'Delighted toddler wearing white floral crown and yellow-red festive attire seated inside a giant pink lotus surrounded by marigold garlands.',
        captionBn:
          'গাঁদা ফুলের মালা ও গোলাপি পদ্মের মাঝে ফুলের মুকুট পরা ছোট্ট শিশুর নির্মল হাসি।',
        altEn:
          'Smiling toddler in floral headband seated inside a pink lotus prop surrounded by yellow marigold garlands',
        altBn:
          'গোলাপি পদ্ম ও গাঁদা ফুলের মাঝে হাসিখুশি ছোট্ট শিশুর ছবি',
        hasWhiteBorder: true,
        featured: true,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-26-baby-closeup',
        publicId: 'a69f6c28-7b4b-4971-9304-132356096017',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626911/a69f6c28-7b4b-4971-9304-132356096017.jpg?_s=public-apps',
        width: 1600,
        height: 1600,
        focalPosition: 'object-center',
        titleEn: 'Bright Eyes & Festive Joy',
        titleBn: 'উৎসবের সাজে উজ্জ্বল চোখ',
        captionEn:
          'Heartwarming close-up portrait of a beaming toddler in white floral crown and traditional red-and-yellow attire.',
        captionBn:
          'সাদা ফুলের মুকুট ও লাল-হলুদ পোশাকে ছোট্ট শিশুর প্রাণখোলা হাসির ক্লোজ-আপ পোর্ট্রেট।',
        altEn:
          'Close-up portrait of smiling baby in white floral crown and red-yellow festive dress in front of colourful drapes',
        altBn:
          'সাদা ফুলের মুকুট ও ঐতিহ্যবাহী পোশাকে শিশুর হাসিমুখের ছবি',
        hasWhiteBorder: true,
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-16-baby-petal-tub',
        publicId: '020e73ce-4abf-4779-ab06-20ab97f215e5',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/020e73ce-4abf-4779-ab06-20ab97f215e5.jpg?_s=public-apps',
        width: 1600,
        height: 1600,
        focalPosition: 'object-center',
        titleEn: 'Rose Petals & Morning Giggles',
        titleBn: 'গোলাপ পাপড়ির স্নানে খিলখিল হাসি',
        captionEn:
          'Playful traditional baby bath milestone framed by rose petals, yellow marigolds, and vibrant drapes.',
        captionBn:
          'গোলাপের পাপড়ি ও গাঁদা ফুলের সাজে ছোট্ট শিশুর আনন্দময় স্নানের মুহূর্ত।',
        altEn:
          'Smiling toddler sitting in a baby tub filled with rose petals surrounded by marigold garlands',
        altBn:
          'গোলাপ পাপড়ি ও গাঁদা ফুলের মাঝে ছোট্ট শিশুর আনন্দের মুহূর্ত',
        hasWhiteBorder: true,
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-12-baby-sofa-handbag',
        publicId: 'ca91454f-a364-4d51-8284-bc291bec6e75',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/ca91454f-a364-4d51-8284-bc291bec6e75.jpg?_s=public-apps',
        width: 1600,
        height: 1600,
        focalPosition: 'object-center',
        titleEn: 'Little Princess & Pearl Handbag',
        titleBn: 'ছোট্ট রাজকন্যার মিষ্টি হাসি',
        captionEn:
          'Laughing baby girl in soft pink tutu sitting on an ivory-and-gold tufted sofa holding a pearl-beaded handbag.',
        captionBn:
          'গোলাপি ফ্রক ও মুক্তোর ব্যাগ হাতে সোনালি সোফায় ছোট্ট শিশুর নির্মল হাসি।',
        altEn:
          'Laughing toddler in pastel pink dress seated on tufted cream sofa holding a beaded white handbag',
        altBn:
          'গোলাপি পোশাকে সোফায় বসা হাসিখুশি শিশুর পোর্ট্রেট',
        hasWhiteBorder: true,
        featured: false,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-kids-birthday-portraits',
    albumTitle: 'Kids & Birthday Portrait Session',
    albumTitleBn: 'শিশু ও জন্মদিন পোর্ট্রেট সেশন',
    albumSubtitleEn:
      'Vibrant evening garden portraits celebrating childhood charm, colour, and joyful poses.',
    albumSubtitleBn:
      'সন্ধ্যার বাগানের আলোকসজ্জায় শৈশবের প্রাণবন্ত রঙ ও জন্মদিনের মিষ্টি পোর্ট্রেট।',
    eventCategory: 'birthday-photography',
    eventCategoryLabelEn: 'Birthday Photography',
    eventCategoryLabelBn: 'জন্মদিন ও শিশু ফটোগ্রাফি',
    sortOrder: 9,
    featured: false,
    needsOwnerConfirmation:
      'Grouped visually by matching evening garden terrace shoot; please confirm if this is a Birthday or Kids Portrait album.',
    photos: [
      {
        id: 'p27-01-kids-yellow-dress',
        publicId: '7871c8a2-93d4-48b4-8067-9fdd0e92d251',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/7871c8a2-93d4-48b4-8067-9fdd0e92d251.jpg?_s=public-apps',
        width: 1022,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Sunshine Yellow Garden Portrait',
        titleBn: 'হলুদ ফ্রকে মিষ্টি হাসি',
        captionEn:
          'Joyful child portrait in a layered yellow party dress framed by lush evening garden foliage.',
        captionBn:
          'সবুজ বাগানের আবহে উজ্জ্বল হলুদ ফ্রকে ছোট্ট মেয়ের প্রাণবন্ত পোর্ট্রেট।',
        altEn:
          'Young girl in bright yellow ruffled party dress with glittery bow smiling outdoors in a garden',
        altBn:
          'উদ্যানে হলুদ পোশাকে হাস্যোজ্জ্বল শিশুর পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-07-kids-red-dress',
        publicId: '50b65855-1e15-4691-ad05-9e46b8aef72e',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626914/50b65855-1e15-4691-ad05-9e46b8aef72e.jpg?_s=public-apps',
        width: 1025,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Golden Backlight in Coral Red',
        titleBn: 'সোনালি ব্যাকলাইটে লাল ফ্রক',
        captionEn:
          'Warm rim-lit evening portrait capturing playful confidence in a crimson organza party dress.',
        captionBn:
          'সোনালি ব্যাকলাইটের উষ্ণতায় লাল অর্গানজা পোশাকে শৈশবের প্রাণবন্ত ভঙ্গিমা।',
        altEn:
          'Young girl in coral-red organza bow dress posing outdoors with golden evening rim lighting',
        altBn:
          'সোনালি আলোয় লাল ফ্রক পরা শিশুর সুন্দর পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-11-kids-lehenga',
        publicId: 'f3bcee92-5d0a-4b85-a0f0-b2291dff1147',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626914/f3bcee92-5d0a-4b85-a0f0-b2291dff1147.jpg?_s=public-apps',
        width: 1050,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Festive Evening Grace',
        titleBn: 'উৎসবের সাজে মিষ্টি বসা',
        captionEn:
          'Warm evening portrait of a young girl in traditional blue-and-pink festive lehenga on a garden terrace.',
        captionBn:
          'নীল ও গোলাপি লেহেঙ্গায় সন্ধ্যার মৃদু আলোয় মিষ্টি ভঙ্গিমায় শিশুর পোর্ট্রেট।',
        altEn:
          'Young girl in blue and pink festive lehenga seated gracefully outdoors in warm evening light',
        altBn:
          'নীল-গোলাপি লেহেঙ্গায় সন্ধ্যার আলোয় শিশুর ছবি',
        featured: false,
        collectionSource: 'primary-27',
      },
      {
        id: 'p27-24-kids-pink-sequin',
        publicId: 'a5b94be7-9de0-40b4-b5f2-5c720880aa54',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626911/a5b94be7-9de0-40b4-b5f2-5c720880aa54.jpg?_s=public-apps',
        width: 1062,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Sparkling Smile at Dusk',
        titleBn: 'গোধূলি আলোয় উজ্জ্বল হাসি',
        captionEn:
          'Close-up backlit garden portrait featuring warm golden hair highlights and a charming playful pose.',
        captionBn:
          'সোনালি ব্যাকলাইটে গোলাপি সিকুইন পোশাকে শিশুর কৌতূহলী ও মিষ্টি হাসি।',
        altEn:
          'Young girl in pink sequin dress posing thoughtfully with warm golden backlight in garden',
        altBn:
          'সোনালি আলোয় গোলাপি পোশাকে শিশুর ক্লোজ-আপ পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
      },
    ],
  },
  {
    albumId: 'album-unsorted-editorial-highlights',
    albumTitle: 'Editorial & Unsorted Studio Highlights',
    albumTitleBn: 'এডিটোরিয়াল ও অন্যান্য স্টুডিও সংগ্রহ',
    albumSubtitleEn:
      'Individual portrait, reception, wedding, and baby highlights ready for custom album grouping.',
    albumSubtitleBn:
      'বিবাহ, রিসেপশন, লাইফস্টাইল ও শিশু ফটোগ্রাফির বাছাইকৃত একক ফ্রেম—যা পরবর্তীতে আলাদা অ্যালবামে সাজানো যাবে।',
    eventCategory: 'other-photography',
    eventCategoryLabelEn: 'Couple & Editorial Portraits',
    eventCategoryLabelBn: 'কাপল ও এডিটোরিয়াল পোর্ট্রেট',
    sortOrder: 10,
    featured: false,
    isUnsorted: true,
    needsOwnerConfirmation:
      'Placed in Unsorted / Editorial Highlights because these frames do not have verified multi-photo client album metadata yet.',
    photos: [
      {
        id: 'c14-08-chiaroscuro-couple',
        publicId: '7065dca2-0ebd-488e-a2e2-c8cbe8b84bf8',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/7065dca2-0ebd-488e-a2e2-c8cbe8b84bf8.jpg?_s=public-apps',
        width: 1080,
        height: 1440,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Chiaroscuro Couple Editorial',
        titleBn: 'আলো-ছায়ায় এডিটোরিয়াল কাপল পোর্ট্রেট',
        captionEn:
          'Fine-art directional spotlight portrait pairing ivory ruffled couture with quiet romantic connection.',
        captionBn:
          'নাটকীয় আলো-ছায়ায় আইভরি গাউন ও এমব্রয়ডারি জ্যাকেটে দম্পতির নান্দনিক পোর্ট্রেট।',
        altEn:
          'Woman in ivory ruffled gown seated on sofa gazing up at partner in dark embroidered jacket under spotlight',
        altBn:
          'নাটকীয় আলোর মাঝে সোফায় বসা দম্পতির এডিটোরিয়াল কাপল পোর্ট্রেট',
        featured: true,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-07-crimson-ivory-wedding',
        publicId: '5825ff4b-4302-4bdf-b4c3-7deab7b8a8d2',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/5825ff4b-4302-4bdf-b4c3-7deab7b8a8d2.jpg?_s=public-apps',
        width: 1067,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Crimson & Ivory Wedding Portrait',
        titleBn: 'লাল ও সোনালি সাজে নবদম্পতি',
        captionEn:
          'Smiling bride in crimson zari bridal attire embracing seated groom in ivory sherwani beneath cascading white blossoms.',
        captionBn:
          'সাদা ফুলের ঝালরের নিচে লাল জরির সাজে কনে ও আইভরি শেরওয়ানি পরিহিত বরের বিবাহ পোর্ট্রেট।',
        altEn:
          'Smiling bride in crimson embroidered attire embracing seated groom in ivory sherwani and topi',
        altBn:
          'সাদা শেরওয়ানি পরা বরের কাঁধে হাত রেখে হাস্যোজ্জ্বল কনের বিবাহ পোর্ট্রেট',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-13-saffron-reception',
        publicId: 'রিসেপশন',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%B0%E0%A6%BF%E0%A6%B8%E0%A7%87%E0%A6%AA%E0%A6%B6%E0%A6%A8.jpg?_s=public-apps',
        width: 1080,
        height: 1440,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Regal Reception Smiles',
        titleBn: 'রিসেপশন সন্ধ্যার রাজকীয় হাসি',
        captionEn:
          'Radiant newlywed reception portrait pairing ivory embroidered sherwani with saffron-gold silk.',
        captionBn:
          'আইভরি শেরওয়ানি ও উজ্জ্বল কমলা-গোলাপি সিল্ক শাড়িতে রিসেপশন সন্ধ্যার প্রাণবন্ত পোর্ট্রেট।',
        altEn:
          'Newlywed bride in orange silk saree and groom in ivory sherwani and gold turban smiling at reception',
        altBn:
          'আইভরি শেরওয়ানি ও কমলা সিল্ক শাড়িতে রিসেপশন সন্ধ্যায় হাস্যোজ্জ্বল নবদম্পতি',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-09-teal-reception',
        publicId: '87ec148f-dfe9-40e7-9d69-fb177dcde9df',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/87ec148f-dfe9-40e7-9d69-fb177dcde9df.jpg?_s=public-apps',
        width: 2560,
        height: 1706,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Boubhat & Reception Elegance',
        titleBn: 'রিসেপশন ও বৌভাতের অভিজাত মুহূর্ত',
        captionEn:
          'Graceful Bengali reception portrait in teal Banarasi silk and tailored navy blazer framed by floral arches.',
        captionBn:
          'ফুলের তোরণের নিচে নীল বেনারসি ও নেভি ব্লেজারে নবদম্পতির মার্জিত রিসেপশন পোর্ট্রেট।',
        altEn:
          'Newlywed Bengali groom in navy blazer and bride in teal Banarasi saree on floral reception stage',
        altBn:
          'ফুলের মঞ্চে নেভি ব্লেজার ও নীল বেনারসি পরা বাঙালি নবদম্পতির রিসেপশন ছবি',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'c14-01-little-krishna',
        publicId: 'ed700aac-c717-41c1-b592-fdd91bbafe21',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/ed700aac-c717-41c1-b592-fdd91bbafe21.jpg?_s=public-apps',
        width: 1600,
        height: 1064,
        focalPosition: 'object-[50%_20%]',
        titleEn: 'Little Krishna — Innocent Wonder',
        titleBn: 'ছোট্ট গোপাল — নিষ্পাপ শৈশব',
        captionEn:
          'Heartwarming baby portrait capturing innocent curiosity in festive Krishna attire with peacock feather crown and flute.',
        captionBn:
          'ময়ূরপঙ্খী মুকুট ও লাল পোশাকে বাঁশির দিকে হাত বাড়ানো ছোট্ট শিশুর মধুর ফটোগ্রাফি।',
        altEn:
          'Young baby dressed in red Krishna costume with peacock feather crown reaching for a wooden flute',
        altBn:
          'ময়ূর পালকের মুকুট ও লাল পোশাকে বাঁশির দিকে হাত বাড়ানো শিশুর পোর্ট্রেট',
        featured: false,
        collectionSource: 'companion-14',
      },
      {
        id: 'p27-03-evening-portrait-chair',
        publicId: '456b98a4-e382-4643-91df-ec4502b18320',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626915/456b98a4-e382-4643-91df-ec4502b18320.jpg?_s=public-apps',
        width: 1050,
        height: 1600,
        focalPosition: 'object-[50%_18%]',
        titleEn: 'Evening Rim-Lit Portrait',
        titleBn: 'সন্ধ্যার রিম-লাইট পোর্ট্রেট',
        captionEn:
          'Dramatic night-time outdoor portrait crafted with subtle hair rim lighting and rich contrast.',
        captionBn:
          'রাতের প্রাকৃতিক আবহে মৃদু রিম-লাইটিংয়ে তোলা মার্জিত লাইফস্টাইল পোর্ট্রেট।',
        altEn:
          'Young woman in patterned crimson dress seated outdoors with warm night rim lighting',
        altBn:
          'সন্ধ্যার আলোয় লাল পোশাকে বসে থাকা তরুণীর লাইফস্টাইল পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
        needsConfirmation:
          'Placed in Unsorted Highlights; owner may move into a dedicated Lifestyle / Fashion Portrait album.',
      },
      {
        id: 'p27-14-evening-crimson-dress',
        publicId: '46f746bf-f354-4d58-ae47-bbaea5888a02',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/46f746bf-f354-4d58-ae47-bbaea5888a02.jpg?_s=public-apps',
        width: 1059,
        height: 1600,
        focalPosition: 'object-[50%_15%]',
        titleEn: 'Editorial Crimson Silhouette',
        titleBn: 'লাল পোশাকে এডিটোরিয়াল ফ্রেম',
        captionEn:
          'Full-length evening lifestyle portrait with bold crimson drapery and crisp directional light.',
        captionBn:
          'সন্ধ্যার আলোয় লাল পোশাকে সম্পূর্ণ এডিটোরিয়াল পোর্ট্রেট ফটোগ্রাফি।',
        altEn:
          'Woman in red layered dress and glasses posing outdoors under crisp evening studio lighting',
        altBn:
          'রাতের আলোকসজ্জায় লাল পোশাকে তরুণীর এডিটোরিয়াল পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
        needsConfirmation:
          'Placed in Unsorted Highlights; owner may group with other lifestyle portraits if desired.',
      },
      {
        id: 'p27-17-daylight-terrace-portrait',
        publicId: 'cf40fc46-04c6-49c9-a35f-647476b26720',
        originalUrl:
          'https://res.cloudinary.com/oze8bmch/image/upload/v1796626913/cf40fc46-04c6-49c9-a35f-647476b26720.jpg?_s=public-apps',
        width: 1042,
        height: 1600,
        focalPosition: 'object-[50%_15%]',
        titleEn: 'Soft Daylight Terrace Portrait',
        titleBn: 'দিনের নরম আলোয় পোর্ট্রেট',
        captionEn:
          'Natural-light lifestyle portrait featuring pastel blush organza and muted sage tones against palm foliage.',
        captionBn:
          'প্রাকৃতিক আলোয় প্যাস্টেল গোলাপি ও সবুজের ছোঁয়ায় স্নিগ্ধ লাইফস্টাইল পোর্ট্রেট।',
        altEn:
          'Woman in blush pink organza shrug and sage skirt posing in soft daylight on a palm-lined terrace',
        altBn:
          'দিনের নরম আলোয় প্যাস্টেল পোশাকে তরুণীর লাইফস্টাইল পোর্ট্রেট',
        featured: false,
        collectionSource: 'primary-27',
        needsConfirmation:
          'Placed in Unsorted Highlights; owner may move into Lifestyle / Fashion album.',
      },
    ],
  },
];

export const CLIENT_ALBUMS: ClientAlbumRecord[] = RAW_ALBUMS.map((album) => {
  const mappedPhotos: AlbumPhotoRecord[] = album.photos.map((photo, index) => {
    const orientation: 'portrait' | 'landscape' | 'square' =
      photo.width === photo.height
        ? 'square'
        : photo.width > photo.height
          ? 'landscape'
          : 'portrait';

    return {
      id: photo.id,
      albumId: album.albumId,
      albumTitleEn: album.albumTitle,
      albumTitleBn: album.albumTitleBn,
      eventCategory: album.eventCategory,
      eventCategoryLabelEn: album.eventCategoryLabelEn,
      eventCategoryLabelBn: album.eventCategoryLabelBn,
      publicId: photo.publicId,
      imageUrl: photo.originalUrl,
      thumbnailUrl: cldOpt(photo.originalUrl, 'w_760,q_auto,f_auto'),
      lightboxUrl: cldOpt(photo.originalUrl, 'w_1800,q_auto:good,f_auto'),
      width: photo.width,
      height: photo.height,
      orientation,
      focalPosition: photo.focalPosition || 'object-center',
      sortOrder: index + 1,
      titleEnglish: photo.titleEn,
      titleBangla: photo.titleBn,
      captionEnglish: photo.captionEn,
      captionBangla: photo.captionBn,
      altEnglish: photo.altEn,
      altBangla: photo.altBn,
      featured: Boolean(photo.featured),
      published: true,
      hasWhiteBorder: photo.hasWhiteBorder,
      collectionSource: photo.collectionSource,
      needsConfirmation: photo.needsConfirmation,
    };
  });

  const cover = mappedPhotos[0];

  return {
    albumId: album.albumId,
    albumTitle: album.albumTitle,
    albumTitleBn: album.albumTitleBn,
    albumSubtitleEn: album.albumSubtitleEn,
    albumSubtitleBn: album.albumSubtitleBn,
    eventCategory: album.eventCategory,
    eventCategoryLabelEn: album.eventCategoryLabelEn,
    eventCategoryLabelBn: album.eventCategoryLabelBn,
    coverImageUrl: cover.lightboxUrl,
    coverThumbnailUrl: cover.thumbnailUrl,
    coverFocalPosition: cover.focalPosition,
    sortOrder: album.sortOrder,
    featured: album.featured,
    published: true,
    isUnsorted: album.isUnsorted,
    needsOwnerConfirmation: album.needsOwnerConfirmation,
    photos: mappedPhotos,
  };
});

/** Flat manifest of all published verified photos in album sequence */
export const CLOUDINARY_MANIFEST: AlbumPhotoRecord[] = CLIENT_ALBUMS.filter(
  (album) => album.published
).flatMap((album) => album.photos.filter((photo) => photo.published));

const ALL_ALBUM_CATEGORY_OPTIONS: AlbumCategoryOption[] = [
  { id: 'all', labelEn: 'All Albums', labelBn: 'সকল অ্যালবাম' },
  { id: 'wedding-photography', labelEn: 'Wedding Photography', labelBn: 'বিবাহ ফটোগ্রাফি' },
  { id: 'reception', labelEn: 'Reception', labelBn: 'রিসেপশন' },
  { id: 'traditional-ceremony', labelEn: 'Traditional Ceremony', labelBn: 'ঐতিহ্যবাহী অনুষ্ঠান' },
  { id: 'haldi-ceremony', labelEn: 'Haldi Ceremony', labelBn: 'গায়ে হলুদ' },
  { id: 'pre-wedding-photography', labelEn: 'Pre-Wedding', labelBn: 'প্রি-ওয়েডিং' },
  { id: 'family-photography', labelEn: 'Family & Maternity', labelBn: 'পরিবার ও ম্যাটারনিটি' },
  { id: 'annaprashan', labelEn: 'Annaprashan & Baby', labelBn: 'অন্নপ্রাশন ও শিশু' },
  { id: 'birthday-photography', labelEn: 'Birthday & Kids', labelBn: 'জন্মদিন ও শিশু' },
  { id: 'other-photography', labelEn: 'Editorial & Unsorted', labelBn: 'এডিটোরিয়াল ও অন্যান্য' },
];

/** Strictly expose only categories with verified published albums (zero empty tabs) */
export const ALBUM_CATEGORIES: AlbumCategoryOption[] =
  ALL_ALBUM_CATEGORY_OPTIONS.filter(
    (cat) =>
      cat.id === 'all' ||
      CLIENT_ALBUMS.some(
        (album) => album.published && album.eventCategory === cat.id
      )
  );
