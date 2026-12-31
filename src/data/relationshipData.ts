import type { MediaAsset, RelationshipArchiveData } from '../types/content';

/**
 * ────────────────────────────────────────────────────────────────────────────
 * CENTRAL EDITABLE CONTENT FILE
 * ────────────────────────────────────────────────────────────────────────────
 * Populated verbatim from notes/our_story.md and linked directly to your real
 * local assets inside public/media/photos/ and public/media/videos/.
 */
export const relationshipData: RelationshipArchiveData = {
  meta: {
    siteTitle: 'You and Me this year',
    monogram: 'M & A',
    yearLabel: '2026',
    enableLetterSeal: true,
    footerNote: '2026 - ∞',
  },

  opening: {
    title: 'You and Me this year',
    subtitle:
      "My baby I just wanted to show how much I love and cherish you and cherish the time we have spent together the past year, please don't be harshhh plss.",
    enterButtonLabel: 'Our Story',
    coverMediaId: 'cover-photo',
    dedicationLine: '',
  },

  story: {
    title: 'Our Story',
    timeline: [
      {
        id: 'milestone-01',
        date: '09/06/2026',
        title: '',
        description:
          'Of all the ways to meet the love of my life, Never did I think it would be my two doggos to be the one to introduce me to you. I still remember when you texted, thinking it was some obvious catfishing scheme, hence the dry replies, sorryy about that one bbbyyy.',
        mediaId: 'story-01',
      },
      {
        id: 'milestone-02',
        date: '08/08/2026',
        title: '',
        description:
          'I will ever forget this day, to almost giving up on ever being with you, to getting that message, to having mixed feeling before talking, then changing my mind once we started talking because that is how much I wanted you and I am so grateful that I did talk.',
        mediaId: 'story-02',
      },
    ],
    textBlocks: [
      {
        id: 'obl-days',
        title: 'OBL Days',
        align: 'right',
        paragraphs: [
          'When I was walking with Jacob that night during OBL, and I met you, I knew that instant, I wanted to be with you, the very next day I begged Peter to try to get a seat near you, and he helped me, but well it was short lived, thanks to your two friends, but still, I remember those times very fondly and how you got me ice cream when my hand was hurt, I still hate manasa for that tho.',
        ],
      },
      {
        id: 'what-we-have-overcome',
        title: 'What we have overcome',
        align: 'left',
        paragraphs: [
          "We have had our fair share of moments and I am really sorry my love for being such an idiot sometimes, especially in the beginning when I was mad to you  after my JPMC process, I am so sorry I showed my emotions to like that after the day we saved the cat, I am so sorry to hurt you like that, And I will make sure you always feel cared and loved and obsessed over, that's my word love, there won't be any shortage of attention from my side. I am so sorry that you felt that I was not giving you attention or making you feel valued, I promise you will feel on top of the world by my side, You will feel like the princess you are, And you will truly know how much I care about you.",
        ],
      },
    ],
  },

  memories: {
    title: 'Our Memories',
    subtitle: '',
    mediaIds: [
      'mem-polaroid-01',
      'mem-film-01',
      'mem-editorial-01',
      'mem-film-02',
      'mem-polaroid-02',
      'mem-editorial-02',
    ],
  },

  teto: {
    title: 'Teto',
    subtitle: "because if you're with me, he's also with me",
    videoIds: ['teto-1', 'teto-2', 'teto-3', 'teto-4', 'teto-5', 'teto-6'],
  },

  letter: {
    title: 'A Letter for You',
    envelopeTitle: 'To the love of my life',
    envelopeButtonLabel: 'Break the seal',
    locationStamp: '',
    dateStamp: '',
    salutation: '',
    blocks: [
      {
        type: 'paragraph',
        text: 'My love, when this year started I did not know who you were. Now I cannot imagine living in a world where you are not there, In just these 6 months you have become my life, I have imagined my future with you, the rest of my life with you. Every little scenario that will happen in the future I have imagined and I am looking forward to.',
      },
      {
        type: 'paragraph',
        text: 'This past year has been the best phase of my life yet, and a huge reason is you my love, the amount of good changes that you have brought into my life is absolutely crazy, I have started to care so much more about my life as well because I want us to have a good one.',
      },
      {
        type: 'paragraph',
        text: "I know we have had a many quarrels as I said earlier, but I know for a fact that I will change after every single one, and that I won't repeat my mistakes and that I will learn from, and I will know how to love you better as well my love.",
      },
      {
        type: 'paragraph',
        text: "My baby, I love you so much, every little thing you do, every expression you make, the way you smell, I am obsessed over it, I could stay for hours just staring at you doing nothing because that is how obsessed I am with you, I just cannot ever imagine a life without you in the future, and I will make sure whatever happens I will marry you and that I will live the rest of my life with you my baby. I love you so much, and I'll make sure 2027 will be even better for us.",
      },
      {
        type: 'photo',
        mediaId: 'letter-photo',
      },
    ],
    closing: 'Always',
    signature: 'Your Anunthuu',
  },

  media: [
    {
      id: 'cover-photo',
      kind: 'photo',
      src: 'media/photos/cover.jpeg',
      alt: 'Cover photograph',
      presentation: 'polaroid',
      tilt: -1.4,
    },
    {
      id: 'story-01',
      kind: 'photo',
      src: 'media/photos/matchmakers.jpg',
      alt: '09/06/2026',
      date: '09/06/2026',
      presentation: 'editorial',
    },
    {
      id: 'story-02',
      kind: 'photo',
      src: 'media/photos/the_start.jpeg',
      alt: '08/08/2026',
      date: '08/08/2026',
      presentation: 'editorial',
    },
    {
      id: 'mem-polaroid-01',
      kind: 'photo',
      src: 'media/photos/moment-01.jpeg',
      alt: 'Memory photograph 1',
      presentation: 'polaroid',
      tilt: -1.2,
    },
    {
      id: 'mem-film-01',
      kind: 'photo',
      src: 'media/photos/moment-02.jpg',
      alt: 'Memory photograph 2',
      frameCode: '01A',
      presentation: 'film',
    },
    {
      id: 'mem-editorial-01',
      kind: 'photo',
      src: 'media/photos/moment-0.3.jpeg',
      alt: 'Memory photograph 3',
      presentation: 'editorial',
    },
    {
      id: 'mem-film-02',
      kind: 'photo',
      src: 'media/photos/moment-04.jpeg',
      alt: 'Memory photograph 4',
      frameCode: '02A',
      presentation: 'film',
    },
    {
      id: 'mem-polaroid-02',
      kind: 'photo',
      src: 'media/photos/moment-05.jpeg',
      alt: 'Memory photograph 5',
      presentation: 'polaroid',
      tilt: 1.1,
    },
    {
      id: 'mem-editorial-02',
      kind: 'photo',
      src: 'media/photos/moment-06.jpeg',
      alt: 'Memory photograph 6',
      presentation: 'editorial',
    },
    {
      id: 'letter-photo',
      kind: 'photo',
      src: 'media/photos/the_day.jpeg',
      alt: 'Photograph inside the letter',
      presentation: 'editorial',
    },
    {
      id: 'gallery-video-01',
      kind: 'video',
      src: 'media/videos/clip-01.mp4',
      alt: 'Video clip 1',
    },
    {
      id: 'gallery-video-02',
      kind: 'video',
      src: 'media/videos/clip-02.mp4',
      alt: 'Video clip 2',
    },
    {
      id: 'gallery-video-03',
      kind: 'video',
      src: 'media/videos/clip-03.mp4',
      alt: 'Video clip 3',
    },
    {
      id: 'gallery-video-04',
      kind: 'video',
      src: 'media/videos/clip-04.mp4',
      alt: 'Video clip 4',
    },
    {
      id: 'teto-1',
      kind: 'video',
      src: 'media/videos/teto-1.mp4',
      alt: 'Teto video 1',
    },
    {
      id: 'teto-2',
      kind: 'video',
      src: 'media/videos/teto-2.mp4',
      alt: 'Teto video 2',
    },
    {
      id: 'teto-3',
      kind: 'video',
      src: 'media/videos/teto-3.mp4',
      alt: 'Teto video 3',
    },
    {
      id: 'teto-4',
      kind: 'video',
      src: 'media/videos/teto-4.mp4',
      alt: 'Teto video 4',
    },
    {
      id: 'teto-5',
      kind: 'video',
      src: 'media/videos/teto-5.mp4',
      alt: 'Teto video 5',
    },
    {
      id: 'teto-6',
      kind: 'video',
      src: 'media/videos/teto-6.mp4',
      alt: 'Teto video 6',
    },
  ],
};

export function getMediaById(id?: string): MediaAsset | undefined {
  if (!id) return undefined;
  return relationshipData.media.find((item) => item.id === id);
}
