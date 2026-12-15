import React from 'react';

/**
 * Daylight — the footer's wordmark with a hairline running out to the right.
 *
 * Additive component in core's `footerTop` Area (re-skin ladder rung 3); core's
 * footer keeps rendering untouched. The name is the store name from Store
 * Settings, so there is nothing for a merchant to type twice.
 */
interface FooterBrandProps {
  setting?: { storeName?: string | null };
}

export default function FooterBrand({ setting }: FooterBrandProps): React.ReactElement {
  const storeName = setting?.storeName || 'Daylight';
  return (
    <div className="daylight-footer-brand page-width">
      <a href="/" className="daylight-footer-brand__name">
        {storeName}
      </a>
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
    }
  }
`;
