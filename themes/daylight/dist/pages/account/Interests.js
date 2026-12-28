import { useAppDispatch } from '@components/common/context/app.js';
import { Image } from '@components/common/Image.js';
import { toast } from '@components/common/ui/Sonner.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { Modal } from '../../components/imara/Modal.js';
const TABS = [
    { key: 'all', title: 'All' },
    { key: 'occasion', title: 'Occasions' },
    { key: 'fabric', title: 'Fabrics' },
    { key: 'length', title: 'Lengths' }
];
function Picker({ all, chosen, onClose, onSaved }) {
    const [tab, setTab] = useState('all');
    const [codes, setCodes] = useState(chosen);
    const [busy, setBusy] = useState(false);
    const changed = codes.length !== chosen.length || codes.some((c) => !chosen.includes(c));
    const toggle = (code) => setCodes((list) => (list.includes(code) ? list.filter((c) => c !== code) : [...list, code]));
    const save = async () => {
        setBusy(true);
        try {
            const res = await fetch('/api/customers/me/interests', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ codes })
            });
            if (!res.ok)
                throw new Error(String(res.status));
            toast.success(_('Your interests have been saved'));
            onSaved(codes);
        }
        catch (_a) {
            toast.error(_('Something went wrong. Please try again.'));
            setBusy(false);
        }
    };
    return (React.createElement(Modal, { title: _('Select your interests'), onClose: onClose },
        React.createElement("div", { className: "imara-tabs", role: "group", "aria-label": _('Interests') }, TABS.map((t) => (React.createElement("button", { key: t.key, type: "button", className: `imara-tabs__tab${tab === t.key ? ' is-active' : ''}`, "aria-pressed": tab === t.key, onClick: () => setTab(t.key) }, _(t.title))))),
        React.createElement("ul", { className: "imara-pick" }, all
            .filter((i) => tab === 'all' || i.group === tab)
            .map((i) => (React.createElement("li", { key: i.code },
            React.createElement("label", { className: "imara-pick__row" },
                React.createElement("span", { className: "imara-pick__photo" }, i.image && React.createElement(Image, { src: i.image, alt: "", width: 112, height: 112, sizes: "56px" })),
                React.createElement("span", { className: "imara-pick__name" }, _(i.name)),
                React.createElement("input", { type: "checkbox", checked: codes.includes(i.code), onChange: () => toggle(i.code) })))))),
        React.createElement("div", { className: "imara-modal__foot" },
            React.createElement("button", { type: "button", className: "imara-round imara-round--line", onClick: onClose }, _('Cancel')),
            React.createElement("button", { type: "button", className: "imara-round", onClick: save, disabled: !changed || busy }, _('Save')))));
}
export default function Interests({ allInterests = [], me }) {
    const [open, setOpen] = useState(false);
    const { fetchPageData } = useAppDispatch();
    /* What was just saved here, until the next page load. */
    const [saved, setSaved] = useState(null);
    const mine = saved ? allInterests.filter((i) => saved.includes(i.code)) : (me === null || me === void 0 ? void 0 : me.interests) || [];
    const onSaved = (codes) => {
        setSaved(codes);
        setOpen(false);
        const url = new URL(window.location.href);
        url.searchParams.set('ajax', 'true');
        /* If this fails the choice is still saved; only the suggestions stay as they were. */
        fetchPageData(url.toString()).catch(() => undefined);
    };
    return (React.createElement("section", { className: "imara-card", id: "interests" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Interests')),
            mine.length > 0 && (React.createElement("button", { type: "button", className: "imara-card__link", onClick: () => setOpen(true) }, _('Edit')))),
        React.createElement("p", { className: "imara-card__lede" }, _('Tell us what you like to wear and we will suggest pieces to match.')),
        React.createElement("ul", { className: "imara-interests" },
            mine.map((i) => (React.createElement("li", { key: i.code, className: "imara-interest" },
                React.createElement("span", { className: "imara-interest__photo" }, i.image && React.createElement(Image, { src: i.image, alt: "", width: 320, height: 400, sizes: "160px" })),
                React.createElement("span", { className: "imara-interest__name" }, _(i.name))))),
            React.createElement("li", null,
                React.createElement("button", { type: "button", className: "imara-interest imara-interest--add", onClick: () => setOpen(true) },
                    React.createElement("span", { className: "imara-interest__photo" },
                        React.createElement(Plus, { "aria-hidden": "true" })),
                    React.createElement("span", { className: "imara-interest__name" }, _('Add interests'))))),
        open && (React.createElement(Picker, { all: allInterests, chosen: mine.map((i) => i.code), onClose: () => setOpen(false), onSaved: onSaved }))));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 5
};
export const query = `
  query Query {
    allInterests: interests {
      code
      name
      group
      image
    }
    me: currentCustomer {
      interests {
        code
        name
        group
        image
      }
    }
  }
`;
