import { ProductListItemRender } from '@components/frontStore/catalog/ProductListItemRender.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { isFavorite, useFavoritesVersion } from '../../components/imara/favorites.js';

/**
 * Saved products, newest first, in the shop's product card. The card's own
 * heart removes one, and it leaves the grid at once.
 */
export default function FavoritesList({ me }: { me?: { favorites?: any[] } | null }) {
  const version = useFavoritesVersion();
  const all = me?.favorites || [];
  /* Before the store is seeded (first render, SSR) show everything the server sent. */
  const items = version === 0 ? all : all.filter((p) => isFavorite(p.productId));
  return (
    <section className="imara-card imara-fav">
      <div className="imara-card__head">
        <h2 className="imara-card__title">{_('Favorites')}</h2>
        {items.length > 0 && <span className="imara-card__count">{items.length}</span>}
      </div>
      {items.length === 0 ? (
        <div className="imara-empty">
          <p className="imara-empty__title">{_('No favorites yet')}</p>
          <p className="imara-empty__text">{_('Tap the heart on any piece to save it here.')}</p>
          <a className="imara-btn" href="/products">
            {_('Start shopping')} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      ) : (
        <ul className="imara-fav__grid">
          {items.map((product) => (
            <li key={product.productId} className="imara-fav__item">
              <ProductListItemRender product={product} imageWidth={400} imageHeight={533} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export const layout = {
  areaId: 'accountPageContent',
  sortOrder: 10
};

export const query = `
  query Query {
    me: currentCustomer {
      favorites {
        productId
        name
        sku
        url
        price {
          regular {
            value
            text
          }
        }
        inventory {
          isInStock
        }
        image {
          url
          alt
        }
      }
    }
  }
`;
