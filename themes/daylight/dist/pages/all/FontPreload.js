import React from 'react';
/**
 * Webfonts: Cormorant Garamond (display) and Jost (text), from Google Fonts.
 *
 * Preconnect first so the TLS handshake to both hosts starts before the
 * stylesheet is parsed. `display=swap` shows the metric-matched fallback
 * (fonts.css) until the real face arrives.
 */ const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap';
export default function FontPreload() {
    return /*#__PURE__*/ React.createElement(React.Fragment, null, /*#__PURE__*/ React.createElement("link", {
        rel: "preconnect",
        href: "https://fonts.googleapis.com"
    }), /*#__PURE__*/ React.createElement("link", {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous"
    }), /*#__PURE__*/ React.createElement("link", {
        rel: "stylesheet",
        href: FONTS_URL
    }));
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
    areaId: 'head',
    sortOrder: 0
};
