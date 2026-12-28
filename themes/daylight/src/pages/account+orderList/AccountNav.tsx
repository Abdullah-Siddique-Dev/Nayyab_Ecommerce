import { useAppState } from '@components/common/context/app.js';
import { useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart, LogOut, Package, Settings, UserRound } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { signOut } from '../../components/imara/signOut.js';

/**
 * Imara account menu (overrides core): side menu on desktop, scrolling tabs
 * on phones. Sign out lives here.
 */
export default function AccountNav() {
  const routeId = (useAppState() as any)?.config?.pageMeta?.route?.id;
  const { logout } = useCustomerDispatch() as { logout: () => Promise<void> };
  const onOrders = routeId === 'orderList';
  const onFavorites = routeId === 'favorites';
  const onSettings = routeId === 'accountSettings';
  /* Phones: the menu is a scrolling row; bring the open page's tab into view. */
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = nav.current;
    const active = row?.querySelector('.is-active');
    if (!row || !active) return;
    const a = active.getBoundingClientRect();
    const b = row.getBoundingClientRect();
    row.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2);
  }, [routeId]);
  const item = (href: string, label: string, Icon: any, active: boolean) => (
    <a href={href} className={`imara-acc-nav__item${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
  return (
    <nav ref={nav} className="imara-acc-nav" aria-label={_('Account')}>
      {item('/account', _('Profile'), UserRound, !onOrders && !onFavorites && !onSettings)}
      {item('/account/orders', _('Orders'), Package, onOrders)}
      {item('/account/favorites', _('Favorites'), Heart, onFavorites)}
      {item('/account/settings', _('Account settings'), Settings, onSettings)}
      <button type="button" className="imara-acc-nav__item imara-acc-nav__out" onClick={() => signOut(logout)}>
        <LogOut aria-hidden="true" />
        <span>{_('Sign out')}</span>
      </button>
    </nav>
  );
}

export const layout = {
  areaId: 'accountPageHeader',
  sortOrder: 20
};
