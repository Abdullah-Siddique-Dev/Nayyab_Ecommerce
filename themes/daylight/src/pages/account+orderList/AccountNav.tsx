import { useAppState } from '@components/common/context/app.js';
import { toast } from '@components/common/ui/Sonner.js';
import { useCustomerDispatch } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart, LayoutDashboard, LogOut, MapPin, Package, UserRound } from 'lucide-react';
import React from 'react';

/**
 * Imara account menu (overrides core): side menu on desktop, scrolling tabs
 * on phones. Sign out lives here.
 */
export default function AccountNav() {
  const routeId = (useAppState() as any)?.config?.pageMeta?.route?.id;
  const { logout } = useCustomerDispatch() as { logout: () => Promise<void> };
  const onOrders = routeId === 'orderList';
  const onFavorites = routeId === 'favorites';
  const signOut = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (e: any) {
      toast.error(e?.message || _('Logout failed'));
    }
  };
  const item = (href: string, label: string, Icon: any, active: boolean) => (
    <a href={href} className={`imara-acc-nav__item${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
  return (
    <nav className="imara-acc-nav" aria-label={_('Account')}>
      {item('/account', _('Overview'), LayoutDashboard, !onOrders && !onFavorites)}
      {item('/account/orders', _('Orders'), Package, onOrders)}
      {item('/account/favorites', _('Favorites'), Heart, onFavorites)}
      {item('/account#addresses', _('Addresses'), MapPin, false)}
      {item('/account#profile', _('Profile'), UserRound, false)}
      <button type="button" className="imara-acc-nav__item imara-acc-nav__out" onClick={signOut}>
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
