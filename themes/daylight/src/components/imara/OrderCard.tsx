import { Image } from '@components/common/Image.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Imara order card, shared by the account overview and the order list.
 * Up to three item thumbnails (+N for the rest), order number, date, piece
 * count, total, and the order / delivery status as coloured badges.
 */
export interface AccountOrder {
  orderId: number | string;
  uuid: string;
  orderNumber: string;
  createdAt?: { text?: string | null } | null;
  grandTotal?: { text?: string | null } | null;
  status?: { name?: string | null; badge?: string | null } | null;
  shipmentStatus?: { name?: string | null; badge?: string | null } | null;
  items?: { orderItemId?: number | string; productName?: string | null; thumbnail?: string | null; qty?: number | null }[] | null;
}

const badgeClass = (badge?: string | null) =>
  `imara-badge imara-badge--${['success', 'warning', 'destructive', 'outline'].includes(badge || '') ? badge : 'default'}`;

export function OrderCard({ order }: { order: AccountOrder }) {
  const items = order.items || [];
  const pieces = items.reduce((n, i) => n + (Number(i.qty) || 0), 0);
  const shown = items.slice(0, 3);
  const more = items.length - shown.length;
  return (
    <a className="imara-order" href={`/account/orders/${order.uuid}`}>
      <span className="imara-order__thumbs" aria-hidden="true">
        {shown.map((it, i) => (
          <span className="imara-order__thumb" key={it.orderItemId || i}>
            {it.thumbnail ? (
              <Image src={it.thumbnail} alt="" width={120} height={150} sizes="60px" />
            ) : (
              <span className="imara-order__thumb-empty" />
            )}
          </span>
        ))}
        {more > 0 && <span className="imara-order__more">+{more}</span>}
        {items.length > 1 && <span className="imara-order__more imara-order__more--phone">+{items.length - 1}</span>}
      </span>
      <span className="imara-order__main">
        <span className="imara-order__number">{_('Order #${orderNumber}', { orderNumber: order.orderNumber })}</span>
        <span className="imara-order__meta">
          {order.createdAt?.text}
          {pieces > 0 && <> · {pieces === 1 ? _('1 piece') : _('${count} pieces', { count: String(pieces) })}</>}
        </span>
        <span className="imara-order__badges">
          {order.status?.name && <span className={badgeClass(order.status.badge)}>{order.status.name}</span>}
          {order.shipmentStatus?.name && (
            <span className={badgeClass(order.shipmentStatus.badge)}>{order.shipmentStatus.name}</span>
          )}
        </span>
      </span>
      <span className="imara-order__end">
        <span className="imara-order__total">{order.grandTotal?.text}</span>
        <span className="imara-order__view">
          {_('View')} <span aria-hidden="true">&rarr;</span>
        </span>
      </span>
    </a>
  );
}

export function OrdersEmpty() {
  return (
    <div className="imara-empty">
      <p className="imara-empty__title">{_('No orders yet')}</p>
      <p className="imara-empty__text">{_('When you place an order, it will appear here with its delivery status.')}</p>
      <a className="imara-btn" href="/products">
        {_('Start shopping')} <span aria-hidden="true">&rarr;</span>
      </a>
    </div>
  );
}
