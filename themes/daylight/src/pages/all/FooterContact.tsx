import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Daylight — footer contact column.
 *
 * Additive component in core's `footerMiddleRight` Area. Everything it prints is
 * already in Store Settings (email, phone, address), so a merchant fills those
 * in once, in the place they already live, and the footer follows. A store that
 * has set none of them renders nothing rather than an empty column.
 */
interface ContactSetting {
  storeEmail?: string | null;
  storePhoneNumber?: string | null;
  storeAddress?: string | null;
  storeCity?: string | null;
  storeProvince?: string | null;
  storePostalCode?: string | null;
}

export default function FooterContact({ setting }: { setting?: ContactSetting }): React.ReactElement | null {
  const s = setting ?? {};
  const place = [s.storeCity, [s.storeProvince, s.storePostalCode].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ');
  const lines = [s.storeAddress, place].filter((line): line is string => Boolean(line));
  if (!s.storeEmail && !s.storePhoneNumber && lines.length === 0) {
    return null;
  }
  return (
    <address className="daylight-footer-contact">
      {s.storeEmail && <a href={`mailto:${s.storeEmail}`}>{s.storeEmail}</a>}
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
      {s.storePhoneNumber && (
        <a href={`tel:${s.storePhoneNumber.replace(/[^+\d]/g, '')}`}>
          {_('Tel')}: {s.storePhoneNumber}
        </a>
      )}
    </address>
  );
}

/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
  areaId: 'footerMiddleRight',
  sortOrder: 10
};

export const query = `
  query Query {
    setting {
      storeEmail
      storePhoneNumber
      storeAddress
      storeCity
      storeProvince
      storePostalCode
    }
  }
`;
