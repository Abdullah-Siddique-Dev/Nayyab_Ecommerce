import Area from '@components/common/Area.js';
import { toast } from '@components/common/ui/Sonner.js';
import { useCustomer, useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { MyAddresses } from '@components/frontStore/customer/MyAddresses.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { KeyRound, MapPin, UserRound } from 'lucide-react';
import React, { useEffect, useState } from 'react';
/**
 * Account settings: details, password and delivery addresses, one panel at a
 * time. The open panel is in the address (#password), so it can be linked to.
 * Save buttons stay off until something changed.
 */
const PANELS = [
    { key: 'details', title: 'Account details', Icon: UserRound },
    { key: 'password', title: 'Password', Icon: KeyRound },
    { key: 'addresses', title: 'Delivery addresses', Icon: MapPin }
];
function Field({ label, hint, ...input }) {
    return (React.createElement("label", { className: "imara-field" },
        React.createElement("span", { className: "imara-field__label" }, label),
        React.createElement("input", { className: "imara-field__input", required: true, ...input }),
        hint && React.createElement("span", { className: "imara-field__hint" }, hint)));
}
function Details() {
    const { customer } = useCustomer();
    const { updateProfile } = useCustomerDispatch();
    const [name, setName] = useState((customer === null || customer === void 0 ? void 0 : customer.fullName) || '');
    const [email, setEmail] = useState((customer === null || customer === void 0 ? void 0 : customer.email) || '');
    const [busy, setBusy] = useState(false);
    const changed = name.trim() !== ((customer === null || customer === void 0 ? void 0 : customer.fullName) || '') || email.trim() !== ((customer === null || customer === void 0 ? void 0 : customer.email) || '');
    const submit = async (e) => {
        e.preventDefault();
        if (!name.trim())
            return;
        setBusy(true);
        try {
            await updateProfile({ full_name: name.trim(), email: email.trim() });
            toast.success(_('Your profile has been updated'));
        }
        catch (err) {
            toast.error(_((err === null || err === void 0 ? void 0 : err.message) || 'Something went wrong. Please try again.'));
        }
        finally {
            setBusy(false);
        }
    };
    return (React.createElement("form", { className: "imara-form", onSubmit: submit },
        React.createElement(Field, { label: _('Full Name'), name: "full_name", autoComplete: "name", value: name, onChange: (e) => setName(e.target.value) }),
        React.createElement(Field, { label: _('Email'), name: "email", type: "email", autoComplete: "email", dir: "ltr", value: email, onChange: (e) => setEmail(e.target.value), hint: _('You sign in with this address.') }),
        React.createElement("button", { type: "submit", className: "imara-round", disabled: !changed || !name.trim() || busy }, _('Save'))));
}
const EMPTY = { current: '', next: '', again: '' };
function Password() {
    const [v, setV] = useState(EMPTY);
    const [busy, setBusy] = useState(false);
    const set = (key) => (e) => setV({ ...v, [key]: e.target.value });
    const submit = async (e) => {
        var _a;
        e.preventDefault();
        if (v.next !== v.again) {
            toast.error(_('The two new passwords do not match'));
            return;
        }
        setBusy(true);
        try {
            const res = await fetch('/api/customers/me/password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ current_password: v.current, new_password: v.next })
            });
            const json = await res.json();
            if (!res.ok)
                throw new Error((_a = json === null || json === void 0 ? void 0 : json.error) === null || _a === void 0 ? void 0 : _a.message);
            setV(EMPTY);
            toast.success(_('Your password has been changed'));
        }
        catch (err) {
            toast.error(_((err === null || err === void 0 ? void 0 : err.message) || 'Something went wrong. Please try again.'));
        }
        finally {
            setBusy(false);
        }
    };
    return (React.createElement("form", { className: "imara-form", onSubmit: submit },
        React.createElement(Field, { label: _('Current password'), type: "password", autoComplete: "current-password", value: v.current, onChange: set('current') }),
        React.createElement(Field, { label: _('New password'), type: "password", autoComplete: "new-password", minLength: 6, value: v.next, onChange: set('next'), hint: _('At least 6 characters.') }),
        React.createElement(Field, { label: _('New password again'), type: "password", autoComplete: "new-password", minLength: 6, value: v.again, onChange: set('again') }),
        React.createElement("button", { type: "submit", className: "imara-round", disabled: !v.current || !v.next || !v.again || busy }, _('Save'))));
}
export default function SettingsPanels() {
    const [panel, setPanel] = useState('details');
    useEffect(() => {
        const read = () => {
            const key = window.location.hash.slice(1);
            setPanel(PANELS.some((p) => p.key === key) ? key : 'details');
        };
        read();
        window.addEventListener('hashchange', read);
        return () => window.removeEventListener('hashchange', read);
    }, []);
    const open = (key) => {
        window.history.replaceState(window.history.state, '', `#${key}`);
        setPanel(key);
    };
    const current = PANELS.find((p) => p.key === panel) || PANELS[0];
    return (React.createElement("section", { className: "imara-card" },
        React.createElement("div", { className: "imara-tabs", role: "group", "aria-label": _('Account settings') }, PANELS.map(({ key, title, Icon }) => (React.createElement("button", { key: key, type: "button", className: `imara-tabs__tab${panel === key ? ' is-active' : ''}`, "aria-pressed": panel === key, onClick: () => open(key) },
            React.createElement(Icon, { "aria-hidden": "true" }),
            _(title))))),
        React.createElement("h2", { className: "imara-card__title imara-settings__title" }, _(current.title)),
        panel === 'details' && React.createElement(Details, null),
        panel === 'password' && React.createElement(Password, null),
        panel === 'addresses' && (React.createElement(React.Fragment, null,
            React.createElement(MyAddresses, null),
            React.createElement(Area, { id: "accountPageAddressBook", noOuter: true })))));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 10
};
