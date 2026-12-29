import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
export default function AccountHeader({ me }) {
    const { customer } = useCustomer();
    const fullName = ((customer === null || customer === void 0 ? void 0 : customer.fullName) || '').trim();
    const names = fullName.split(/\s+/).filter(Boolean);
    /* First letters of the first and last name. */
    const initials = [names[0], names.length > 1 ? names[names.length - 1] : '']
        .map((n) => Array.from(n || '')[0] || '')
        .join('')
        .toUpperCase();
    const since = me === null || me === void 0 ? void 0 : me.memberSince;
    return (React.createElement("header", { className: "imara-acc-head" },
        initials && (React.createElement("span", { className: "imara-acc-head__avatar", "aria-hidden": "true" }, initials)),
        React.createElement("div", { className: "imara-acc-head__intro" },
            React.createElement("h1", { className: "imara-acc-head__title" }, fullName || _('My account')),
            since && (React.createElement("p", { className: "imara-acc-head__since" }, _('Imara member since ${date}', { date: since }))))));
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 10
};
export const query = `
  query Query {
    me: currentCustomer {
      memberSince
    }
  }
`;
