import { useAppState } from '@components/common/context/app.js';
import { switchLocalePath } from '@evershop/evershop/lib/locale/localeResolution';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Globe, X } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * Location picker. Replaces core's language <select> (same key
 * `all/LanguageSwitcher`, header right cluster).
 *
 * First visit: a full-screen sheet asks for the visitor's country. Each card is
 * one country + one language; choosing it moves to the same page under that
 * locale (/ur/..., /ar/..., English unprefixed) via core's switchLocalePath.
 * The choice is kept in localStorage, so the sheet shows once; the globe
 * button in the header reopens it. Country does not change currency.
 */

type Loc = 'en' | 'ur' | 'ar';

const LANG_LABEL: Record<Loc, string> = { en: 'English', ur: 'اردو', ar: 'العربية' };

const COUNTRY: Record<string, Record<Loc, string>> = {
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

const REGIONS: { title: string; entries: [string, Loc][] }[] = [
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

const STORAGE_KEY = 'imara.location';

interface Saved {
  country: string | null;
  locale: string;
}

function readSaved(): Saved | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function writeSaved(value: Saved): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* private mode: the sheet will simply show again next visit */
  }
}

export default function LanguageSwitcher(): React.ReactElement | null {
  const state = useAppState() as any;
  const availableLocales: string[] = state?.availableLocales || [];
  const locale: string = state?.locale || 'en';
  const defaultLocale: string = state?.defaultLocale || 'en';
  const uiLocale: Loc = (['en', 'ur', 'ar'].includes(locale) ? locale : 'en') as Loc;

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const saved = readSaved();
    if (saved) {
      setCountry(saved.country);
    } else {
      setOpen(true);
    }
  }, []);

  const close = useCallback(() => {
    if (!readSaved()) {
      writeSaved({ country: null, locale });
    }
    setOpen(false);
    triggerRef.current?.focus();
  }, [locale]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sheetRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  const choose = (code: string, target: Loc) => {
    writeSaved({ country: code, locale: target });
    setCountry(code);
    if (target === locale || !availableLocales.includes(target)) {
      setOpen(false);
      return;
    }
    window.location.href =
      switchLocalePath(window.location.pathname, target, defaultLocale, availableLocales) +
      window.location.search;
  };

  const sheet = (
    <div className="imara-loc" role="presentation" onClick={close}>
      <div
        className="imara-loc__sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="imara-loc-title"
        tabIndex={-1}
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="imara-loc__close" onClick={close} aria-label={_('Close')}>
          <X size={22} aria-hidden />
        </button>
        <p className="imara-loc__eyebrow">Imara</p>
        <h2 id="imara-loc-title" className="imara-loc__title">
          {_('Select your location')}
        </h2>
        <p className="imara-loc__lede">
          {_('Choose your country and language. You can change it any time from the top of the page.')}
        </p>
        {REGIONS.map((region) => (
          <section className="imara-loc__region" key={region.title}>
            <h3 className="imara-loc__region-title">{_(region.title)}</h3>
            <ul className="imara-loc__grid">
              {region.entries.map(([code, lang]) => {
                const current = code === country && lang === locale;
                return (
                  <li key={code + lang}>
                    <button
                      type="button"
                      className={`imara-loc__card${current ? ' is-current' : ''}`}
                      aria-current={current ? 'true' : undefined}
                      onClick={() => choose(code, lang)}
                    >
                      <span className="imara-loc__country">{COUNTRY[code][uiLocale]}</span>
                      <span className="imara-loc__lang" lang={lang}>
                        {LANG_LABEL[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className="imara-loc-trigger"
        onClick={() => setOpen(true)}
        aria-label={_('Change location')}
        aria-haspopup="dialog"
      >
        <Globe size={20} aria-hidden />
        <span className="imara-loc-trigger__code">{country || locale.toUpperCase()}</span>
      </button>
      {mounted && open ? createPortal(sheet, document.body) : null}
    </>
  );
}

export const layout = {
  areaId: 'headerMiddleRight',
  sortOrder: 1
};
