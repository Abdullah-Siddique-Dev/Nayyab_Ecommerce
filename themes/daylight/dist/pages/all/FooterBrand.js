import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';
export default function FooterBrand({ setting }) {
    const storeName = (setting === null || setting === void 0 ? void 0 : setting.storeName) || '';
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
