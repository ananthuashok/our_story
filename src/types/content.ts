export type MediaKind = 'photo' | 'video';

export type MediaPresentation = 'film' | 'polaroid' | 'editorial' | 'spread';

export interface MediaAsset {
  /** Unique ID referenced by opening, timeline, gallery, videos, and letter */
  id: string;
  kind: MediaKind;
  /** Path relative to public/, e.g. 'media/photos/cover.jpg' */
  src: string;
  /** Optional poster image path for videos, e.g. 'media/posters/clip-01.jpg' */
  poster?: string;
  alt: string;
  title?: string;
  caption?: string;
  handwrittenNote?: string;
  date?: string;
  location?: string;
  duration?: string;
  frameCode?: string;
  presentation?: MediaPresentation;
  tilt?: number;
}

export interface TimelineEntryData {
  id: string;
  date: string;
  title: string;
  description: string;
  mediaId?: string;
}

export interface StoryTextBlockData {
  id: string;
  title: string;
  align: 'left' | 'right';
  paragraphs: string[];
}

export interface LetterBlockData {
  type: 'paragraph' | 'photo' | 'break';
  text?: string;
  mediaId?: string;
  caption?: string;
}

export interface RelationshipArchiveData {
  meta: {
    siteTitle: string;
    monogram: string;
    yearLabel: string;
    enableLetterSeal: boolean;
    footerNote: string;
  };
  opening: {
    title: string;
    subtitle: string;
    enterButtonLabel: string;
    coverMediaId: string;
    dedicationLine: string;
  };
  story: {
    title: string;
    timeline: TimelineEntryData[];
    textBlocks: StoryTextBlockData[];
  };
  memories: {
    title: string;
    subtitle: string;
    mediaIds: string[];
  };
  teto: {
    title: string;
    subtitle: string;
    videoIds: string[];
  };
  letter: {
    title: string;
    envelopeTitle: string;
    envelopeButtonLabel: string;
    dateStamp: string;
    locationStamp: string;
    salutation: string;
    blocks: LetterBlockData[];
    closing: string;
    signature: string;
  };
  /** All local image and video assets under public/media/ */
  media: MediaAsset[];
}
