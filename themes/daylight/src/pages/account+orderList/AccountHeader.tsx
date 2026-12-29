import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Imara account header (overrides core): initials, full name, and the month
 * the customer joined, written in the page's language by the server.
 */
export interface AccountHeaderProps {
  me?: { memberSince?: string | null } | null;
}

export default function AccountHeader({ me }: AccountHeaderProps) {
  const { customer } = useCustomer() as { customer?: any };
  const fullName = (customer?.fullName || '').trim();
  const names = fullName.split(/\s+/).filter(Boolean);
  /* First letters of the first and last name. */
  const initials = [names[0], names.length > 1 ? names[names.length - 1] : '']
    .map((n) => Array.from(n || '')[0] || '')
    .join('')
    .toUpperCase();
  const since = me?.memberSince;
  return (
    <header className="imara-acc-head">
      {initials && (
        <span className="imara-acc-head__avatar" aria-hidden="true">
          {initials}
        </span>
      )}
      <div className="imara-acc-head__intro">
        <h1 className="imara-acc-head__title">{fullName || _('My account')}</h1>
        {since && (
          <p className="imara-acc-head__since">{_('Imara member since ${date}', { date: since })}</p>
        )}
      </div>
    </header>
  );
}

export const layout = {
  areaId: 'accountPageHeader',
  sortOrder: 10
};

export const query = `
  query Query {
    me: currentCustomer {
      memberSince
    }
  }
`;
