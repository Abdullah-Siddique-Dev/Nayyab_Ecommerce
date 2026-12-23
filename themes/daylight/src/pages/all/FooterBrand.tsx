import { Metafield } from '@components/common/metafield/index.js';
import React from 'react';

/**
 * Footer wordmark: the store name set very large at the foot of the page,
 * filling the width and fading out downward, under the copyright line.
 * Drawn as SVG with textLength so it fits the width exactly at every screen
 * size. Optional italic tagline above it.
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
      <Metafield
        owner="shop"
        namespace="daylight"
        fieldKey="footer_tagline"
        entity={setting}
        render={(value) => (
          <p className="daylight-footer-brand__tagline">{String(value)}</p>
        )}
      />
      <a href="/" className="daylight-footer-brand__name" aria-label={storeName}>
        <svg viewBox="0 0 1000 205" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="daylight-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ece4d6" stopOpacity="0.9" />
              <stop offset="0.55" stopColor="#ece4d6" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ece4d6" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <text
            x="500"
            y="205"
            textAnchor="middle"
            textLength="996"
            lengthAdjust="spacing"
            fill="url(#daylight-wordmark-fade)"
          >
            {storeName.toUpperCase()}
          </text>
        </svg>
      </a>
    </div>
  );
}

/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
  areaId: 'footerBottom',
  sortOrder: 20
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
