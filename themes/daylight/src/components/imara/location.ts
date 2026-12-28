/**
 * Shared by the header location picker (pages/all/LanguageSwitcher.tsx) and
 * the footer location line (pages/all/FooterLegal.tsx).
 */

export type Loc = 'en' | 'ur' | 'ar';

export const LANG_LABEL: Record<Loc, string> = { en: 'English', ur: 'اردو', ar: 'العربية' };

export const COUNTRY: Record<string, Record<Loc, string>> = {
  PK: { en: 'Pakistan', ur: 'پاکستان', ar: 'باكستان' },
  AE: { en: 'United Arab Emirates', ur: 'متحدہ عرب امارات', ar: 'الإمارات العربية المتحدة' },
  SA: { en: 'Saudi Arabia', ur: 'سعودی عرب', ar: 'المملكة العربية السعودية' },
  QA: { en: 'Qatar', ur: 'قطر', ar: 'قطر' },
  KW: { en: 'Kuwait', ur: 'کویت', ar: 'الكويت' },
  OM: { en: 'Oman', ur: 'عمان', ar: 'عُمان' },
  GB: { en: 'United Kingdom', ur: 'برطانیہ', ar: 'المملكة المتحدة' },
  US: { en: 'United States', ur: 'امریکہ', ar: 'الولايات المتحدة' },
  CA: { en: 'Canada', ur: 'کینیڈا', ar: 'كندا' }
};

export const REGIONS: { title: string; entries: [string, Loc][] }[] = [
  { title: 'Asia', entries: [['PK', 'en'], ['PK', 'ur']] },
  {
    title: 'Middle East',
    entries: [
      ['AE', 'en'], ['AE', 'ar'],
      ['SA', 'en'], ['SA', 'ar'],
      ['QA', 'en'], ['QA', 'ar'],
      ['KW', 'en'], ['KW', 'ar'],
      ['OM', 'en'], ['OM', 'ar']
    ]
  },
  { title: 'Europe', entries: [['GB', 'en']] },
  { title: 'North America', entries: [['US', 'en'], ['CA', 'en']] }
];

export const STORAGE_KEY = 'imara.location';

export interface Saved {
  country: string | null;
  locale: string;
}

export function readSaved(): Saved | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

export function writeSaved(value: Saved): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* private mode: the sheet will simply show again next visit */
  }
  window.dispatchEvent(new Event(LOCATION_CHANGED_EVENT));
}

/* Fired after every save, so the footer line follows the header picker. */
export const LOCATION_CHANGED_EVENT = 'imara:location-changed';

/* Fired by the footer location button; the header picker listens and opens. */
export const OPEN_LOCATION_EVENT = 'imara:open-location';
