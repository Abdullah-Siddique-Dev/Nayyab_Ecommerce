import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { OrderCard, OrdersEmpty } from '../../components/imara/OrderCard.js';
/** Imara order list: every order as a card (overrides core). */
export default function CustomerOrders() {
    const { customer } = useCustomer();
    const orders = (customer === null || customer === void 0 ? void 0 : customer.orders) || [];
    return (React.createElement("section", { className: "imara-card" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Orders')),
            orders.length > 0 && React.createElement("span", { className: "imara-card__count" }, orders.length)),
        orders.length === 0 ? (React.createElement(OrdersEmpty, null)) : (React.createElement("div", { className: "imara-orders" }, orders.map((o) => (React.createElement(OrderCard, { order: o, key: o.orderId })))))));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 10
};
