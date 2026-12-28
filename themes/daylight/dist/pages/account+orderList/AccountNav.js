import { useAppState } from '@components/common/context/app.js';
import { toast } from '@components/common/ui/Sonner.js';
import { useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart, LayoutDashboard, LogOut, MapPin, Package, UserRound } from 'lucide-react';
import React from 'react';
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
    const signOut = async () => {
        try {
            await logout();
            window.location.href = '/';
        }
        catch (e) {
            toast.error((e === null || e === void 0 ? void 0 : e.message) || _('Logout failed'));
        }
    };
    const item = (href, label, Icon, active) => (React.createElement("a", { href: href, className: `imara-acc-nav__item${active ? ' is-active' : ''}`, "aria-current": active ? 'page' : undefined },
        React.createElement(Icon, { "aria-hidden": "true" }),
        React.createElement("span", null, label)));
    return (React.createElement("nav", { className: "imara-acc-nav", "aria-label": _('Account') },
        item('/account', _('Overview'), LayoutDashboard, !onOrders && !onFavorites),
        item('/account/orders', _('Orders'), Package, onOrders),
        item('/account/favorites', _('Favorites'), Heart, onFavorites),
        item('/account#addresses', _('Addresses'), MapPin, false),
        item('/account#profile', _('Profile'), UserRound, false),
        React.createElement("button", { type: "button", className: "imara-acc-nav__item imara-acc-nav__out", onClick: signOut },
            React.createElement(LogOut, { "aria-hidden": "true" }),
            React.createElement("span", null, _('Sign out')))));
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 20
};
