import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Imara account header (overrides core): initials, greeting with the customer's
 * first name, member-since date, and three figures: orders, saved addresses and the
 * latest order's delivery status.
 */
export default function AccountHeader() {
  const { customer } = useCustomer() as { customer?: any };
  const names = (customer?.fullName || '').trim().split(/\s+/).filter(Boolean);
  const first = names[0];
  /* First letters of the first and last name. */
  const initials = [names[0], names.length > 1 ? names[names.length - 1] : '']
    .map((n) => Array.from(n || '')[0] || '')
    .join('')
    .toUpperCase();
  const orders = customer?.orders || [];
  const addresses = customer?.addresses || [];
  const latest = orders[0];
  const latestStatus = latest?.shipmentStatus?.name || latest?.status?.name;
  return (
    <header className="imara-acc-head">
      <div className="imara-acc-head__who">
        {initials && <span className="imara-acc-head__avatar" aria-hidden="true">{initials}</span>}
        <div className="imara-acc-head__intro">
        <p className="imara-acc-head__eyebrow">{_('My account')}</p>
        <h1 className="imara-acc-head__title">
          {first ? _('Welcome back, ${name}', { name: first }) : _('Welcome back')}
        </h1>
        {customer?.createdAt?.text && (
          <p className="imara-acc-head__since">
            {_('Member since ${date}', { date: customer.createdAt.text })}
            {customer?.email && <> · {customer.email}</>}
          </p>
        )}
        </div>
      </div>
      <dl className="imara-acc-head__stats">
        <div>
          <dt>{_('Orders')}</dt>
          <dd>{orders.length}</dd>
        </div>
        <div>
          <dt>{_('Addresses')}</dt>
          <dd>{addresses.length}</dd>
        </div>
        <div>
          <dt>{_('Latest order')}</dt>
          <dd className="imara-acc-head__status">{latestStatus || _('None yet')}</dd>
        </div>
      </dl>
    </header>
  );
}

export const layout = {
  areaId: 'accountPageHeader',
  sortOrder: 10
};
