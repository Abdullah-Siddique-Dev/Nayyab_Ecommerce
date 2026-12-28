import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/**
 * Imara account header (overrides core): initials, greeting with the customer's
 * first name, member-since date, and three figures: orders, saved addresses and the
 * latest order's delivery status.
 */
export default function AccountHeader() {
    var _a, _b, _c;
    const { customer } = useCustomer();
    const names = ((customer === null || customer === void 0 ? void 0 : customer.fullName) || '').trim().split(/\s+/).filter(Boolean);
    const first = names[0];
    /* First letters of the first and last name. */
    const initials = [names[0], names.length > 1 ? names[names.length - 1] : '']
        .map((n) => Array.from(n || '')[0] || '')
        .join('')
        .toUpperCase();
    const orders = (customer === null || customer === void 0 ? void 0 : customer.orders) || [];
    const addresses = (customer === null || customer === void 0 ? void 0 : customer.addresses) || [];
    const latest = orders[0];
    const latestStatus = ((_a = latest === null || latest === void 0 ? void 0 : latest.shipmentStatus) === null || _a === void 0 ? void 0 : _a.name) || ((_b = latest === null || latest === void 0 ? void 0 : latest.status) === null || _b === void 0 ? void 0 : _b.name);
    return (React.createElement("header", { className: "imara-acc-head" },
        React.createElement("div", { className: "imara-acc-head__who" },
            initials && React.createElement("span", { className: "imara-acc-head__avatar", "aria-hidden": "true" }, initials),
            React.createElement("div", { className: "imara-acc-head__intro" },
                React.createElement("p", { className: "imara-acc-head__eyebrow" }, _('My account')),
                React.createElement("h1", { className: "imara-acc-head__title" }, first ? _('Welcome back, ${name}', { name: first }) : _('Welcome back')),
                ((_c = customer === null || customer === void 0 ? void 0 : customer.createdAt) === null || _c === void 0 ? void 0 : _c.text) && (React.createElement("p", { className: "imara-acc-head__since" },
                    _('Member since ${date}', { date: customer.createdAt.text }),
                    (customer === null || customer === void 0 ? void 0 : customer.email) && React.createElement(React.Fragment, null,
                        " \u00B7 ",
                        customer.email))))),
        React.createElement("dl", { className: "imara-acc-head__stats" },
            React.createElement("div", null,
                React.createElement("dt", null, _('Orders')),
                React.createElement("dd", null, orders.length)),
            React.createElement("div", null,
                React.createElement("dt", null, _('Addresses')),
                React.createElement("dd", null, addresses.length)),
            React.createElement("div", null,
                React.createElement("dt", null, _('Latest order')),
                React.createElement("dd", { className: "imara-acc-head__status" }, latestStatus || _('None yet'))))));
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 10
};
