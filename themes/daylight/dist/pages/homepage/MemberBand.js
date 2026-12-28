import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/**
 * Homepage membership band. Guests: why to make an account, with Join us and
 * Sign in. Signed-in customers: a short welcome with links to favorites and
 * orders. Everything it promises already exists (favorites, order history).
 */
function useCustomerSafe() {
    var _a;
    try {
        return ((_a = useCustomer()) === null || _a === void 0 ? void 0 : _a.customer) || null;
    }
    catch (_b) {
        return null;
    }
}
export default function MemberBand() {
    const customer = useCustomerSafe();
    const first = (customer === null || customer === void 0 ? void 0 : customer.fullName) ? String(customer.fullName).split(' ')[0] : '';
    return (React.createElement("section", { className: "imara-member" },
        React.createElement("div", { className: "imara-member__inner" },
            React.createElement("p", { className: "imara-member__eyebrow" }, _('Imara membership')),
            customer ? (React.createElement(React.Fragment, null,
                React.createElement("h2", { className: "imara-member__title" }, first ? _('Welcome back, ${name}', { name: first }) : _('Welcome back')),
                React.createElement("p", { className: "imara-member__text" }, _('Your favorites and orders are one click away.')),
                React.createElement("div", { className: "imara-member__actions" },
                    React.createElement("a", { className: "imara-pill imara-pill--light", href: "/account/favorites" }, _('Your favorites')),
                    React.createElement("a", { className: "imara-pill imara-pill--ghost", href: "/account/orders" }, _('Your orders'))))) : (React.createElement(React.Fragment, null,
                React.createElement("h2", { className: "imara-member__title" }, _('Become an Imara member')),
                React.createElement("p", { className: "imara-member__text" }, _('Save the pieces you love, track every order and hear about new edits first. Free to join.')),
                React.createElement("div", { className: "imara-member__actions" },
                    React.createElement("a", { className: "imara-pill imara-pill--light", href: "/account/register" }, _('Join us')),
                    React.createElement("a", { className: "imara-pill imara-pill--ghost", href: "/account/login" }, _('Sign in'))))))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 45
};
