export interface MemoryItem {
  id: number;
  chapterLabel: string;
  image: string;
  imageAlt: string;
  caption: string;
  title: string;
  tagline: string;
  description: string;
  accentEmojis: string[];
  reversed?: boolean;
}

export interface AnniversaryConfig {
  initials: string;
  leftInitial: string;
  rightInitial: string;
  tagline: string;
  surprisePassword: string;
  coverImage: string;
  coverImageAlt: string;
  heroHeading: string;
  heroScript: string;
  heroMessage: string;
  memoriesSectionTitle: string;
  memoriesSectionScript: string;
  memoriesSectionSubtitle: string;
  backgroundAudio: string;
  memories: MemoryItem[];
  surpriseHeading: string;
  surpriseHint: string;
  finalMessage: string;
  footerNote: string;
}

export const anniversaryConfig: AnniversaryConfig = {
  initials: 'Y & B',
  leftInitial: 'Y',
  rightInitial: 'B',
  tagline: 'Two Hearts, One Beautiful Journey...',
  surprisePassword: '831bhuvi',

  coverImage: '/assets/aistudio/image_f9989fa3.png',
  coverImageAlt: 'Couple holding hands in front of tall wooden doors in warm evening light',
  heroScript: 'Forever Starts With You',
  heroHeading: 'Happy Anniversary Nana',
  heroMessage: '',

  memoriesSectionScript: 'Our Little Chapters',
  memoriesSectionTitle: 'Three Confessions From My Heart',
  memoriesSectionSubtitle: '',
  backgroundAudio: '/assets/aistudio/Gehra_Hua_320_KoshalWorld.Com_.mp3_7c4d21e9.mp3',

  memories: [
    {
      id: 1,
      chapterLabel: 'Chapter 01 · My Peace',
      image: '/assets/aistudio/image_9a187d1a.png',
      imageAlt: 'Warm candid moment embracing each other with genuine smiles',
      caption: 'Right where I belong — wrapped in your warmth and smile.',
      title: 'My Nana ❤️',
      tagline: 'My Favourite Person, My Forever Kannamma',
      description:
        "Happy anniversary, my Nana! ❤️🥹 I don't know how to explain how special you are to me. You came into my life and made even the smallest moments feel beautiful. I know I'm not perfect, and sometimes my overthinking might trouble you, but please never doubt how much I love you. You are my happiness, my peace, my favourite person and my forever Kannamma. No matter how many ups and downs we face, I want to hold your hand through everything. I love you so much, my Mummie. ❤️😘",
      accentEmojis: ['❤️', '🥹', '🌸'],
      reversed: false,
    },
    {
      id: 2,
      chapterLabel: 'Chapter 02 · My Joy',
      image: '/assets/aistudio/image_2f5fd0c1.png',
      imageAlt: 'Playful candid conversation with bright laughter and warm smiles',
      caption: 'Every silly argument, every tease, and the smile that melts it all.',
      title: 'My Potti Fellow 😂❤️',
      tagline: 'My Favourite Headache, My Happiest Memories',
      description:
        "Happy anniversary to my favourite headache, my Potti Fellow! 😂❤️ Honestly, life has become so much more beautiful and entertaining since you came into it. Your silly talks, your anger, your cute reactions, our little fights and all those lovely moments mean the world to me. Sometimes I irritate you, sometimes you irritate me, but at the end of the day, it's always you whom I want beside me. Stay the same crazy girl, my Kannamma. I want millions of memories, endless laughs and a lifetime of love with you. Mummie, you're my favourite person! 😘❤️",
      accentEmojis: ['😂', '💖', '✨'],
      reversed: true,
    },
    {
      id: 3,
      chapterLabel: 'Chapter 03 · Always You',
      image: '/assets/aistudio/image_0929b904.png',
      imageAlt: 'Couple gazing warmly at each other side by side on an evening walk',
      caption: 'Looking at you still feels like the beginning of everything.',
      title: 'My Forever Love ❤️',
      tagline: 'Today, Tomorrow & Every Tomorrow – Always You',
      description:
        "Happy anniversary, my love! ❤️ Today isn't just about celebrating the time we've spent together; it's about celebrating the beautiful future I dream of having with you. I want to celebrate your successes, support you during your difficult days, laugh with you over silly things and stand beside you when life gets challenging. I may not be able to promise that every day will be perfect, but I promise that I'll keep choosing you, understanding you and loving you. One day, I want us to look back at these memories and smile at how far we've come. Until then and forever, you're my Nana, my Kannamma, my Mummie and my everything. ❤️🥹",
      accentEmojis: ['💕', '🌸', '🥹'],
      reversed: false,
    },
  ],

  surpriseHeading: 'One Last Thing...',
  surpriseHint: '',
  finalMessage: '"I\'m genuinely lucky to have you in my life." ❤️',
  footerNote: 'Made with all my heart for you, my Kannamma.',
};
