import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';
/* Core returns this string when no store name is saved; treat it as unset. */
const CORE_DEFAULT_NAME = 'An Amazing EverShop Store';
const BRAND = 'Imara';
export default function FooterBrand({ setting }) {
    var _a;
    const saved = (_a = setting === null || setting === void 0 ? void 0 : setting.storeName) === null || _a === void 0 ? void 0 : _a.trim();
    const storeName = saved && saved !== CORE_DEFAULT_NAME ? saved : BRAND;
    return (React.createElement("div", { className: "daylight-footer-brand page-width" },
        React.createElement("a", { href: "/", className: "daylight-footer-brand__name" }, storeName),
        React.createElement(Metafield, { owner: "shop", namespace: "daylight", fieldKey: "footer_tagline", entity: setting, render: (value) => (React.createElement("p", { className: "daylight-footer-brand__tagline" }, String(value))) }),
        React.createElement("span", { className: "daylight-footer-brand__rule", "aria-hidden": "true" })));
}
/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
    areaId: 'footerTop',
    sortOrder: 10
};
export const query = `
  query Query {
    setting {
      storeName
      metafields(namespace: "daylight") {
        namespace
        key
        type
        value
      }
    }
  }
`;
