/**
 * Verified Cloudinary Collection Image Manifest
 * Collection URL: https://collection.cloudinary.com/oze8bmch/ab29c4cc9b63d2ef5dbb9447aad128d9
 * Total assets inspected individually: 14 of 14 (0 inaccessible)
 *
 * Every record below reflects direct visual inspection of the actual photograph.
 * Original Cloudinary asset URLs and public IDs are preserved verbatim.
 */

export type CloudinaryCategoryId =
  | 'all'
  | 'bengali-wedding'
  | 'wedding-photography'
  | 'pre-wedding'
  | 'reception'
  | 'couple-photography'
  | 'haldi'
  | 'baby-photography';

export interface CloudinaryCategory {
  id: CloudinaryCategoryId;
  labelEn: string;
  labelBn: string;
}

export interface CloudinaryPhotoRecord {
  serial: number;
  id: string;
  originalUrl: string;
  thumbnailUrl: string;
  lightboxUrl: string;
  publicId: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape' | 'square';
  titleEn: string;
  titleBn: string;
  whatIsVisible: string;
  mainSubjects: string;
  descriptionEn: string;
  descriptionBn: string;
  category: Exclude<CloudinaryCategoryId, 'all'>;
  categoryLabelEn: string;
  categoryLabelBn: string;
  colorsAndMood: string;
  backgroundEnvironment: string;
  photographyStyle: string;
  altEn: string;
  altBn: string;
  captionEn: string;
  captionBn: string;
  recommendedPlacement: string;
  suggestedFilename: string;
  suitableFor: ('hero' | 'portfolio' | 'gallery' | 'thumbnail')[];
  imageQuality: string;
  featured: boolean;
  needsConfirmation?: string;
}

function buildOptimizedUrl(originalUrl: string, transform: string): string {
  return originalUrl.replace('/image/upload/', `/image/upload/${transform}/`);
}

const RAW_PHOTOS: Omit<CloudinaryPhotoRecord, 'thumbnailUrl' | 'lightboxUrl'>[] = [
  {
    serial: 2,
    id: 'cld-02-gatchhora-ceremony',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/%E0%A6%97%E0%A6%BE%E0%A6%A0%E0%A6%9B%E0%A7%9C%E0%A6%BE.jpg?_s=public-apps',
    publicId: 'গাঠছড়া',
    width: 3481,
    height: 2323,
    orientation: 'landscape',
    titleEn: 'Sacred Gatchhora Knot',
    titleBn: 'পবিত্র গাঁটছড়া বাঁধন',
    whatIsVisible:
      'A Bengali bride in a red Banarasi saree, white shola mukut, mehendi, and floral garlands sitting beside the groom in white traditional dhoti-jor and glasses, both smiling at each other while holding up their knotted red-and-white Gatchhora cloth.',
    mainSubjects: 'Bengali bride and groom during the Gatchhora ritual',
    descriptionEn:
      'Joyful Bengali wedding moment as the bride and groom share a warm smile while holding their sacred knotted Gatchhora fabric during the ceremony.',
    descriptionBn:
      'বিবাহ আসরে লাল বেনারসি ও শোলার মুকুটে সজ্জিত কনে এবং সাদা জোড় পরিহিত বরের মিষ্টি হাসি ও পবিত্র গাঁটছড়া বাঁধার মুহূর্ত।',
    category: 'bengali-wedding',
    categoryLabelEn: 'Bengali Wedding',
    categoryLabelBn: 'বাঙালি বিবাহ',
    colorsAndMood: 'Crimson red, ivory white, soft peach, warm celebratory joy',
    backgroundEnvironment: 'Indoor wedding mandap and decorated ceremony hall with guests in soft blur',
    photographyStyle: 'Candid documentary wedding photography',
    altEn: 'Bengali bride and groom smiling while holding the knotted Gatchhora cloth during their wedding ritual',
    altBn: 'বাঙালি বিবাহে পবিত্র গাঁটছড়া ধরে বর ও কনের হাস্যোজ্জ্বল মুহূর্ত',
    captionEn: 'Two hearts tied in tradition — the joyful Bengali Gatchhora ritual.',
    captionBn: 'ঐতিহ্যের বন্ধনে দুটি হৃদয় — বাঙালি বিবাহের আনন্দঘন গাঁটছড়া।',
    recommendedPlacement: 'Bengali Wedding Gallery & Featured Portfolio',
    suggestedFilename: 'bengali-wedding-gatchhora-ritual',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (3481×2323), sharp focus on faces and floral garlands',
    featured: true,
  },
  {
    serial: 12,
    id: 'cld-12-sindoor-daan-closeup',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%B8%E0%A6%BF%E0%A6%81%E0%A6%A6%E0%A7%81%E0%A6%B0%E0%A6%A6%E0%A6%BE%E0%A6%A8.jpg?_s=public-apps',
    publicId: 'সিঁদুরদান',
    width: 1080,
    height: 1440,
    orientation: 'portrait',
    titleEn: 'Radiant Sindoor Daan',
    titleBn: 'শুভ সিঁদুরদান',
    whatIsVisible:
      'Intimate close-up portrait of a smiling Bengali bride wearing a traditional mukut, intricate white chandan facial alpona, gold nath, and garlands as bright red vermilion is applied onto her forehead with a golden spoon.',
    mainSubjects: 'Bengali bride during Sindoor Daan ritual',
    descriptionEn:
      'Close-up capture of the sacred Bengali Sindoor Daan moment showcasing radiant bridal joy, traditional chandan art, and vermilion glow.',
    descriptionBn:
      'চন্দনের আলপনা, সোনার নথ এবং শোলার মুকুটে সজ্জিত বাঙালি কনের মুখে শুভ সিঁদুরদানের আবেগঘন ও উজ্জ্বল মুহূর্ত।',
    category: 'bengali-wedding',
    categoryLabelEn: 'Bengali Wedding',
    categoryLabelBn: 'বাঙালি বিবাহ',
    colorsAndMood: 'Vermilion crimson, warm gold, ivory pearl, radiant emotional warmth',
    backgroundEnvironment: 'Softly blurred colourful wedding ceremony backdrop',
    photographyStyle: 'Intimate close-up documentary bridal portrait',
    altEn: 'Close-up of a smiling Bengali bride in traditional mukut and chandan art during the Sindoor Daan ritual',
    altBn: 'শোলার মুকুট ও চন্দনের সাজে বাঙালি কনের শুভ সিঁদুরদানের ক্লোজ-আপ ছবি',
    captionEn: 'The sacred vermilion touch — pure emotion during Bengali Sindoor Daan.',
    captionBn: 'পবিত্র সিঁদুরের ছোঁয়া — বাঙালি বিবাহের সবচেয়ে আবেগঘন মুহূর্ত।',
    recommendedPlacement: 'Bengali Wedding Gallery & Bridal Feature',
    suggestedFilename: 'bengali-wedding-sindoor-daan-bride',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Crisp portrait resolution (1080×1440) with clean shallow depth of field; includes studio watermark',
    featured: true,
  },
  {
    serial: 14,
    id: 'cld-14-gaye-holud-ritual',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A7%87_%E0%A6%B9%E0%A6%B2%E0%A7%81%E0%A6%A6.jpg?_s=public-apps',
    publicId: 'গায়ে_হলুদ',
    width: 1366,
    height: 2048,
    orientation: 'portrait',
    titleEn: 'Bengali Gaye Holud Blessing',
    titleBn: 'ঐতিহ্যবাহী গায়ে হলুদ',
    whatIsVisible:
      'A smiling Bengali bride in a golden-yellow Banarasi saree and floral earrings looks forward playfully as turmeric liquid is poured from a brass vessel over a green betel leaf atop her head into a brass thali below her chin.',
    mainSubjects: 'Bengali bride and family members performing Gaye Holud ritual',
    descriptionEn:
      'Authentic Bengali Gaye Holud ritual capturing turmeric blessing flowing gently over a fresh betel leaf into a traditional brass plate.',
    descriptionBn:
      'পানপাতার ওপর পিতলের ঘটি থেকে হলুদ জল ঢেলে বাঙালি কনের চিরায়ত গায়ে হলুদ অনুষ্ঠানের প্রাণবন্ত মুহূর্ত।',
    category: 'haldi',
    categoryLabelEn: 'Haldi',
    categoryLabelBn: 'গায়ে হলুদ',
    colorsAndMood: 'Turmeric gold, fresh betel green, crimson accents, bright joyful energy',
    backgroundEnvironment: 'White and marigold-yellow decorated Haldi ceremony stage',
    photographyStyle: 'Candid ceremonial wedding photography',
    altEn: 'Bengali bride smiling during Gaye Holud as turmeric water is poured over a betel leaf into a brass plate',
    altBn: 'পানপাতা ও পিতলের থালায় বাঙালি কনের গায়ে হলুদ অনুষ্ঠানের ছবি',
    captionEn: 'Golden hues and playful smiles — the timeless Bengali Gaye Holud ceremony.',
    captionBn: 'হলুদের সোনালি আভা ও মিষ্টি হাসি — বাঙালি গায়ে হলুদের ঐতিহ্য।',
    recommendedPlacement: 'Haldi Gallery & Featured Portfolio',
    suggestedFilename: 'bengali-gaye-holud-bride-ritual',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High portrait resolution (1366×2048), vivid natural tones and sharp detail; includes studio watermark',
    featured: true,
  },
  {
    serial: 5,
    id: 'cld-05-newlywed-embrace',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/36126075-eaaa-4f11-a9aa-ffe66e4fbe7f.jpg?_s=public-apps',
    publicId: '36126075-eaaa-4f11-a9aa-ffe66e4fbe7f',
    width: 1708,
    height: 2560,
    orientation: 'portrait',
    titleEn: 'Tender Newlywed Embrace',
    titleBn: 'নবদম্পতির স্নেহময় আলিঙ্গন',
    whatIsVisible:
      'A newlywed Bengali bride in red Banarasi silk, mukut, sindoor, and shakha pola rests her head warmly with closed-eye smile on the groom’s shoulder as he wears a matching embroidered red punjabi and rose garlands beneath chandeliers and red floral arches.',
    mainSubjects: 'Newlywed Bengali bride and groom',
    descriptionEn:
      'Quiet affection after the wedding vows as the bride leans peacefully on her groom’s shoulder under glowing floral chandeliers.',
    descriptionBn:
      'লাল গোলাপ ও ঝাড়বাতির আলোর নিচে বরের কাঁধে মাথা রেখে নববধূর প্রশান্ত ও স্নিগ্ধ হাসির মুহূর্ত।',
    category: 'bengali-wedding',
    categoryLabelEn: 'Bengali Wedding',
    categoryLabelBn: 'বাঙালি বিবাহ',
    colorsAndMood: 'Deep crimson red, warm ivory, glowing fairy-light highlights, romantic intimacy',
    backgroundEnvironment: 'Red-draped wedding pavilion with floral canopy, crystal chandelier, and luminous geometric decor',
    photographyStyle: 'Romantic wedding couple portraiture',
    altEn: 'Newlywed Bengali bride resting her head affectionately on the groom shoulder beneath floral chandeliers',
    altBn: 'ফুলের সাজ ও ঝাড়বাতির আলোয় বরের কাঁধে মাথা রাখা বাঙালি নববধূর পোর্ট্রেট',
    captionEn: 'Peaceful warmth beneath crimson blooms and chandelier light.',
    captionBn: 'লাল ফুলের সাজ ও ঝাড়বাতির আলোয় নবদম্পতির স্নিগ্ধ নৈকট্য।',
    recommendedPlacement: 'Bengali Wedding Gallery & Featured Portrait',
    suggestedFilename: 'bengali-newlywed-couple-chandelier-portrait',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (1708×2560), bright highlights on background chandelier with crisp couple focus',
    featured: true,
  },
  {
    serial: 3,
    id: 'cld-03-sunset-silhouette-prewedding',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/e6016302-9c4b-4475-8473-6dccb6ad4ed7.jpg?_s=public-apps',
    publicId: 'e6016302-9c4b-4475-8473-6dccb6ad4ed7',
    width: 2560,
    height: 1706,
    orientation: 'landscape',
    titleEn: 'Golden Sunset Forehead Touch',
    titleBn: 'গোধূলি সূর্যাস্তে ভালোবাসার স্পর্শ',
    whatIsVisible:
      'Outdoor backlit romantic couple portrait at sunset; the woman in a pastel floral saree and the man in a pale sage embroidered kurta stand closely touching foreheads with the glowing setting sun framed directly between them.',
    mainSubjects: 'Couple in an outdoor golden-hour pre-wedding session',
    descriptionEn:
      'Poetic backlit pre-wedding frame capturing a couple sharing a quiet forehead touch with the setting sun glowing softly between them.',
    descriptionBn:
      'অস্তগামী সূর্যের সোনালি আলো দুটি মুখের মাঝে রেখে প্রি-ওয়েডিং ফটোশুটের কাব্যিক ও রোমান্টিক মুহূর্ত।',
    category: 'pre-wedding',
    categoryLabelEn: 'Pre-Wedding',
    categoryLabelBn: 'প্রি-ওয়েডিং',
    colorsAndMood: 'Warm sunset amber, muted dusk slate, soft pastel florals, poetic romance',
    backgroundEnvironment: 'Open twilight sky with soft silhouettes of palm trees',
    photographyStyle: 'Backlit golden-hour cinematic couple photography',
    altEn: 'Couple touching foreheads outdoors at sunset with the golden sun glowing directly between their profiles',
    altBn: 'সোনালি সূর্যাস্তের আলোয় খোলা আকাশের নিচে দম্পতির রোমান্টিক প্রি-ওয়েডিং ছবি',
    captionEn: 'Framed by twilight — a quiet golden-hour promise before forever.',
    captionBn: 'গোধূলির সোনালি আলোয় চিরন্তন ভালোবাসার নীরব প্রতিশ্রুতি।',
    recommendedPlacement: 'Pre-Wedding Gallery & Wide Banner Candidate',
    suggestedFilename: 'kolkata-prewedding-golden-sunset-couple',
    suitableFor: ['hero', 'portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (2560×1706), intentionally moody low-key twilight exposure',
    featured: true,
  },
  {
    serial: 4,
    id: 'cld-04-sindoor-daan-bride-gaze',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/c901af37-5253-453c-a75c-35022cdbf0da.jpg?_s=public-apps',
    publicId: 'c901af37-5253-453c-a75c-35022cdbf0da',
    width: 2560,
    height: 1706,
    orientation: 'landscape',
    titleEn: 'Eyes of the Bride — Sindoor Ritual',
    titleBn: 'সিঁদুরদানের মুহূর্তে কনের দৃষ্টি',
    whatIsVisible:
      'Close-up ceremonial portrait of a Bengali bride in crimson veil, shola mukut, delicate white chandan forehead artwork, gold jewellery, and nath looking steadily at the camera while the groom applies vermilion with a traditional round coin/kouto.',
    mainSubjects: 'Bengali bride and groom’s hand during Sindoor Daan',
    descriptionEn:
      'Powerful, expressive close-up of a Bengali bride during the sacred Sindoor Daan moment, framed in vivid crimson silk and traditional jewellery.',
    descriptionBn:
      'লাল ওড়না, শোলার মুকুট ও চন্দনের সাজে সিঁদুরদানের পবিত্র মুহূর্তে কনের গভীর ও উজ্জ্বল অভিব্যক্তি।',
    category: 'bengali-wedding',
    categoryLabelEn: 'Bengali Wedding',
    categoryLabelBn: 'বাঙালি বিবাহ',
    colorsAndMood: 'Vivid scarlet red, bright gold, pure white chandan, dignified solemnity',
    backgroundEnvironment: 'Ceremonial wedding mandap with softly blurred family guests in the background',
    photographyStyle: 'Documentary wedding ritual close-up',
    altEn: 'Bengali bride in crimson veil and gold jewellery looking at the camera as sindoor is applied during her wedding',
    altBn: 'সিঁদুরদানের সময় লাল বেনারসি ও সোনার গয়নায় সজ্জিত বাঙালি কনের ছবি',
    captionEn: 'Grace and emotion captured at the defining moment of Bengali Sindoor Daan.',
    captionBn: 'বাঙালি বিবাহের সবচেয়ে পবিত্র মুহূর্তে কনের গাম্ভীর্য ও সৌন্দর্য।',
    recommendedPlacement: 'Bengali Wedding Gallery',
    suggestedFilename: 'bengali-bride-sindoor-daan-ceremony',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (2560×1706), sharp eye focus and vibrant colour rendering',
    featured: true,
  },
  {
    serial: 7,
    id: 'cld-07-traditional-wedding-couple',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/5825ff4b-4302-4bdf-b4c3-7deab7b8a8d2.jpg?_s=public-apps',
    publicId: '5825ff4b-4302-4bdf-b4c3-7deab7b8a8d2',
    width: 1067,
    height: 1600,
    orientation: 'portrait',
    titleEn: 'Crimson & Ivory Wedding Portrait',
    titleBn: 'লাল ও সোনালি সাজে নবদম্পতি',
    whatIsVisible:
      'A smiling bride in heavily gold-embroidered crimson bridal attire and henna-adorned hands stands lovingly behind the seated groom, who wears an ivory embroidered sherwani and traditional embroidered topi/cap beneath cascading white floral curtains.',
    mainSubjects: 'Bride and groom in traditional wedding attire',
    descriptionEn:
      'Warm wedding portrait of a bride embracing her smiling groom from behind beneath cascading white blossoms and fairy lights.',
    descriptionBn:
      'সাদা ফুলের ঝালর ও মৃদু আলোর নিচে লাল জরির সাজে কনে ও সাদা শেরওয়ানি পরিহিত বরের হাস্যোজ্জ্বল বিবাহ পোর্ট্রেট।',
    category: 'wedding-photography',
    categoryLabelEn: 'Wedding Photography',
    categoryLabelBn: 'বিবাহ ফটোগ্রাফি',
    colorsAndMood: 'Rich crimson, regal ivory, warm gold embroidery, joyful warmth',
    backgroundEnvironment: 'Indoor wedding stage adorned with white hanging florals, warm drapes, and fairy lights',
    photographyStyle: 'Classic editorial wedding couple portraiture',
    altEn: 'Smiling bride in embroidered crimson bridal attire wrapping her arms around seated groom in ivory sherwani and topi',
    altBn: 'সাদা শেরওয়ানি পরা বরের কাঁধে হাত রেখে হাস্যোজ্জ্বল কনের বিবাহ পোর্ট্রেট',
    captionEn: 'Timeless smiles framed in crimson zari, ivory silk, and cascading blooms.',
    captionBn: 'লাল জরি, সাদা রেশম ও সাদা ফুলের সাজে নবদম্পতির চিরস্মরণীয় হাসি।',
    recommendedPlacement: 'Wedding Photography Gallery',
    suggestedFilename: 'traditional-wedding-couple-crimson-ivory',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Clean portrait resolution (1067×1600), balanced lighting and sharp focus; includes studio watermark',
    featured: true,
    needsConfirmation:
      'Please confirm if you would like this categorised under Nikah / Wedding Photography or a separate ceremony label.',
  },
  {
    serial: 8,
    id: 'cld-08-dramatic-spotlight-couple',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/7065dca2-0ebd-488e-a2e2-c8cbe8b84bf8.jpg?_s=public-apps',
    publicId: '7065dca2-0ebd-488e-a2e2-c8cbe8b84bf8',
    width: 1080,
    height: 1440,
    orientation: 'portrait',
    titleEn: 'Chiaroscuro Couple Editorial',
    titleBn: 'আলো-ছায়ায় এডিটোরিয়াল কাপল পোর্ট্রেট',
    whatIsVisible:
      'Moody studio-lit couple portrait: a woman in a voluminous ivory ruffled lehenga/gown with henna on her hands sits on a velvet sofa gazing fondly up at a bearded man in an embroidered dark maroon-and-black jacket who rests his hand gently on her shoulder, with dramatic wall shadows behind them.',
    mainSubjects: 'Couple in formal celebration attire in dramatic directional light',
    descriptionEn:
      'Fine-art chiaroscuro couple portrait crafted with sculpted directional light, ivory ruffles, and quiet romantic connection.',
    descriptionBn:
      'নাটকীয় আলো-ছায়ায় আইভরি গাউন ও এমব্রয়ডারি জ্যাকেটে দম্পতির নান্দনিক এডিটোরিয়াল পোর্ট্রেট।',
    category: 'couple-photography',
    categoryLabelEn: 'Couple Photography',
    categoryLabelBn: 'কাপল ফটোগ্রাফি',
    colorsAndMood: 'Warm ivory, deep espresso shadows, burgundy-gold accents, cinematic elegance',
    backgroundEnvironment: 'Minimalist indoor lounge with velvet sofa and dramatic spotlight wall shadow',
    photographyStyle: 'Fine-art chiaroscuro editorial portraiture',
    altEn: 'Woman in voluminous ivory ruffled gown seated on a sofa gazing up at partner in dark embroidered jacket under dramatic spotlight',
    altBn: 'নাটকীয় আলোর মাঝে সোফায় বসা দম্পতির এডিটোরিয়াল কাপল পোর্ট্রেট',
    captionEn: 'Sculpted light, soft shadows, and a gaze that speaks volumes.',
    captionBn: 'আলো-ছায়ার কাব্যে ধরা দম্পতির গভীর ভালোবাসার চাহনি।',
    recommendedPlacement: 'Couple Photography Gallery & Editorial Feature',
    suggestedFilename: 'editorial-chiaroscuro-couple-portrait',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Crisp portrait resolution (1080×1440), dramatic tonal contrast; includes studio watermark',
    featured: true,
    needsConfirmation:
      'Please confirm whether this photograph is from an Engagement, Cocktail/Sangeet, or Reception celebration so we can refine its category if preferred.',
  },
  {
    serial: 13,
    id: 'cld-13-reception-royal-couple',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/%E0%A6%B0%E0%A6%BF%E0%A6%B8%E0%A7%87%E0%A6%AA%E0%A6%B6%E0%A6%A8.jpg?_s=public-apps',
    publicId: 'রিসেপশন',
    width: 1080,
    height: 1440,
    orientation: 'portrait',
    titleEn: 'Regal Reception Smiles',
    titleBn: 'রিসেপশন সন্ধ্যার রাজকীয় হাসি',
    whatIsVisible:
      'Joyous portrait of a newlywed couple on a pastel-pink draped reception stage; the groom wears an ivory floral-embroidered sherwani, gold turban, and pearl mala while the bride in a vibrant saffron-orange and pink silk saree rests her henna-adorned hand lovingly on his chest.',
    mainSubjects: 'Newlywed bride and groom at their wedding reception',
    descriptionEn:
      'Radiant newlywed reception portrait pairing royal ivory sherwani elegance with vibrant saffron-gold silk and joyful smiles.',
    descriptionBn:
      'আইভরি শেরওয়ানি ও পাগড়িতে বর এবং উজ্জ্বল কমলা-গোলাপি রেশমি শাড়িতে কনের রিসেপশন সন্ধ্যার প্রাণবন্ত পোর্ট্রেট।',
    category: 'reception',
    categoryLabelEn: 'Reception',
    categoryLabelBn: 'রিসেপশন',
    colorsAndMood: 'Ivory gold, saffron orange, soft rose pink, bright celebratory elegance',
    backgroundEnvironment: 'Soft pink draped reception stage with warm chandelier glow in background',
    photographyStyle: 'Classic bright luxury reception portraiture',
    altEn: 'Newlywed bride in orange silk saree and groom in ivory embroidered sherwani and gold turban smiling at their reception',
    altBn: 'আইভরি শেরওয়ানি ও কমলা সিল্ক শাড়িতে রিসেপশন সন্ধ্যায় হাস্যোজ্জ্বল নবদম্পতি',
    captionEn: 'Celebrating a new beginning in regal ivory, gold, and saffron silk.',
    captionBn: 'রাজকীয় আইভরি, সোনালি ও কমলা সিল্কে নতুন জীবনের প্রথম সন্ধ্যা।',
    recommendedPlacement: 'Reception Gallery',
    suggestedFilename: 'wedding-reception-couple-ivory-saffron',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Clean portrait resolution (1080×1440), bright airy exposure; includes studio watermark',
    featured: true,
  },
  {
    serial: 9,
    id: 'cld-09-reception-teal-navy-couple',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/87ec148f-dfe9-40e7-9d69-fb177dcde9df.jpg?_s=public-apps',
    publicId: '87ec148f-dfe9-40e7-9d69-fb177dcde9df',
    width: 2560,
    height: 1706,
    orientation: 'landscape',
    titleEn: 'Boubhat & Reception Elegance',
    titleBn: 'রিসেপশন ও বৌভাতের অভিজাত মুহূর্ত',
    whatIsVisible:
      'Newlywed Bengali couple standing on a flower-decorated reception stage; the groom wears a tailored dark navy suit with golden pocket square and glasses, while the bride wears a teal-blue Banarasi saree, sindoor, shakha pola, and gold jewellery holding his arm.',
    mainSubjects: 'Newlywed Bengali bride and groom on reception stage',
    descriptionEn:
      'Graceful Bengali reception portrait of a newlywed couple framed by pastel floral arches and warm stage drapery.',
    descriptionBn:
      'ফুলের তোরণ ও উষ্ণ আলোর সাজসজ্জায় নীল বেনারসি ও স্যুট পরিহিত নবদম্পতির মার্জিত রিসেপশন পোর্ট্রেট।',
    category: 'reception',
    categoryLabelEn: 'Reception',
    categoryLabelBn: 'রিসেপশন',
    colorsAndMood: 'Deep navy, vibrant peacock teal, pastel pink florals, warm gold',
    backgroundEnvironment: 'Decorated indoor reception stage with floral arrangements, ivory drapes, and golden sofa',
    photographyStyle: 'Traditional and candid wedding reception portraiture',
    altEn: 'Newlywed Bengali groom in navy blazer with gold pocket square and bride in teal Banarasi saree on floral reception stage',
    altBn: 'ফুলের মঞ্চে নেভি ব্লেজার ও নীল বেনারসি পরা বাঙালি নবদম্পতির রিসেপশন ছবি',
    captionEn: 'Poised together beneath floral arches on their Bengali reception evening.',
    captionBn: 'ফুলের তোরণের নিচে রিসেপশন সন্ধ্যায় নবদম্পতির স্নিগ্ধ উপস্থিতি।',
    recommendedPlacement: 'Reception Gallery',
    suggestedFilename: 'bengali-reception-couple-floral-stage',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (2560×1706), clean balanced stage illumination and sharp focus',
    featured: false,
  },
  {
    serial: 6,
    id: 'cld-06-prewedding-hand-kiss',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480550/027265bb-17ed-467f-ac38-06e48bf79f58.jpg?_s=public-apps',
    publicId: '027265bb-17ed-467f-ac38-06e48bf79f58',
    width: 2560,
    height: 1706,
    orientation: 'landscape',
    titleEn: 'A Playful Promise in the Garden',
    titleBn: 'উদ্যানে ভালোবাসার মিষ্টি মুহূর্ত',
    whatIsVisible:
      'Outdoor pre-wedding couple photograph in a lush palm park; the man in a pale sage kurta kneels to gently kiss the hand of the seated woman in a pastel floral saree as she leans back laughing with genuine delight.',
    mainSubjects: 'Couple during an outdoor daytime pre-wedding shoot',
    descriptionEn:
      'Spontaneous laughter and tender romance captured outdoors as the groom-to-be kneels to kiss his partner’s hand.',
    descriptionBn:
      'সবুজ উদ্যানের প্রাকৃতিক আলোয় হাঁটু গেড়ে প্রিয়তমার হাতে ভালোবাসার চুম্বন ও অকৃত্রিম হাসির প্রি-ওয়েডিং মুহূর্ত।',
    category: 'pre-wedding',
    categoryLabelEn: 'Pre-Wedding',
    categoryLabelBn: 'প্রি-ওয়েডিং',
    colorsAndMood: 'Lush park greens, pastel florals, soft daylight, joyful romance',
    backgroundEnvironment: 'Outdoor landscaped garden park with palm trees and decorative landmark bokeh',
    photographyStyle: 'Candid lifestyle pre-wedding photography',
    altEn: 'Man kneeling outdoors in a palm park to kiss his smiling partner hand during a pre-wedding photoshoot',
    altBn: 'খোলা উদ্যানে প্রি-ওয়েডিং ফটোশুটে প্রিয়তমার হাতে চুম্বন ও হাসির মুহূর্ত',
    captionEn: 'Unscripted joy and chivalry during an outdoor pre-wedding session.',
    captionBn: 'খোলা প্রকৃতির মাঝে অকৃত্রিম হাসি ও রোমান্টিক প্রি-ওয়েডিং মুহূর্ত।',
    recommendedPlacement: 'Pre-Wedding Gallery',
    suggestedFilename: 'outdoor-prewedding-hand-kiss-candid',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (2560×1706), sharp candid expressions; note a metal park light cage appears on the far right',
    featured: false,
  },
  {
    serial: 10,
    id: 'cld-10-prewedding-riverside-walk',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/5c5efe0e-665d-4b04-85d7-65be00e20a6f.jpg?_s=public-apps',
    publicId: '5c5efe0e-665d-4b04-85d7-65be00e20a6f',
    width: 2560,
    height: 1706,
    orientation: 'landscape',
    titleEn: 'Looking Ahead Together',
    titleBn: 'একসাথে আগামী দিনের পথে',
    whatIsVisible:
      'Candid outdoor couple photograph by a waterfront promenade with palms and a heritage lamp post; the man in an open white striped shirt wraps his arm around his smiling partner in a mustard dress and embroidered jacket while pointing cheerfully into the distance.',
    mainSubjects: 'Couple walking and laughing along a waterfront promenade',
    descriptionEn:
      'Breezy, natural outdoor pre-wedding candid capturing relaxed laughter and warmth by the water.',
    descriptionBn:
      'জলাশয়ের ধারে প্রাকৃতিক আলোয় হাস্যোজ্জ্বল দম্পতির প্রাণবন্ত ও স্বতঃস্ফূর্ত প্রি-ওয়েডিং ক্যান্ডিড ছবি।',
    category: 'pre-wedding',
    categoryLabelEn: 'Pre-Wedding',
    categoryLabelBn: 'প্রি-ওয়েডিং',
    colorsAndMood: 'Mustard yellow, soft sky mist, natural foliage greens, light-hearted joy',
    backgroundEnvironment: 'Waterfront walkway with wooden jetty, palm trees, lamp post, and distant passersby in soft blur',
    photographyStyle: 'Natural-light candid outdoor couple photography',
    altEn: 'Smiling couple embracing along a waterfront walkway as the man points cheerfully into the distance during an outdoor shoot',
    altBn: 'জলাশয়ের ধারে হাসিখুশি দম্পতির প্রাণবন্ত আউটডোর প্রি-ওয়েডিং ছবি',
    captionEn: 'Easy laughter and sunlit breezes along the waterfront.',
    captionBn: 'খোলা বাতাসে সহজ হাসি ও একসাথে পথচলার আনন্দ।',
    recommendedPlacement: 'Pre-Wedding Gallery',
    suggestedFilename: 'waterfront-prewedding-candid-couple',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'High resolution (2560×1706), clean daylight focus; lamp post directly behind subjects and distant blurred pedestrians on right',
    featured: false,
  },
  {
    serial: 11,
    id: 'cld-11-bengali-wedding-gatchhora-walk',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480549/892f210f-eb83-422a-9435-ac3c9bea704d.jpg?_s=public-apps',
    publicId: '892f210f-eb83-422a-9435-ac3c9bea704d',
    width: 1600,
    height: 1068,
    orientation: 'landscape',
    titleEn: 'Walking Together Beneath Crimson Lights',
    titleBn: 'লাল আলোর পথচলায় নবদম্পতি',
    whatIsVisible:
      'Newlywed Bengali bride and groom in matching crimson wedding attire and rose garlands standing along an illuminated crimson-draped aisle beneath chandeliers and glowing diamond arches, holding the knotted yellow-and-white Gatchhora cloth between them while gazing at one another.',
    mainSubjects: 'Newlywed Bengali bride and groom holding Gatchhora knot',
    descriptionEn:
      'Grand Bengali wedding aisle portrait framed by glowing crimson drapery, floral chandeliers, and a tender shared glance.',
    descriptionBn:
      'লাল পর্দা, আলোকসজ্জা এবং ঝাড়বাতির মাঝে গাঁটছড়া ধরে একে অপরের দিকে তাকিয়ে থাকা বাঙালি নবদম্পতির বিবাহ ফ্রেম।',
    category: 'bengali-wedding',
    categoryLabelEn: 'Bengali Wedding',
    categoryLabelBn: 'বাঙালি বিবাহ',
    colorsAndMood: 'Rich crimson red, warm chandelier gold, glowing white lights, grand festive romance',
    backgroundEnvironment: 'Illuminated red-draped wedding pavilion aisle with chandeliers and LED geometric frames',
    photographyStyle: 'Wide environmental wedding couple photography',
    altEn: 'Newlywed Bengali bride and groom holding their knotted Gatchhora cloth beneath glowing crimson drapes and chandeliers',
    altBn: 'লাল পর্দা ও ঝাড়বাতির আলোয় গাঁটছড়া ধরে থাকা বাঙালি নবদম্পতির বিবাহ ছবি',
    captionEn: 'Tied in tradition and framed by festive crimson lights.',
    captionBn: 'ঐতিহ্যের বাঁধনে আর উৎসবের আলোকসজ্জায় নতুন পথচলা।',
    recommendedPlacement: 'Bengali Wedding Gallery',
    suggestedFilename: 'bengali-wedding-aisle-gatchhora-lights',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Good web resolution (1600×1068), strong bright highlights from background chandelier and stage LEDs',
    featured: false,
  },
  {
    serial: 1,
    id: 'cld-01-little-krishna-baby-portrait',
    originalUrl:
      'https://res.cloudinary.com/oze8bmch/image/upload/v1796480551/ed700aac-c717-41c1-b592-fdd91bbafe21.jpg?_s=public-apps',
    publicId: 'ed700aac-c717-41c1-b592-fdd91bbafe21',
    width: 1600,
    height: 1064,
    orientation: 'landscape',
    titleEn: 'Little Krishna — Innocent Wonder',
    titleBn: 'ছোট্ট গোপাল — নিষ্পাপ শৈশব',
    whatIsVisible:
      'A young baby dressed in bright red patterned traditional Krishna attire with a pearl-trimmed headgear and peacock feather reaches eagerly toward a wooden flute against a softly blurred blue patterned backdrop.',
    mainSubjects: 'Young toddler dressed in traditional Krishna costume with wooden flute',
    descriptionEn:
      'Heartwarming baby portrait capturing innocent curiosity in vibrant festive Krishna attire with peacock feather crown and flute.',
    descriptionBn:
      'ময়ূরপঙ্খী মুকুট ও লাল পোশাকে বাঁশির দিকে হাত বাড়ানো ছোট্ট শিশুর নিষ্পাপ ও মধুর ফটোগ্রাফি।',
    category: 'baby-photography',
    categoryLabelEn: 'Baby Photography',
    categoryLabelBn: 'শিশু ফটোগ্রাফি',
    colorsAndMood: 'Vibrant festive red, peacock emerald-blue, soft sky blue, tender innocence',
    backgroundEnvironment: 'Softly out-of-focus blue damask fabric indoor backdrop',
    photographyStyle: 'Close-up indoor baby milestone portraiture',
    altEn: 'Young child dressed in red traditional Krishna costume with peacock feather crown reaching for a wooden flute',
    altBn: 'ময়ূর পালকের মুকুট ও লাল পোশাকে বাঁশির দিকে হাত বাড়ানো শিশুর পোর্ট্রেট',
    captionEn: 'Tiny hands, curious eyes, and timeless childhood joy.',
    captionBn: 'ছোট্ট হাত, কৌতূহলী চোখ আর শৈশবের মিষ্টি স্মৃতি।',
    recommendedPlacement: 'Baby Photography Gallery & Baby/Milestone Service Showcase',
    suggestedFilename: 'baby-photography-little-krishna-flute',
    suitableFor: ['portfolio', 'gallery', 'thumbnail'],
    imageQuality: 'Sharp focus on baby’s face (1600×1064), pleasant soft bokeh; includes studio watermark',
    featured: true,
    needsConfirmation:
      'Please confirm if this is a Janmashtami / themed baby shoot or Annaprashan milestone portrait.',
  },
];

export const CLOUDINARY_MANIFEST: CloudinaryPhotoRecord[] = RAW_PHOTOS.map((photo) => ({
  ...photo,
  thumbnailUrl: buildOptimizedUrl(photo.originalUrl, 'w_800,q_auto,f_auto'),
  lightboxUrl: buildOptimizedUrl(photo.originalUrl, 'w_1800,q_auto:good,f_auto'),
}));

const CATEGORY_DEFINITIONS: CloudinaryCategory[] = [
  { id: 'all', labelEn: 'All Photography', labelBn: 'সকল ফটোগ্রাফি' },
  { id: 'bengali-wedding', labelEn: 'Bengali Wedding', labelBn: 'বাঙালি বিবাহ' },
  { id: 'wedding-photography', labelEn: 'Wedding Photography', labelBn: 'বিবাহ ফটোগ্রাফি' },
  { id: 'pre-wedding', labelEn: 'Pre-Wedding', labelBn: 'প্রি-ওয়েডিং' },
  { id: 'reception', labelEn: 'Reception', labelBn: 'রিসেপশন' },
  { id: 'couple-photography', labelEn: 'Couple Photography', labelBn: 'কাপল ফটোগ্রাফি' },
  { id: 'haldi', labelEn: 'Haldi', labelBn: 'গায়ে হলুদ' },
  { id: 'baby-photography', labelEn: 'Baby Photography', labelBn: 'শিশু ফটোগ্রাফি' },
];

/** Only expose categories that genuinely contain matching verified images (zero empty categories) */
export const CLOUDINARY_CATEGORIES: CloudinaryCategory[] = CATEGORY_DEFINITIONS.filter(
  (cat) =>
    cat.id === 'all' ||
    CLOUDINARY_MANIFEST.some((photo) => photo.category === cat.id)
);
