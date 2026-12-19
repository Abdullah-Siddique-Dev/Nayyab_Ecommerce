/**
 * Admin login form. Copy of core adminLogin/LoginForm with the EverShop mark
 * replaced by the Imara wordmark; core LoginForm.scss inlined (this extension
 * is compiled with plain tsc, which does not emit .scss).
 */
import React from 'react';
import Area from '@components/common/Area.js';
import { EmailField } from '@components/common/form/EmailField.js';
import { Form, useFormContext } from '@components/common/form/Form.js';
import { PasswordField } from '@components/common/form/PasswordField.js';
import { Button } from '@components/common/ui/Button.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { LockKeyhole, Mail } from 'lucide-react';

interface LoginFormProps {
  authUrl: string;
  dashboardUrl: string;
}

const SubmitButton: React.FC = () => {
  const {
    formState: { isSubmitting }
  } = useFormContext();
  return (
    <div className="form-submit-button flex border-t border-border mt-4 pt-4 justify-between">
      <Button
        type="submit"
        size="lg"
        isLoading={isSubmitting}
        className="uppercase"
      >
        {_('Sign In')}
      </Button>
    </div>
  );
};

export default function LoginForm({ authUrl, dashboardUrl }: LoginFormProps) {
  const [error, setError] = React.useState(null);

  const onSuccess = (response) => {
    if (!response.error) {
      window.location.href = dashboardUrl;
    } else {
      setError(response.error.message);
    }
  };

  return (
    <div className="admin-login-form">
      <style>{`
        .header {
          display: none !important;
        }
        body.adminLogin .content-wrapper { margin-top: 0; }
        body.adminLogin .admin-navigation { display: none; }
        body.adminLogin .main-content { margin-left: 0; }
        body.adminLogin .main-content-inner {
          display: flex; justify-content: center; justify-items: center; align-items: center;
        }
        body.adminLogin .admin-login-form {
          width: 468px; max-width: 80%; background-color: white; border-radius: 5px;
          padding: 2.5rem; box-shadow: 6px 12px 60px rgb(0 0 0 / 20%);
        }
        body.adminLogin .admin-login-form h1 {
          font-size: 1.875rem; margin-bottom: 0.625rem; font-weight: 400; text-align: center;
        }
        body.adminLogin .admin-login-form .form-submit-button button { width: 100%; padding: 0.75rem 1rem; }
        body.adminLogin .admin-login-form .form-field-container label { color: #666; }
        body.adminLogin .admin-login-form input[type='email'],
        body.adminLogin .admin-login-form input[type='password'] { padding: 0.5rem 0.75rem; }
        .imara-login-wordmark {
          font-family: 'Cormorant Garamond', Georgia, serif; font-size: 2.25rem; font-weight: 600;
          letter-spacing: 0.3em; margin-right: -0.3em; line-height: 1; color: #5b1f24; text-transform: uppercase;
        }
      `}</style>
      <div className="flex items-center justify-center mb-7">
        <span className="imara-login-wordmark">Imara</span>
      </div>
      {error && <div className="text-destructive py-2">{error}</div>}
      <Form
        action={authUrl}
        method="POST"
        id="adminLoginForm"
        onSuccess={onSuccess}
        submitBtn={false}
      >
        <Area
          id="adminLoginForm"
          className="space-y-3"
          coreComponents={[
            {
              component: {
                default: (
                  <EmailField
                    prefixIcon={<Mail className="h-5 w-5" />}
                    label={_('Email')}
                    name="email"
                    placeholder={_('Email')}
                    required
                    validation={{
                      required: _('Email is required')
                    }}
                  />
                )
              },
              sortOrder: 10
            },
            {
              component: {
                default: (
                  <PasswordField
                    prefixIcon={<LockKeyhole className="h-5 w-5" />}
                    label={_('Password')}
                    name="password"
                    placeholder={_('Password')}
                    required
                    validation={{
                      required: _('Password is required')
                    }}
                    showToggle
                  />
                )
              },
              sortOrder: 20
            },
            {
              component: {
                default: <SubmitButton />
              },
              sortOrder: 30
            }
          ]}
        />
      </Form>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};

export const query = `
  query Query {
    authUrl: url(routeId: "adminLoginJson")
    dashboardUrl: url(routeId: "dashboard")
  }
`;
