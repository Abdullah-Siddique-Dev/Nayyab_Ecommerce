import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Homepage membership band. Guests: why to make an account, with Join us and
 * Sign in. Signed-in customers: a short welcome with links to favorites and
 * orders. Everything it promises already exists (favorites, order history).
 */
function useCustomerSafe(): any {
  try {
    return (useCustomer() as any)?.customer || null;
  } catch {
    return null;
  }
}

export default function MemberBand(): React.ReactElement {
  const customer = useCustomerSafe();
  const first = customer?.fullName ? String(customer.fullName).split(' ')[0] : '';

  return (
    <section className="imara-member">
      <div className="imara-member__inner">
        <p className="imara-member__eyebrow">{_('Imara membership')}</p>
        {customer ? (
          <>
            <h2 className="imara-member__title">
              {first ? _('Welcome back, ${name}', { name: first }) : _('Welcome back')}
            </h2>
            <p className="imara-member__text">
              {_('Your favorites and orders are one click away.')}
            </p>
            <div className="imara-member__actions">
              <a className="imara-pill imara-pill--light" href="/account/favorites">
                {_('Your favorites')}
              </a>
              <a className="imara-pill imara-pill--ghost" href="/account/orders">
                {_('Your orders')}
              </a>
            </div>
          </>
        ) : (
          <>
            <h2 className="imara-member__title">{_('Become an Imara member')}</h2>
            <p className="imara-member__text">
              {_('Save the pieces you love, track every order and hear about new edits first. Free to join.')}
            </p>
            <div className="imara-member__actions">
              <a className="imara-pill imara-pill--light" href="/account/register">
                {_('Join us')}
              </a>
              <a className="imara-pill imara-pill--ghost" href="/account/login">
                {_('Sign in')}
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 45
};
