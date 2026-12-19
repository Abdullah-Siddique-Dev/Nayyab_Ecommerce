import React from 'react';

/**
 * Storefront logo. Replaces core's `all/Logo`.
 *
 * With a logo uploaded it renders what core renders, so a merchant's own mark
 * is never overridden. Without one it sets the store name as a wordmark: a
 * theme should not ship a store with an empty header.
 */
interface LogoProps {
  setting?: {
    logo?: string | null;
    logoWidth?: number | null;
    logoHeight?: number | null;
    storeName?: string | null;
  };
}

/* Imara is the only brand. Core falls back to "EverShop Store" / "An Amazing
 * EverShop Store" when no name is saved; any name still mentioning EverShop
 * is treated as unset. */
const BRAND = 'Imara';

export default function Logo({ setting }: LogoProps): React.ReactElement {
  const saved = setting?.storeName?.trim();
  const storeName = saved && !/evershop/i.test(saved) ? saved : BRAND;
  const logo = setting?.logo;
  if (logo) {
    const requestWidth = Math.min(setting?.logoWidth || 320, 768);
    return (
      <a href="/" className="logo-icon" aria-label={storeName}>
        <img
          src={`/images?src=${encodeURIComponent(
            logo
          )}&w=${requestWidth}&q=85&f=webp`}
          alt={storeName}
          width={setting?.logoWidth ?? undefined}
          height={setting?.logoHeight ?? undefined}
          className="max-h-12 w-auto max-w-full"
        />
      </a>
    );
  }
  return (
    <a href="/" className="logo-icon daylight-logo" aria-label={storeName}>
      {storeName}
    </a>
  );
}

/* Keep comments OUTSIDE the object below: `export const layout` is read by
 * regex from the file text, and anything unexpected between the braces drops
 * the component from the scan with no error. The default placement is also not
 * the last word: `layouts.json` wins over it. */
export const layout = {
  areaId: 'headerMiddleLeft',
  sortOrder: 10
};

export const query = `
  query query {
    setting {
      logo
      logoWidth
      logoHeight
      storeName
    }
  }
`;
