import {
  WidgetEmptyState,
  isPageBuilderActive
} from '@components/common/page-builder/index.js';
import { ProductList } from '@components/frontStore/catalog/ProductList.js';
import React, { useEffect, useState } from 'react';

/**
 * Product tabs.
 *
 * Content comes from core's collection-stack form: up to three rows, each a
 * collection (code), a title, an optional view-all link and label. Core's
 * resolver fetches the products server-side, so every tab is already in the
 * HTML; switching tabs is instant and needs no request.
 *
 * Row title -> tab label. Row view-all link/label -> the centred button under
 * the grid, which follows the active tab.
 */
interface Row {
  id: string;
  title: string;
  subText?: string | null;
  viewAllLink?: string | null;
  viewAllLabel?: string | null;
  products: any[];
}

interface Props {
  collectionStackWidget: {
    rows?: Row[];
    productCount?: number;
    countPerRow?: number;
  };
}

export default function ProductTabs({ collectionStackWidget }: Props) {
  const rows = collectionStackWidget?.rows || [];
  const columns = collectionStackWidget?.countPerRow || 4;
  const [active, setActive] = useState(0);
  const [inPb, setInPb] = useState(false);

  useEffect(() => {
    setInPb(isPageBuilderActive());
  }, []);

  if (!rows.length) {
    return inPb ? (
      <WidgetEmptyState
        type="editorial_product_tabs"
        title="Product tabs"
        hint="Add up to three collections in settings. Each becomes a tab."
      />
    ) : null;
  }

  const current = rows[Math.min(active, rows.length - 1)];
  const uid = rows[0].id;
  const label = (current.viewAllLabel || '').replace(/\s*→\s*$/, '');

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next =
      (active + (e.key === 'ArrowRight' ? 1 : -1) + rows.length) % rows.length;
    setActive(next);
    const btn = document.getElementById(`ed-tab-${uid}-${next}`);
    btn?.focus();
  };

  return (
    <section className="ed-tabs">
      {rows.length > 1 ? (
        <div className="ed-tabs__list" role="tablist" onKeyDown={onKey}>
          {rows.map((row, i) => (
            <button
              key={row.id}
              id={`ed-tab-${uid}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`ed-panel-${row.id}`}
              tabIndex={i === active ? 0 : -1}
              className={`ed-tabs__tab${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              {row.title}
            </button>
          ))}
        </div>
      ) : (
        <h2 className="ed-section-title">{current.title}</h2>
      )}

      {rows.map((row, i) => (
        <div
          key={row.id}
          id={`ed-panel-${row.id}`}
          role={rows.length > 1 ? 'tabpanel' : undefined}
          className="ed-tabs__panel"
          hidden={i !== active}
        >
          {row.subText && <p className="ed-tabs__sub">{row.subText}</p>}
          <ProductList
            products={row.products}
            gridColumns={columns}
            layout="grid"
            showAddToCart={false}
          />
        </div>
      ))}

      {current.viewAllLink && (
        <div className="ed-tabs__more">
          <a className="ed-btn ed-btn--outline" href={current.viewAllLink}>
            {label || 'View the collection'}
            <span className="ed-btn__arrow" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>
      )}
    </section>
  );
}

export const query = `
  query Query($collections: JSON, $productCount: Int, $countPerRow: Int, $divider: Boolean) {
    collectionStackWidget(
      collections: $collections
      productCount: $productCount
      countPerRow: $countPerRow
      divider: $divider
    ) {
      rows {
        id
        title
        subText
        viewAllLink
        viewAllLabel
        products {
          ...Product
        }
      }
      productCount
      countPerRow
    }
  }
`;

export const fragments = `
  fragment Product on Product {
    productId
    name
    sku
    variantGroupId
    price {
      regular {
        value
        text
      }
      special {
        value
        text
      }
    }
    inventory {
      isInStock
    }
    image {
      alt
      url
    }
    url
  }
`;

export const variables = `{
  collections: getWidgetSetting("collections", []),
  productCount: getWidgetSetting("productCount", 4),
  countPerRow: getWidgetSetting("countPerRow", 4),
  divider: getWidgetSetting("divider", false)
}`;
