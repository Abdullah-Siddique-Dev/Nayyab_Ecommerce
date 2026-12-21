import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { OrderCard, OrdersEmpty } from '../../components/imara/OrderCard.js';

/** Imara order list: every order as a card (overrides core). */
export default function CustomerOrders() {
  const { customer } = useCustomer() as { customer?: any };
  const orders = customer?.orders || [];
  return (
    <section className="imara-card">
      <div className="imara-card__head">
        <h2 className="imara-card__title">{_('Orders')}</h2>
        {orders.length > 0 && <span className="imara-card__count">{orders.length}</span>}
      </div>
      {orders.length === 0 ? (
        <OrdersEmpty />
      ) : (
        <div className="imara-orders">
          {orders.map((o: any) => (
            <OrderCard order={o} key={o.orderId} />
          ))}
        </div>
      )}
    </section>
  );
}

export const layout = {
  areaId: 'accountPageContent',
  sortOrder: 10
};
