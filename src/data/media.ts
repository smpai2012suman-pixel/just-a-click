export const STUDIO_MEDIA = {
  heroWedding: '/src/assets/images/hero_bengali_wedding_1796368771354.jpg',
  bridalPortrait: '/src/assets/images/bengali_bridal_portrait_1796368772567.jpg',
  hinduRitual: '/src/assets/images/hindu_wedding_ritual_1796368772523.jpg',
  preWeddingKolkata: '/src/assets/images/kolkata_prewedding_golden_1796368775796.jpg',
  haldiMehendi: '/src/assets/images/haldi_mehendi_celebration_1796368774872.jpg',
  royalReception: '/src/assets/images/royal_reception_couple_1796368778216.jpg',
} as const;

export type StudioMediaKey = keyof typeof STUDIO_MEDIA;
