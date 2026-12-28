import { useAppState } from '@components/common/context/app.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Globe } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { COUNTRY, LOCATION_CHANGED_EVENT, OPEN_LOCATION_EVENT, readSaved } from '../../components/imara/location.js';
/**
 * Footer bottom row (replaces core's copyright line, hidden in CSS): copyright, the visitor's location (opens the
 * header location picker) and the help pages. Country comes from the picker's
 * saved choice; before one is made it reads "Choose location".
 */
export default function FooterLegal({ themeConfig }) {
    const state = useAppState();
    const locale = (state === null || state === void 0 ? void 0 : state.locale) || 'en';
    const uiLocale = (['en', 'ur', 'ar'].includes(locale) ? locale : 'en');
    const [country, setCountry] = useState(null);
    useEffect(() => {
        const sync = () => { var _a; return setCountry(((_a = readSaved()) === null || _a === void 0 ? void 0 : _a.country) || null); };
        sync();
        window.addEventListener(LOCATION_CHANGED_EVENT, sync);
        return () => window.removeEventListener(LOCATION_CHANGED_EVENT, sync);
    }, []);
    const label = country && COUNTRY[country] ? COUNTRY[country][uiLocale] : _('Choose location');
    return (React.createElement("div", { className: "imara-legal page-width" },
        React.createElement("p", { className: "imara-legal__copy" }, (themeConfig === null || themeConfig === void 0 ? void 0 : themeConfig.copyRight) || `\u00a9 ${new Date().getFullYear()} Imara`),
        React.createElement("button", { type: "button", className: "imara-legal__loc", onClick: () => window.dispatchEvent(new Event(OPEN_LOCATION_EVENT)) },
            React.createElement(Globe, { "aria-hidden": "true" }),
            React.createElement("span", null, label)),
        React.createElement("nav", { className: "imara-legal__links", "aria-label": _('Customer care') },
            React.createElement("a", { href: "/shipping" }, _('Shipping')),
            React.createElement("a", { href: "/returns" }, _('Returns')),
            React.createElement("a", { href: "/size-guide" }, _('Size guide')),
            React.createElement("a", { href: "/contact" }, _('Contact')))));
}
export const layout = {
    areaId: 'footerBottom',
    sortOrder: 15
};
export const query = `
  query Query {
    themeConfig {
      copyRight
    }
  }
`;
