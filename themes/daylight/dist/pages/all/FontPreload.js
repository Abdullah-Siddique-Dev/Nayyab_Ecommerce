import React from 'react';
/**
 * Starts the webfont download at the top of the head instead of waiting for the
 * stylesheet to parse and the text to be laid out. Without it the font is not
 * requested until after first layout, which is what makes the swap visible.
 *
 * Only the LATIN subset is preloaded, on purpose: preloading all three would
 * pull the Vietnamese and latin-ext files onto every page that never shows
 * those characters, which is the cost `unicode-range` exists to avoid.
 *
 * `crossOrigin` is required even for a same-origin file: without it the preload
 * is treated as a different request from the one the CSS makes, and the browser
 * downloads the file twice.
 */ export default function FontPreload() {
    return /*#__PURE__*/ React.createElement("link", {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/josefin-sans-latin.woff2",
        crossOrigin: "anonymous"
    });
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
    areaId: 'head',
    sortOrder: 0
};
