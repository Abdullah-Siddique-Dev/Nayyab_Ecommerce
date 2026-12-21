import { toast } from '@components/common/ui/Sonner.js';
import { CustomerRegistrationForm } from '@components/frontStore/customer/RegistrationForm.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { AuthMedia } from '../../components/imara/AuthMedia.js';
/** Imara register (overrides core register/RegisterPage): photo left, benefits and form right. */
export default function RegisterPage({ homeUrl, loginUrl }) {
    return (React.createElement("div", { className: "imara-auth" },
        React.createElement(AuthMedia, { photo: "hero-m-4.jpg", alt: _('Printed summer pieces on dress forms') }),
        React.createElement("div", { className: "imara-auth__panel" },
            React.createElement("div", { className: "imara-auth__inner" },
                React.createElement("p", { className: "imara-auth__eyebrow" }, _('Join Imara')),
                React.createElement(CustomerRegistrationForm, { title: _('Create your account'), subtitle: _('One account for every order you place with us.'), redirectUrl: homeUrl, onError: (error) => toast.error(typeof error === 'string' ? error : error === null || error === void 0 ? void 0 : error.message), className: "w-full" }),
                React.createElement("ul", { className: "imara-auth__perks" },
                    React.createElement("li", null, _('Follow each order from confirmation to your door')),
                    React.createElement("li", null, _('Save your addresses for a faster checkout')),
                    React.createElement("li", null, _('See your full order history in one place'))),
                React.createElement("div", { className: "imara-auth__options" },
                    React.createElement("p", null,
                        _('Already have an account?'),
                        " ",
                        React.createElement("a", { className: "imara-auth__strong", href: loginUrl }, _('Sign in'))))))));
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
