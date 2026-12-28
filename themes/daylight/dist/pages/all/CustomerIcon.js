import { useCustomer, useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { signOut } from '../../components/imara/signOut.js';
/**
 * Header person icon (overrides core). Guests: a link to sign in. Signed in:
 * opens the account menu. A click outside, Esc or leaving with Tab closes it.
 */
export default function CustomerIcon({ accountUrl, loginUrl }) {
    const { customer } = useCustomer();
    const { logout } = useCustomerDispatch();
    const [open, setOpen] = useState(false);
    const box = useRef(null);
    const trigger = useRef(null);
    useEffect(() => {
        if (!open)
            return undefined;
        const away = (e) => {
            var _a;
            if (!((_a = box.current) === null || _a === void 0 ? void 0 : _a.contains(e.target)))
                setOpen(false);
        };
        const onKey = (e) => {
            var _a;
            if (e.key === 'Escape') {
                setOpen(false);
                (_a = trigger.current) === null || _a === void 0 ? void 0 : _a.focus();
            }
        };
        document.addEventListener('pointerdown', away);
        document.addEventListener('focusin', away);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', away);
            document.removeEventListener('focusin', away);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);
    if (!customer) {
        return (React.createElement("div", { className: "customer-icon" },
            React.createElement("a", { href: loginUrl, "aria-label": _('Sign in'), title: _('Sign in') },
                React.createElement(User, { "aria-hidden": "true" }))));
    }
    return (React.createElement("div", { className: "customer-icon imara-menu", ref: box },
        React.createElement("button", { type: "button", ref: trigger, className: "imara-menu__trigger", "aria-label": _('Account'), "aria-expanded": open, "aria-controls": "imara-account-menu", onClick: () => setOpen((o) => !o) },
            React.createElement(User, { "aria-hidden": "true" })),
        open && (React.createElement("nav", { className: "imara-menu__panel", id: "imara-account-menu", "aria-label": _('Account') },
            React.createElement("p", { className: "imara-menu__title" }, _('Account')),
            React.createElement("p", { className: "imara-menu__who" }, customer.fullName),
            React.createElement("a", { href: accountUrl }, _('Profile')),
            React.createElement("a", { href: "/account/orders" }, _('Orders')),
            React.createElement("a", { href: "/account/favorites" }, _('Favorites')),
            React.createElement("a", { href: "/account/settings" }, _('Account settings')),
            React.createElement("button", { type: "button", onClick: () => signOut(logout) }, _('Sign out'))))));
}
export const layout = {
    areaId: 'headerMiddleRight',
    sortOrder: 10
};
export const query = `
  query Query {
    accountUrl: url(routeId: "account")
    loginUrl: url(routeId: "login")
  }
`;
