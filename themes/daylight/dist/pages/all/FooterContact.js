import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
export default function FooterContact({ setting }) {
    const s = setting ?? {};
    const place = [
        s.storeCity,
        [
            s.storeProvince,
            s.storePostalCode
        ].filter(Boolean).join(' ')
    ].filter(Boolean).join(', ');
    const lines = [
        s.storeAddress,
        place
    ].filter((line)=>Boolean(line));
    if (!s.storeEmail && !s.storePhoneNumber && lines.length === 0) {
        return null;
    }
    return /*#__PURE__*/ React.createElement("address", {
        className: "daylight-footer-contact"
    }, s.storeEmail && /*#__PURE__*/ React.createElement("a", {
        href: `mailto:${s.storeEmail}`
    }, s.storeEmail), lines.map((line)=>/*#__PURE__*/ React.createElement("span", {
            key: line
        }, line)), s.storePhoneNumber && /*#__PURE__*/ React.createElement("a", {
        href: `tel:${s.storePhoneNumber.replace(/[^+\d]/g, '')}`
    }, _('Tel'), ": ", s.storePhoneNumber));
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
    areaId: 'footerMiddleRight',
    sortOrder: 10
};
export const query = `
  query Query {
    setting {
      storeEmail
      storePhoneNumber
      storeAddress
      storeCity
      storeProvince
      storePostalCode
    }
  }
`;
