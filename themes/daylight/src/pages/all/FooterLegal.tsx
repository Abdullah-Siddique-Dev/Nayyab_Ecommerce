import { useAppState } from '@components/common/context/app.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Globe } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  COUNTRY,
  type Loc,
  LOCATION_CHANGED_EVENT,
  OPEN_LOCATION_EVENT,
  readSaved
} from '../../components/imara/location.js';

/**
 * Footer bottom row (replaces core's copyright line, hidden in CSS): copyright, the visitor's location (opens the
 * header location picker) and the help pages. Country comes from the picker's
 * saved choice; before one is made it reads "Choose location".
 */
export default function FooterLegal({
  themeConfig
}: {
  themeConfig?: { copyRight?: string | null } | null;
}): React.ReactElement {
  const state = useAppState() as any;
  const locale: string = state?.locale || 'en';
  const uiLocale: Loc = (['en', 'ur', 'ar'].includes(locale) ? locale : 'en') as Loc;
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setCountry(readSaved()?.country || null);
    sync();
    window.addEventListener(LOCATION_CHANGED_EVENT, sync);
    return () => window.removeEventListener(LOCATION_CHANGED_EVENT, sync);
  }, []);

  const label = country && COUNTRY[country] ? COUNTRY[country][uiLocale] : _('Choose location');

  return (
    <div className="imara-legal page-width">
      <p className="imara-legal__copy">
        {themeConfig?.copyRight || `\u00a9 ${new Date().getFullYear()} Imara`}
      </p>
      <button
        type="button"
        className="imara-legal__loc"
        onClick={() => window.dispatchEvent(new Event(OPEN_LOCATION_EVENT))}
      >
        <Globe aria-hidden="true" />
        <span>{label}</span>
      </button>
      <nav className="imara-legal__links" aria-label={_('Customer care')}>
        <a href="/shipping">{_('Shipping')}</a>
        <a href="/returns">{_('Returns')}</a>
        <a href="/size-guide">{_('Size guide')}</a>
        <a href="/contact">{_('Contact')}</a>
      </nav>
    </div>
  );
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
