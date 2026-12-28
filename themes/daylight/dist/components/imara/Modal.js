import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { X } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
/**
 * Centred dialog on an ink veil. Drawn on <body>, because the sticky header's
 * backdrop filter would trap a fixed element. Esc, the veil and the X close it;
 * Tab stays inside; focus goes back to where it was.
 */
export function Modal({ title, onClose, children }) {
    const sheet = useRef(null);
    const close = useRef(onClose);
    close.current = onClose;
    useEffect(() => {
        var _a;
        const before = document.activeElement;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        (_a = sheet.current) === null || _a === void 0 ? void 0 : _a.focus();
        const onKey = (e) => {
            if (e.key === 'Escape')
                close.current();
            if (e.key !== 'Tab' || !sheet.current)
                return;
            const stops = sheet.current.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href]');
            const first = stops[0];
            const last = stops[stops.length - 1];
            if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet.current)) {
                e.preventDefault();
                last === null || last === void 0 ? void 0 : last.focus();
            }
            else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first === null || first === void 0 ? void 0 : first.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            var _a;
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
            (_a = before === null || before === void 0 ? void 0 : before.focus) === null || _a === void 0 ? void 0 : _a.call(before);
        };
    }, []);
    return createPortal(React.createElement("div", { className: "imara-modal", role: "presentation", onClick: () => close.current() },
        React.createElement("div", { className: "imara-modal__sheet", role: "dialog", "aria-modal": "true", "aria-label": title, tabIndex: -1, ref: sheet, onClick: (e) => e.stopPropagation() },
            React.createElement("div", { className: "imara-modal__head" },
                React.createElement("h2", { className: "imara-modal__title" }, title),
                React.createElement("button", { type: "button", className: "imara-modal__close", onClick: onClose, "aria-label": _('Close') },
                    React.createElement(X, { "aria-hidden": "true" }))),
            children)), document.body);
}
