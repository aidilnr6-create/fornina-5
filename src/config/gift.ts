export interface GiftAudioConfig {
  /** Letakkan file MP3 Capital Letters di public/audio/capital-letters.mp3 */
  mp3Path: string;
  /** Detik mulai lagu (misal 0 untuk awal, atau ubah ke detik reff) */
  startTime: number;
  /** Detik akhir lagu, atau null untuk memutar sampai selesai */
  endTime: number | null;
  fadeInSeconds: number;
  volume: number;
}

export const GIFT_CONFIG = {
  recipientName: 'Nina',
  dedication: 'Dibuat khusus untuk Nina',
  introSubtitle: 'Karena kamu suka semua bunga',
  introCta: 'Buka Buket',
  bouquetHint: 'Geser untuk putar · Zoom untuk lihat detail teks · Klik buket untuk kejutan',
  heartMessage: {
    eyebrow: 'Dibuat khusus untuk Nina',
    headline: 'Katanya suka semua bunga, jadi semua ini buat kamu.',
    body: 'Terima kasih ya sudah mau nemenin aku nonton film kesukaanku. Semuanya jadi terasa lengkap, nonton film favorit bersama orang favoritku juga.',
  },
  audio: {
    // BASE_URL keeps the file resolvable on GitHub Pages (/fornina-5/audio/...)
    mp3Path: `${import.meta.env.BASE_URL}audio/capital-letters.mp3`,
    // 1:54 = 114 detik. Setelah lagu habis, elemen <audio loop> mengulang dari 0:00.
    startTime: 114,
    endTime: null as number | null,
    fadeInSeconds: 2.2,
    volume: 0.72,
  } as GiftAudioConfig,
  /**
   * Kata yang muncul sebagai karakter warna-warni saat kelopak di-zoom.
   * Panjang maksimal 24 karakter ASCII per token.
   */
  mosaicTokens: {
    paper: 'nina[]paper[]',
    ribbon: 'for_nina[]ribbon[]',
    lily: 'lily[]bloom[]',
    rose: 'rose[]nina[]',
    sunflower: 'sunflower[]',
    tulip: 'tulip[]bloom[]',
    daisy: 'daisy[]',
    lavender: 'lavender[]',
    hydrangea: 'hydrangea[]',
    foliage: 'leaf[]stem[]',
    butterfly: 'morpho[]',
  },
} as const;

export const SEMANTIC_ID = {
  NONE: 0,
  PAPER: 1,
  RIBBON: 2,
  LILY: 3,
  ROSE: 4,
  SUNFLOWER: 5,
  TULIP: 6,
  DAISY: 7,
  LAVENDER: 8,
  HYDRANGEA: 9,
  FOLIAGE: 10,
  BUTTERFLY: 11,
} as const;

export type SemanticIdValue = (typeof SEMANTIC_ID)[keyof typeof SEMANTIC_ID];
