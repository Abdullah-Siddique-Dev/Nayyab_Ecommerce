import { useAppState } from '@components/common/context/app.js';
import { useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart, LogOut, Package, Settings, UserRound } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { signOut } from '../../components/imara/signOut.js';
/**
 * Imara account menu (overrides core): side menu on desktop, scrolling tabs
 * on phones. Sign out lives here.
 */
export default function AccountNav() {
    var _a, _b, _c, _d;
    const routeId = (_d = (_c = (_b = (_a = useAppState()) === null || _a === void 0 ? void 0 : _a.config) === null || _b === void 0 ? void 0 : _b.pageMeta) === null || _c === void 0 ? void 0 : _c.route) === null || _d === void 0 ? void 0 : _d.id;
    const { logout } = useCustomerDispatch();
    const onOrders = routeId === 'orderList';
    const onFavorites = routeId === 'favorites';
    const onSettings = routeId === 'accountSettings';
    /* Phones: the menu is a scrolling row; bring the open page's tab into view. */
    const nav = useRef(null);
    useEffect(() => {
        const row = nav.current;
        const active = row === null || row === void 0 ? void 0 : row.querySelector('.is-active');
        if (!row || !active)
            return;
        const a = active.getBoundingClientRect();
        const b = row.getBoundingClientRect();
        row.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2);
    }, [routeId]);
    const item = (href, label, Icon, active) => (React.createElement("a", { href: href, className: `imara-acc-nav__item${active ? ' is-active' : ''}`, "aria-current": active ? 'page' : undefined },
        React.createElement(Icon, { "aria-hidden": "true" }),
        React.createElement("span", null, label)));
    return (React.createElement("nav", { ref: nav, className: "imara-acc-nav", "aria-label": _('Account') },
        item('/account', _('Profile'), UserRound, !onOrders && !onFavorites && !onSettings),
        item('/account/orders', _('Orders'), Package, onOrders),
        item('/account/favorites', _('Favorites'), Heart, onFavorites),
        item('/account/settings', _('Account settings'), Settings, onSettings),
        React.createElement("button", { type: "button", className: "imara-acc-nav__item imara-acc-nav__out", onClick: () => signOut(logout) },
            React.createElement(LogOut, { "aria-hidden": "true" }),
            React.createElement("span", null, _('Sign out')))));
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 20
};
