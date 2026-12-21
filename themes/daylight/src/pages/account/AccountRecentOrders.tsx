import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { OrderCard, OrdersEmpty } from '../../components/imara/OrderCard.js';

/** Imara overview: the three most recent orders as cards (overrides core). */
export default function AccountRecentOrders() {
  const { customer } = useCustomer() as { customer?: any };
  const orders = customer?.orders || [];
  return (
    <section className="imara-card" id="orders">
      <div className="imara-card__head">
        <h2 className="imara-card__title">{_('Recent orders')}</h2>
        {orders.length > 0 && (
          <a className="imara-card__link" href="/account/orders">
            {_('View all')} <span aria-hidden="true">&rarr;</span>
          </a>
        )}
      </div>
      {orders.length === 0 ? (
        <OrdersEmpty />
      ) : (
        <div className="imara-orders">
          {orders.slice(0, 3).map((o: any) => (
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
