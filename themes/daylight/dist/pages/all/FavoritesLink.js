import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart } from 'lucide-react';
import React, { useEffect } from 'react';
import { favoriteCount, loginUrlFor, seedFavorites, useFavoritesVersion } from '../../components/imara/favorites.js';
/**
 * Header heart, between search and account. Links to /account/favorites
 * (guests: sign in first). Also seeds the page's favorites store from the
 * query below, so every heart on the page knows what is saved.
 */
export default function FavoritesLink({ me }) {
    useFavoritesVersion();
    const { customer } = useCustomer();
    useEffect(() => {
        if (me)
            seedFavorites(me.favoriteProductIds || []);
    }, [me]);
    const count = customer ? favoriteCount() : 0;
    const href = customer ? '/account/favorites' : loginUrlFor('/account/favorites');
    return (React.createElement("a", { href: href, className: "imara-fav-link", "aria-label": _('Favorites'), title: _('Favorites') },
        React.createElement(Heart, { "aria-hidden": "true" }),
        count > 0 && React.createElement("span", { className: "imara-fav-link__count" }, count)));
}
export const layout = {
    areaId: 'headerMiddleRight',
    sortOrder: 8
};
export const query = `
  query Query {
    me: currentCustomer {
      favoriteProductIds
    }
  }
`;
