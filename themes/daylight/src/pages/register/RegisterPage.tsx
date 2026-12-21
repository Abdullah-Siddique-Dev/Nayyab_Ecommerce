import { toast } from '@components/common/ui/Sonner.js';
import { CustomerRegistrationForm } from '@components/frontStore/customer/RegistrationForm.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { AuthMedia } from '../../components/imara/AuthMedia.js';

/** Imara register (overrides core register/RegisterPage): photo left, benefits and form right. */
export default function RegisterPage({ homeUrl, loginUrl }: { homeUrl: string; loginUrl: string }) {
  return (
    <div className="imara-auth">
      <AuthMedia photo="hero-m-4.jpg" alt={_('Printed summer pieces on dress forms')} />
      <div className="imara-auth__panel">
        <div className="imara-auth__inner">
          <p className="imara-auth__eyebrow">{_('Join Imara')}</p>
          <CustomerRegistrationForm
            title={_('Create your account')}
            subtitle={_('One account for every order you place with us.')}
            redirectUrl={homeUrl}
            onError={(error: any) => toast.error(typeof error === 'string' ? error : error?.message)}
            className="w-full"
          />
          <ul className="imara-auth__perks">
            <li>{_('Follow each order from confirmation to your door')}</li>
            <li>{_('Save your addresses for a faster checkout')}</li>
            <li>{_('See your full order history in one place')}</li>
          </ul>
          <div className="imara-auth__options">
            <p>
              {_('Already have an account?')} <a className="imara-auth__strong" href={loginUrl}>{_('Sign in')}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};

export const query = `
  query Query {
    homeUrl: url(routeId: "homepage")
    loginUrl: url(routeId: "login")
  }
`;
