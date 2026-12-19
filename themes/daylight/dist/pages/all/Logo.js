import React from 'react';
/* Imara is the only brand. Core falls back to "EverShop Store" / "An Amazing
 * EverShop Store" when no name is saved; any name still mentioning EverShop
 * is treated as unset. */
const BRAND = 'Imara';
export default function Logo({ setting }) {
    var _a;
    var _b, _c;
    const saved = (_a = setting === null || setting === void 0 ? void 0 : setting.storeName) === null || _a === void 0 ? void 0 : _a.trim();
    const storeName = saved && !/evershop/i.test(saved) ? saved : BRAND;
    const logo = setting === null || setting === void 0 ? void 0 : setting.logo;
    if (logo) {
        const requestWidth = Math.min((setting === null || setting === void 0 ? void 0 : setting.logoWidth) || 320, 768);
        return (React.createElement("a", { href: "/", className: "logo-icon", "aria-label": storeName },
            React.createElement("img", { src: `/images?src=${encodeURIComponent(logo)}&w=${requestWidth}&q=85&f=webp`, alt: storeName, width: (_b = setting === null || setting === void 0 ? void 0 : setting.logoWidth) !== null && _b !== void 0 ? _b : undefined, height: (_c = setting === null || setting === void 0 ? void 0 : setting.logoHeight) !== null && _c !== void 0 ? _c : undefined, className: "max-h-12 w-auto max-w-full" })));
    }
    return (React.createElement("a", { href: "/", className: "logo-icon daylight-logo", "aria-label": storeName }, storeName));
}
/* Keep comments OUTSIDE the object below: `export const layout` is read by
 * regex from the file text, and anything unexpected between the braces drops
 * the component from the scan with no error. The default placement is also not
 * the last word: `layouts.json` wins over it. */
export const layout = {
    areaId: 'headerMiddleLeft',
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
