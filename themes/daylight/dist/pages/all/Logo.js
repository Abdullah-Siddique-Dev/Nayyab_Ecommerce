import React from 'react';
export default function Logo({ setting }) {
    const storeName = setting?.storeName || 'Daylight';
    const logo = setting?.logo;
    if (logo) {
        const requestWidth = Math.min(setting?.logoWidth || 320, 768);
        return /*#__PURE__*/ React.createElement("a", {
            href: "/",
            className: "logo-icon",
            "aria-label": storeName
        }, /*#__PURE__*/ React.createElement("img", {
            src: `/images?src=${encodeURIComponent(logo)}&w=${requestWidth}&q=85&f=webp`,
            alt: storeName,
            width: setting?.logoWidth ?? undefined,
            height: setting?.logoHeight ?? undefined,
            className: "max-h-12 w-auto max-w-full"
        }));
    }
    return /*#__PURE__*/ React.createElement("a", {
        href: "/",
        className: "logo-icon daylight-logo",
        "aria-label": storeName
    }, storeName);
}
/* Keep comments OUTSIDE the object below: `export const layout` is read by
 * regex from the file text, and anything unexpected between the braces drops
 * the component from the scan with no error. The default placement is also not
 * the last word: `layouts.json` wins over it. */ export const layout = {
    areaId: 'headerMiddleCenter',
    sortOrder: 10
};
export const query = `
  query query {
    setting {
      logo
      logoWidth
      logoHeight
      storeName
    }
  }
`;
