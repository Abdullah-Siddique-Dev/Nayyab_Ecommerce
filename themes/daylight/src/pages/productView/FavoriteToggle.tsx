import React from 'react';
import { FavoriteButton } from '../../components/imara/FavoriteButton.js';

/** "Favorite" button under the product form (Add to cart). */
export default function FavoriteToggle({ product }: { product?: { productId: number; name: string } | null }) {
  if (!product) return null;
  return (
    <div className="imara-fav-pdp">
      <FavoriteButton productId={product.productId} productName={product.name} variant="full" />
    </div>
  );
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
