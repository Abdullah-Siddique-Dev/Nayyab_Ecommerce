import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { OrderCard, OrdersEmpty } from '../../components/imara/OrderCard.js';
/** Imara overview: the three most recent orders as cards (overrides core). */
export default function AccountRecentOrders() {
    const { customer } = useCustomer();
    const orders = (customer === null || customer === void 0 ? void 0 : customer.orders) || [];
    return (React.createElement("section", { className: "imara-card", id: "orders" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Recent orders')),
            orders.length > 0 && (React.createElement("a", { className: "imara-card__link", href: "/account/orders" },
                _('View all'),
                " ",
                React.createElement("span", { "aria-hidden": "true" }, "\u2192")))),
        orders.length === 0 ? (React.createElement(OrdersEmpty, null)) : (React.createElement("div", { className: "imara-orders" }, orders.slice(0, 3).map((o) => (React.createElement(OrderCard, { order: o, key: o.orderId })))))));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 10
};
