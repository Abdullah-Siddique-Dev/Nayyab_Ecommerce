import { toast } from '@components/common/ui/Sonner.js';
import { CustomerLoginForm } from '@components/frontStore/customer/LoginForm.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { AuthMedia } from '../../components/imara/AuthMedia.js';

/** Imara sign-in (overrides core login/LoginPage): photo left, form right. */
export default function LoginPage({ homeUrl, registerUrl, forgotPasswordUrl }: { homeUrl: string; registerUrl: string; forgotPasswordUrl: string }) {
  // Return to ?redirect= after sign-in; same-site relative paths only (as core).
  const [redirectUrl, setRedirectUrl] = React.useState(homeUrl);
  React.useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('redirect');
    if (r && r.startsWith('/') && !r.startsWith('//')) setRedirectUrl(r);
  }, []);
  return (
    <div className="imara-auth">
      <AuthMedia photo="hero-m-2.jpg" alt={_('Evening pieces in green silk and velvet')} />
      <div className="imara-auth__panel">
        <div className="imara-auth__inner">
          <p className="imara-auth__eyebrow">{_('My account')}</p>
          <CustomerLoginForm
            title={_('Welcome back')}
            subtitle={_('Sign in to see your orders and saved addresses.')}
            redirectUrl={redirectUrl}
            onError={(error: any) => toast.error(error?.message)}
            className="w-full"
          />
          <div className="imara-auth__options">
            <a href={forgotPasswordUrl}>{_('Forgot your password?')}</a>
            <p>
              {_('New to Imara?')} <a className="imara-auth__strong" href={registerUrl}>{_('Create an account')}</a>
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
    registerUrl: url(routeId: "register")
    forgotPasswordUrl: url(routeId: "resetPasswordPage")
  }
`;
