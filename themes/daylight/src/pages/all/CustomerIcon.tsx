import { useCustomer, useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { signOut } from '../../components/imara/signOut.js';

/**
 * Header person icon (overrides core). Guests: a link to sign in. Signed in:
 * opens the account menu. A click outside, Esc or leaving with Tab closes it.
 */
export default function CustomerIcon({ accountUrl, loginUrl }: { accountUrl: string; loginUrl: string }) {
  const { customer } = useCustomer() as { customer?: any };
  const { logout } = useCustomerDispatch() as { logout: () => Promise<void> };
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!customer) {
    return (
      <div className="customer-icon">
        <a href={loginUrl} aria-label={_('Sign in')} title={_('Sign in')}>
          <User aria-hidden="true" />
        </a>
      </div>
    );
  }
  return (
    <div className="customer-icon imara-menu" ref={box}>
      <button
        type="button"
        ref={trigger}
        className="imara-menu__trigger"
        aria-label={_('Account')}
        aria-expanded={open}
        aria-controls="imara-account-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <User aria-hidden="true" />
      </button>
      {open && (
        <nav className="imara-menu__panel" id="imara-account-menu" aria-label={_('Account')}>
          <p className="imara-menu__title">{_('Account')}</p>
          <p className="imara-menu__who">{customer.fullName}</p>
          <a href={accountUrl}>{_('Profile')}</a>
          <a href="/account/orders">{_('Orders')}</a>
          <a href="/account/favorites">{_('Favorites')}</a>
          <a href="/account/settings">{_('Account settings')}</a>
          <button type="button" onClick={() => signOut(logout)}>
            {_('Sign out')}
          </button>
        </nav>
      )}
    </div>
  );
}

export const layout = {
  areaId: 'headerMiddleRight',
  sortOrder: 10
};

export const query = `
  query Query {
    accountUrl: url(routeId: "account")
    loginUrl: url(routeId: "login")
  }
`;
