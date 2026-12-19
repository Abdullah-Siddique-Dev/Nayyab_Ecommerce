import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';

/**
 * Footer masthead: the store name set large in tracked caps, centred, a short
 * gold rule, then an optional italic tagline.
 *
 * Name: Settings > Store > Store name. Tagline: the shop metafield
 * `daylight.footer_tagline` (declared in theme.json, edited in the admin);
 * empty means no tagline is drawn.
 */
interface FooterBrandProps {
  setting?: {
    storeName?: string | null;
    metafields?: { namespace: string; key: string; type?: string | null; value?: unknown }[];
  };
}

/* Imara is the only brand. Core falls back to "EverShop Store" / "An Amazing
 * EverShop Store" when no name is saved; any name still mentioning EverShop
 * is treated as unset. */
const BRAND = 'Imara';

export default function FooterBrand({ setting }: FooterBrandProps): React.ReactElement {
  const saved = setting?.storeName?.trim();
  const storeName = saved && !/evershop/i.test(saved) ? saved : BRAND;
  return (
    <div className="daylight-footer-brand page-width">
      <a href="/" className="daylight-footer-brand__name">
        {storeName}
      </a>
      <Metafield
        owner="shop"
        namespace="daylight"
        fieldKey="footer_tagline"
        entity={setting}
        render={(value) => (
          <p className="daylight-footer-brand__tagline">{String(value)}</p>
        )}
      />
      <span className="daylight-footer-brand__rule" aria-hidden="true" />
    </div>
  );
}

/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
  areaId: 'footerTop',
  sortOrder: 10
};

export const query = `
  query Query {
    setting {
      storeName
      metafields(namespace: "daylight") {
        namespace
        key
        type
        value
      }
    }
  }
`;
