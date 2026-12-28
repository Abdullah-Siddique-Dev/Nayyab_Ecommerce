import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React, { useEffect } from 'react';

/**
 * Slim utility row above the main header (desktop only): service promise on
 * the left, Help / Size guide / Join us / Sign in on the right. The header is
 * sticky with a negative top equal to this row's height, so this row scrolls
 * away and the main row stays. It also marks the header `is-scrolled` once the
 * page moves, which folds the announcement strip under the menu (CSS).
 */
function useCustomerSafe(): any {
  try {
    return (useCustomer() as any)?.customer || null;
  } catch {
    return null;
  }
}

export default function UtilityBar(): React.ReactElement {
  const customer = useCustomerSafe();

  useEffect(() => {
    const header = document.querySelector('.header');
    if (!header) return undefined;
    let ticking = false;
    const update = () => {
      ticking = false;
      header.classList.toggle('is-scrolled', window.scrollY > 48);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const first = customer?.fullName ? String(customer.fullName).split(' ')[0] : '';

  return (
    <div className="imara-utility">
      <div className="imara-utility__inner page-width">
        <p className="imara-utility__note">{_('Cash on delivery across Pakistan')}</p>
        <nav className="imara-utility__links" aria-label={_('Help and account')}>
          <a href="/contact">{_('Help')}</a>
          <a href="/size-guide">{_('Size guide')}</a>
          {customer ? (
            <a href="/account">{_('Hi, ${name}', { name: first || _('Account') })}</a>
          ) : (
            <>
              <a href="/account/register">{_('Join us')}</a>
              <a href="/account/login">{_('Sign in')}</a>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

export const layout = {
  areaId: 'headerTop',
  sortOrder: 1
};
