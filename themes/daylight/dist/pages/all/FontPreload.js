import { useAppState } from '@components/common/context/app.js';
import React from 'react';
/**
 * Webfonts: Cormorant Garamond (display) and Jost (text), from Google Fonts.
 * Urdu and Arabic pages add Noto Naskh Arabic (one face that renders both
 * scripts cleanly at UI sizes) and turn the document right-to-left.
 *
 * Preconnect first so the TLS handshake to both hosts starts before the
 * stylesheet is parsed. `display=swap` shows the metric-matched fallback
 * (fonts.css) until the real face arrives.
 */
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap';
const ARABIC_SCRIPT_URL = 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&display=swap';
const RTL_LOCALES = ['ur', 'ar'];
/* Sets dir="rtl" on <html> before the body paints. Core writes only lang. */
const DIR_SCRIPT = `(function(){var h=document.documentElement;if(${JSON.stringify(RTL_LOCALES)}.indexOf(h.lang)>-1){h.dir='rtl';}})();`;
export default function FontPreload() {
    var _a;
    const locale = (((_a = useAppState()) === null || _a === void 0 ? void 0 : _a.locale) || '');
    const rtl = RTL_LOCALES.includes(locale);
    return (React.createElement(React.Fragment, null,
        React.createElement("script", { dangerouslySetInnerHTML: { __html: DIR_SCRIPT } }),
        React.createElement("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
        React.createElement("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" }),
        React.createElement("link", { rel: "stylesheet", href: FONTS_URL }),
        rtl ? React.createElement("link", { rel: "stylesheet", href: ARABIC_SCRIPT_URL }) : null));
}
/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
    areaId: 'head',
    sortOrder: 0
};
