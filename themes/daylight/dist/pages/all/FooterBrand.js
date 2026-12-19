import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';
export default function FooterBrand({ setting }) {
    const storeName = setting?.storeName || '';
    return /*#__PURE__*/ React.createElement("div", {
        className: "daylight-footer-brand page-width"
    }, /*#__PURE__*/ React.createElement("a", {
        href: "/",
        className: "daylight-footer-brand__name"
    }, storeName), /*#__PURE__*/ React.createElement(Metafield, {
        owner: "shop",
        namespace: "daylight",
        fieldKey: "footer_tagline",
        entity: setting,
        render: (value)=>/*#__PURE__*/ React.createElement("p", {
                className: "daylight-footer-brand__tagline"
            }, String(value))
    }), /*#__PURE__*/ React.createElement("span", {
        className: "daylight-footer-brand__rule",
        "aria-hidden": "true"
    }));
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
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
