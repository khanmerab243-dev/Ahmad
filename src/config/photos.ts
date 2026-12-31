/**
 * Central photo & content configuration for Phase 2 replacement.
 *
 * To permanently add Muhammad Ahmad Khan's real photographs:
 * 1. Place the image files in /public/assets/photos/
 * 2. Update the `src` field for any slot below (e.g. "/assets/photos/portrait.jpg")
 *
 * Visitors can also click any empty frame in the browser to preview a photo locally
 * without changing any code.
 */

export type PhotoSlotId =
  | 'welcomePortrait'
  | 'gift1Photo'
  | 'gift2Photo'
  | 'memory1'
  | 'memory2'
  | 'memory3'
  | 'memory4'
  | 'memory5';

export interface PhotoSlotConfig {
  id: PhotoSlotId;
  title: string;
  subtitle: string;
  aspect: 'portrait' | 'square' | 'landscape';
  src: string | null;
  objectPosition?: string;
}

export const PHOTO_SLOTS: Record<PhotoSlotId, PhotoSlotConfig> = {
  welcomePortrait: {
    id: 'welcomePortrait',
    title: 'Royal Portrait',
    subtitle: 'Muhammad Ahmad Khan',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.16_PM_1db47cd1.jpeg',
    objectPosition: '50% 18%',
  },
  gift1Photo: {
    id: 'gift1Photo',
    title: 'Birthday Keepsake',
    subtitle: 'Gift One Portrait',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.27_PM_0814c987.jpeg',
    objectPosition: '50% 35%',
  },
  gift2Photo: {
    id: 'gift2Photo',
    title: 'Sister’s Favorite Moment',
    subtitle: 'Gift Two Portrait',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.36_PM_bc3f5b13.jpeg',
    objectPosition: '50% 18%',
  },
  memory1: {
    id: 'memory1',
    title: 'Centerpiece Memory',
    subtitle: 'The Golden Moment',
    aspect: 'square',
    src: '/assets/aistudio/image_0586a273.png',
    objectPosition: '50% 36%',
  },
  memory2: {
    id: 'memory2',
    title: 'Royal Smile',
    subtitle: 'Memory One',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.16_PM_1db47cd1.jpeg',
    objectPosition: '50% 18%',
  },
  memory3: {
    id: 'memory3',
    title: 'Cherished Day',
    subtitle: 'Memory Two',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.36_PM_bc3f5b13.jpeg',
    objectPosition: '50% 18%',
  },
  memory4: {
    id: 'memory4',
    title: 'Birthday Joy',
    subtitle: 'Memory Three',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.27_PM_0814c987.jpeg',
    objectPosition: '50% 34%',
  },
  memory5: {
    id: 'memory5',
    title: 'Bright Horizon',
    subtitle: 'Memory Four',
    aspect: 'portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_9.36.50_PM_e1efa0ba.jpeg',
    objectPosition: '50% 14%',
  },
};

export type MusicMoodId = 'royal' | 'emotional' | 'celebration';

export interface MusicMoodConfig {
  id: MusicMoodId;
  title: string;
  description: string;
  /** Optional: place a licensed MP3 in /public/assets/audio/ and set its path here */
  src: string | null;
}

/**
 * Built-in original royal orchestral synthesis powers all three moods royalty-free.
 * If you later add your own licensed MP3 files, set the `src` paths below.
 */
export const MUSIC_MOODS: Record<MusicMoodId, MusicMoodConfig> = {
  royal: {
    id: 'royal',
    title: 'Royal Birthday Overture',
    description: 'Majestic birthday piano, strings & soft drums',
    src: null,
  },
  emotional: {
    id: 'emotional',
    title: 'Tender Birthday Piano',
    description: 'Emotional birthday piano & gentle strings',
    src: null,
  },
  celebration: {
    id: 'celebration',
    title: 'Birthday Celebration',
    description: 'Joyful uplifting birthday orchestra',
    src: null,
  },
};

export const SISTER_LETTER_LINES = [
  'Dear Ahmad,',
  '',
  'You are one of the most special blessings in my life. May Allah bless you with happiness, success, good health and countless beautiful moments.',
  '',
  'May every dream of yours come true. Always keep smiling and shining.',
  '',
  'With lots of love,',
  'Your Sister ❤️',
];

export const GIFT_DETAILS = {
  gift1: {
    number: 'Gift I',
    title: 'A Royal Birthday Wish',
    teaser: 'Open for a personal portrait and birthday blessing',
    message:
      'May this new year of your life be filled with honor, peace, radiant health, and victories that make your heart truly proud. Every step you take is backed by endless prayers.',
    prayers: [
      'May Allah bless you with long, healthy, and joyful years filled with His endless barakah. Ameen.',
      'May your heart always stay peaceful, your smile forever bright, and your life full of warmth.',
      'May Allah protect you from every harm and surround you with pure happiness and ease.',
      'May every sunrise of this new year bring fresh hope and countless reasons to say Alhamdulillah.',
    ],
  },
  gift2: {
    number: 'Gift II',
    title: 'From Your Loving Sister',
    teaser: 'Open for a cherished portrait and heartfelt note',
    message:
      'No matter how tall you grow or how far life takes you, you will always be the brother I am endlessly proud to call mine. Thank you for being my strength, my laughter, and my lifelong blessing.',
    prayers: [
      'Ya Allah, always keep my dear brother Ahmad safe, happy, and under Your divine protection.',
      'May Allah reward your kindness, lighten every burden, and answer every silent dua in your heart.',
      'May our bond of love, trust, and respect grow even stronger with every passing year. Ameen.',
      'May you always walk with honor, confidence, and grace wherever life takes you.',
    ],
  },
  gift3: {
    number: 'Gift III',
    title: 'Golden Surprise Finale',
    teaser: 'Open for fireworks and a grand New Year decree',
    message:
      'Here is to a dazzling 2027 crowned with joy, unstoppable ambition, faithful friendships, and dreams turning effortlessly into reality. Shine brightly today and every day ahead, Ahmad.',
    prayers: [
      'May 2027 open doors of extraordinary success, halal rizq, and proud achievements for you.',
      'May Allah turn your biggest dreams into beautiful realities beyond what you ever imagined.',
      'May sincere friendships, wise guidance, and unstoppable courage stay by your side all year.',
      'Ameen — May Allah grant you the very best in this world and the hereafter, Ahmad.',
    ],
  },
};
