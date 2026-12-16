import { Metafield } from '@components/common/metafield/index.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
function Row({ title, children }) {
    return /*#__PURE__*/ React.createElement("details", {
        className: "daylight-policy"
    }, /*#__PURE__*/ React.createElement("summary", {
        className: "daylight-policy__title"
    }, title), /*#__PURE__*/ React.createElement("div", {
        className: "daylight-policy__body"
    }, children));
}
export default function ProductPolicies({ setting }) {
    return /*#__PURE__*/ React.createElement("div", {
        className: "daylight-policies"
    }, /*#__PURE__*/ React.createElement(Metafield, {
        owner: "shop",
        namespace: "daylight",
        fieldKey: "returns",
        entity: setting,
        render: (value)=>/*#__PURE__*/ React.createElement(Row, {
                title: _('Returns')
            }, /*#__PURE__*/ React.createElement("p", null, String(value)))
    }), /*#__PURE__*/ React.createElement(Metafield, {
        owner: "shop",
        namespace: "daylight",
        fieldKey: "shipping",
        entity: setting,
        render: (value)=>/*#__PURE__*/ React.createElement(Row, {
                title: _('Shipping')
            }, /*#__PURE__*/ React.createElement("p", null, String(value)))
    }));
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
    areaId: 'productPageMiddleRight',
    sortOrder: 40
};
export const query = `
  query Query {
    setting {
      metafields(namespace: "daylight") {
        namespace
        key
        type
        value
      }
    }
  }
`;
