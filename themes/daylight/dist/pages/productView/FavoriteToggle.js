import React from 'react';
import { FavoriteButton } from '../../components/imara/FavoriteButton.js';
/** "Favorite" button under the product form (Add to cart). */
export default function FavoriteToggle({ product }) {
    if (!product)
        return null;
    return (React.createElement("div", { className: "imara-fav-pdp" },
        React.createElement(FavoriteButton, { productId: product.productId, productName: product.name, variant: "full" })));
}
export const layout = {
    areaId: 'productPageMiddleRight',
    sortOrder: 35
};
export const query = `
  query Query {
    product: currentProduct {
      productId
      name
    }
  }
`;
