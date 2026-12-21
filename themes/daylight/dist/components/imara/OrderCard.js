import { Image } from '@components/common/Image.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
const badgeClass = (badge) => `imara-badge imara-badge--${['success', 'warning', 'destructive', 'outline'].includes(badge || '') ? badge : 'default'}`;
export function OrderCard({ order }) {
    var _a, _b, _c, _d;
    const items = order.items || [];
    const pieces = items.reduce((n, i) => n + (Number(i.qty) || 0), 0);
    const shown = items.slice(0, 3);
    const more = items.length - shown.length;
    return (React.createElement("a", { className: "imara-order", href: `/account/orders/${order.uuid}` },
        React.createElement("span", { className: "imara-order__thumbs", "aria-hidden": "true" },
            shown.map((it, i) => (React.createElement("span", { className: "imara-order__thumb", key: it.orderItemId || i }, it.thumbnail ? (React.createElement(Image, { src: it.thumbnail, alt: "", width: 120, height: 150, sizes: "60px" })) : (React.createElement("span", { className: "imara-order__thumb-empty" }))))),
            more > 0 && React.createElement("span", { className: "imara-order__more" },
                "+",
                more),
            items.length > 1 && React.createElement("span", { className: "imara-order__more imara-order__more--phone" },
                "+",
                items.length - 1)),
        React.createElement("span", { className: "imara-order__main" },
            React.createElement("span", { className: "imara-order__number" }, _('Order #${orderNumber}', { orderNumber: order.orderNumber })),
            React.createElement("span", { className: "imara-order__meta" },
                (_a = order.createdAt) === null || _a === void 0 ? void 0 :
                    _a.text,
                pieces > 0 && React.createElement(React.Fragment, null,
                    " \u00B7 ",
                    pieces === 1 ? _('1 piece') : _('${count} pieces', { count: String(pieces) }))),
            React.createElement("span", { className: "imara-order__badges" },
                ((_b = order.status) === null || _b === void 0 ? void 0 : _b.name) && React.createElement("span", { className: badgeClass(order.status.badge) }, order.status.name),
                ((_c = order.shipmentStatus) === null || _c === void 0 ? void 0 : _c.name) && (React.createElement("span", { className: badgeClass(order.shipmentStatus.badge) }, order.shipmentStatus.name)))),
        React.createElement("span", { className: "imara-order__end" },
            React.createElement("span", { className: "imara-order__total" }, (_d = order.grandTotal) === null || _d === void 0 ? void 0 : _d.text),
            React.createElement("span", { className: "imara-order__view" },
                _('View'),
                " ",
                React.createElement("span", { "aria-hidden": "true" }, "\u2192")))));
}
export function OrdersEmpty() {
    return (React.createElement("div", { className: "imara-empty" },
        React.createElement("p", { className: "imara-empty__title" }, _('No orders yet')),
        React.createElement("p", { className: "imara-empty__text" }, _('When you place an order, it will appear here with its delivery status.')),
        React.createElement("a", { className: "imara-btn", href: "/products" },
            _('Start shopping'),
            " ",
            React.createElement("span", { "aria-hidden": "true" }, "\u2192"))));
}
