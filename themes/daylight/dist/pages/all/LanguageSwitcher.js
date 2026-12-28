import { useAppState } from '@components/common/context/app.js';
import { switchLocalePath } from '@evershop/evershop/lib/locale/localeResolution';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Globe, X } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
const LANG_LABEL = { en: 'English', ur: 'اردو', ar: 'العربية' };
const COUNTRY = {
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
const REGIONS = [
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
function readSaved() {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
    catch (_a) {
        return null;
    }
}
function writeSaved(value) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    }
    catch (_a) {
        /* private mode: the sheet will simply show again next visit */
    }
}
export default function LanguageSwitcher() {
    const state = useAppState();
    const availableLocales = (state === null || state === void 0 ? void 0 : state.availableLocales) || [];
    const locale = (state === null || state === void 0 ? void 0 : state.locale) || 'en';
    const defaultLocale = (state === null || state === void 0 ? void 0 : state.defaultLocale) || 'en';
    const uiLocale = (['en', 'ur', 'ar'].includes(locale) ? locale : 'en');
    const [mounted, setMounted] = useState(false);
    const [open, setOpen] = useState(false);
    const [country, setCountry] = useState(null);
    const sheetRef = useRef(null);
    const triggerRef = useRef(null);
    useEffect(() => {
        setMounted(true);
        const saved = readSaved();
        if (saved) {
            setCountry(saved.country);
        }
        else {
            setOpen(true);
        }
    }, []);
    const close = useCallback(() => {
        var _a;
        if (!readSaved()) {
            writeSaved({ country: null, locale });
        }
        setOpen(false);
        (_a = triggerRef.current) === null || _a === void 0 ? void 0 : _a.focus();
    }, [locale]);
    useEffect(() => {
        var _a;
        if (!open)
            return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape')
                close();
        };
        document.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        (_a = sheetRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [open, close]);
    const choose = (code, target) => {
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
    const sheet = (React.createElement("div", { className: "imara-loc", role: "presentation", onClick: close },
        React.createElement("div", { className: "imara-loc__sheet", role: "dialog", "aria-modal": "true", "aria-labelledby": "imara-loc-title", tabIndex: -1, ref: sheetRef, onClick: (e) => e.stopPropagation() },
            React.createElement("button", { type: "button", className: "imara-loc__close", onClick: close, "aria-label": _('Close') },
                React.createElement(X, { size: 22, "aria-hidden": true })),
            React.createElement("p", { className: "imara-loc__eyebrow" }, "Imara"),
            React.createElement("h2", { id: "imara-loc-title", className: "imara-loc__title" }, _('Select your location')),
            React.createElement("p", { className: "imara-loc__lede" }, _('Choose your country and language. You can change it any time from the top of the page.')),
            REGIONS.map((region) => (React.createElement("section", { className: "imara-loc__region", key: region.title },
                React.createElement("h3", { className: "imara-loc__region-title" }, _(region.title)),
                React.createElement("ul", { className: "imara-loc__grid" }, region.entries.map(([code, lang]) => {
                    const current = code === country && lang === locale;
                    return (React.createElement("li", { key: code + lang },
                        React.createElement("button", { type: "button", className: `imara-loc__card${current ? ' is-current' : ''}`, "aria-current": current ? 'true' : undefined, onClick: () => choose(code, lang) },
                            React.createElement("span", { className: "imara-loc__country" }, COUNTRY[code][uiLocale]),
                            React.createElement("span", { className: "imara-loc__lang", lang: lang }, LANG_LABEL[lang]))));
                }))))))));
    return (React.createElement(React.Fragment, null,
        React.createElement("button", { type: "button", ref: triggerRef, className: "imara-loc-trigger", onClick: () => setOpen(true), "aria-label": _('Change location'), "aria-haspopup": "dialog" },
            React.createElement(Globe, { size: 20, "aria-hidden": true }),
            React.createElement("span", { className: "imara-loc-trigger__code" }, country || locale.toUpperCase())),
        mounted && open ? createPortal(sheet, document.body) : null));
}
export const layout = {
    areaId: 'headerMiddleRight',
    sortOrder: 1
};
