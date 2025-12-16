export interface LocalizedContent {
  ar: string;
  ku: string;
}

export interface VerseData {
  id: number;
  source: LocalizedContent; // Surah Name & Verse Number
  verseText: string; // Quran text remains Arabic
  category: LocalizedContent;
  trait: LocalizedContent;
  guidance: LocalizedContent;
  part: number;
}

export interface FilterState {
  search: string;
  category: string | 'all';
}

export type Language = 'ar' | 'ku';