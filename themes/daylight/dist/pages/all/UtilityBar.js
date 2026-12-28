import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React, { useEffect } from 'react';
/**
 * Slim utility row above the main header (desktop only): service promise on
 * the left, Help / Size guide / Join us / Sign in on the right. The header is
 * sticky with a negative top equal to this row's height, so this row scrolls
 * away and the main row stays. It also marks the header `is-scrolled` once the
 * page moves, which folds the announcement strip under the menu (CSS).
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
export default function UtilityBar() {
    const customer = useCustomerSafe();
    useEffect(() => {
        const header = document.querySelector('.header');
        if (!header)
            return undefined;
        let ticking = false;
        const update = () => {
            ticking = false;
            header.classList.toggle('is-scrolled', window.scrollY > 48);
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    const first = (customer === null || customer === void 0 ? void 0 : customer.fullName) ? String(customer.fullName).split(' ')[0] : '';
    return (React.createElement("div", { className: "imara-utility" },
        React.createElement("div", { className: "imara-utility__inner page-width" },
            React.createElement("p", { className: "imara-utility__note" }, _('Cash on delivery across Pakistan')),
            React.createElement("nav", { className: "imara-utility__links", "aria-label": _('Help and account') },
                React.createElement("a", { href: "/contact" }, _('Help')),
                React.createElement("a", { href: "/size-guide" }, _('Size guide')),
                customer ? (React.createElement("a", { href: "/account" }, _('Hi, ${name}', { name: first || _('Account') }))) : (React.createElement(React.Fragment, null,
                    React.createElement("a", { href: "/account/register" }, _('Join us')),
                    React.createElement("a", { href: "/account/login" }, _('Sign in'))))))));
}
export const layout = {
    areaId: 'headerTop',
    sortOrder: 1
};
