import { ProductListItemRender } from '@components/frontStore/catalog/ProductListItemRender.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
import { isFavorite, useFavoritesVersion } from '../../components/imara/favorites.js';
/**
 * Saved products, newest first, in the shop's product card. The card's own
 * heart removes one, and it leaves the grid at once.
 */
export default function FavoritesList({ me }) {
    const version = useFavoritesVersion();
    const all = (me === null || me === void 0 ? void 0 : me.favorites) || [];
    /* Before the store is seeded (first render, SSR) show everything the server sent. */
    const items = version === 0 ? all : all.filter((p) => isFavorite(p.productId));
    return (React.createElement("section", { className: "imara-card imara-fav" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Favorites')),
            items.length > 0 && React.createElement("span", { className: "imara-card__count" }, items.length)),
        items.length === 0 ? (React.createElement("div", { className: "imara-empty" },
            React.createElement("p", { className: "imara-empty__title" }, _('No favorites yet')),
            React.createElement("p", { className: "imara-empty__text" }, _('Tap the heart on any piece to save it here.')),
            React.createElement("a", { className: "imara-btn", href: "/products" },
                _('Start shopping'),
                " ",
                React.createElement("span", { "aria-hidden": "true" }, "\u2192")))) : (React.createElement("ul", { className: "imara-fav__grid" }, items.map((product) => (React.createElement("li", { key: product.productId, className: "imara-fav__item" },
            React.createElement(ProductListItemRender, { product: product, imageWidth: 400, imageHeight: 533 }))))))));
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
