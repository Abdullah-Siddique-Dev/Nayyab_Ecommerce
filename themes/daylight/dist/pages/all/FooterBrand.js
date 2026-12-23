import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';
/* Imara is the only brand. Core falls back to "EverShop Store" / "An Amazing
 * EverShop Store" when no name is saved; any name still mentioning EverShop
 * is treated as unset. */
const BRAND = 'Imara';
export default function FooterBrand({ setting }) {
    var _a;
    const saved = (_a = setting === null || setting === void 0 ? void 0 : setting.storeName) === null || _a === void 0 ? void 0 : _a.trim();
    const storeName = saved && !/evershop/i.test(saved) ? saved : BRAND;
    return (React.createElement("div", { className: "daylight-footer-brand page-width" },
        React.createElement(Metafield, { owner: "shop", namespace: "daylight", fieldKey: "footer_tagline", entity: setting, render: (value) => (React.createElement("p", { className: "daylight-footer-brand__tagline" }, String(value))) }),
        React.createElement("a", { href: "/", className: "daylight-footer-brand__name", "aria-label": storeName },
            React.createElement("svg", { viewBox: "0 0 1000 205", preserveAspectRatio: "xMidYMax meet", "aria-hidden": "true", focusable: "false" },
                React.createElement("defs", null,
                    React.createElement("linearGradient", { id: "daylight-wordmark-fade", x1: "0", y1: "0", x2: "0", y2: "1" },
                        React.createElement("stop", { offset: "0", stopColor: "#ece4d6", stopOpacity: "0.9" }),
                        React.createElement("stop", { offset: "0.55", stopColor: "#ece4d6", stopOpacity: "0.45" }),
                        React.createElement("stop", { offset: "1", stopColor: "#ece4d6", stopOpacity: "0.04" }))),
                React.createElement("text", { x: "500", y: "205", textAnchor: "middle", textLength: "996", lengthAdjust: "spacing", fill: "url(#daylight-wordmark-fade)" }, storeName.toUpperCase())))));
}
/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
    areaId: 'footerBottom',
    sortOrder: 20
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
