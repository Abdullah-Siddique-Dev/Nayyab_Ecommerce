import { Image } from '@components/common/Image.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Homepage: shop by category. One tall photograph per enabled category, the
 * name and style count printed under it (not over it). The photograph is the
 * category image when one is set in the admin, otherwise the newest product's
 * main photo, so a new category shows up here with no extra work.
 */
interface CategoryItem {
  categoryId: number;
  name: string;
  url: string;
  image?: { url: string; alt?: string | null } | null;
  products?: {
    total: number;
    items: { name: string; image?: { url: string; alt?: string | null } | null }[];
  } | null;
}

export default function ShopByCategory({
  categories
}: {
  categories?: { items?: CategoryItem[] | null } | null;
}): React.ReactElement | null {
  const items = (categories?.items || []).filter(
    (c) => c && c.url && (c.image?.url || c.products?.items?.[0]?.image?.url)
  ).sort((a, b) => a.categoryId - b.categoryId);
  if (!items.length) return null;

  return (
    <section className="imara-cats" aria-labelledby="imara-cats-title">
      <div className="imara-cats__head">
        <h2 id="imara-cats-title" className="imara-cats__title">
          {_('Shop by category')}
        </h2>
        <a className="imara-cats__all" href="/products">
          {_('Shop all')}
        </a>
      </div>
      <ul className={`imara-cats__grid imara-cats__grid--${Math.min(items.length, 4)}`}>
        {items.map((c) => {
          const photo = c.image?.url ? c.image : c.products?.items?.[0]?.image;
          const total = c.products?.total || 0;
          return (
            <li key={c.categoryId} className="imara-cats__item">
              <a href={c.url} className="imara-cats__link">
                <span className="imara-cats__media">
                  <Image
                    src={photo!.url}
                    alt={photo!.alt || c.name}
                    width={900}
                    height={1200}
                    sizes="(max-width: 899px) 80vw, 33vw"
                    loading="lazy"
                  />
                </span>
                <span className="imara-cats__name">{c.name}</span>
                {total > 0 && (
                  <span className="imara-cats__count">
                    {total === 1 ? _('1 style') : _('${count} styles', { count: String(total) })}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 25
};

export const query = `
  query Query {
    categories(filters: [{ key: "limit", operation: eq, value: "6" }]) {
      items {
        categoryId
        name
        url
        image {
          url
          alt
        }
        products(filters: [{ key: "limit", operation: eq, value: "1" }]) {
          total
          items {
            name
            image {
              url
              alt
            }
          }
        }
      }
    }
  }
`;
