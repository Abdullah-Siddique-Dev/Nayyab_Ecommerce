import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { ProductData } from '@components/frontStore/catalog/ProductContext.js';
import { ProductListAddToCart } from '@components/frontStore/catalog/ProductListAddToCart.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React, { ReactNode } from 'react';

/**
 * Daylight — product card (component override, re-skin ladder rung 4).
 *
 * Replaces core's components/frontStore/catalog/ProductListItemRender.tsx through
 * the `@components` alias chain, so every `ProductList` on the storefront
 * (category, search, the collection widgets, recommendations) renders this card.
 * Same props contract as core.
 *
 * Why a fork and not CSS: a sold-out product gets a flag on its photograph, a
 * slot core's card does not have. Everything else here is styling hooks.
 *
 * No sale price, on purpose. Core has no special price (`ProductPrice.resolvers.js`
 * answers `special: price // TODO`), so there is nothing to strike through, and a
 * theme does not draw what the product cannot do. Add a sale branch only when core
 * can produce one (theme-lab FINDINGS #62).
 */
type Props = {
  product: ProductData;
  imageWidth?: number;
  imageHeight?: number;
  layout?: 'grid' | 'list';
  showAddToCart?: boolean;
  customAddToCartRenderer?: (product: ProductData) => ReactNode;
};

function Price({ price }: { price: ProductData['price'] }) {
  return (
    <div className="product__list__price">
      <span className="regular-price">{price.regular.text}</span>
    </div>
  );
}

export const ProductListItemRender = ({
  product,
  imageWidth,
  imageHeight,
  layout = 'grid',
  showAddToCart = false,
  customAddToCartRenderer
}: Props) => {
  const soldOut = !product.inventory.isInStock;

  const addToCart = showAddToCart && (
    <div className="product__list__actions">
      {customAddToCartRenderer ? (
        customAddToCartRenderer(product)
      ) : (
        <ProductListAddToCart product={product} variant="outline" className="w-full" />
      )}
    </div>
  );

  const flag = soldOut ? (
    <span className="daylight-card__flag">{_('Sold out')}</span>
  ) : null;

  if (layout === 'list') {
    return (
      <div className="product__list__item__inner group relative flex gap-5 overflow-hidden">
        <a
          href={product.url}
          className="product__list__image relative w-32 flex-shrink-0"
        >
          {product.image ? (
            <Image
              src={product.image.url}
              alt={product.image.alt || product.name}
              width={imageWidth || 160}
              height={imageHeight || 160}
              loading="lazy"
              sizes="160px"
            />
          ) : (
            <ProductNoThumbnail width={imageWidth} height={imageHeight} />
          )}
          {flag}
        </a>
        <div className="product__list__info flex flex-1 flex-col justify-center">
          <h3 className="product__list__name">
            <a href={product.url}>{product.name}</a>
          </h3>
          <div className="product__list__sku text-sm text-muted-foreground">
            {_('SKU ${sku}', { sku: product.sku })}
          </div>
          <Price price={product.price} />
          {addToCart}
        </div>
      </div>
    );
  }

  return (
    <div className="product__list__item__inner group overflow-hidden">
      <a href={product.url} className="product__list__link block">
        <div className="product__list__image">
          {product.image ? (
            <Image
              src={product.image.url}
              alt={product.image.alt || product.name}
              width={imageWidth || 120}
              height={imageHeight || 120}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <ProductNoThumbnail width={imageWidth} height={imageHeight} />
          )}
          {flag}
        </div>
        <div className="product__list__info">
          <h3 className="product__list__name">{product.name}</h3>
          <Price price={product.price} />
        </div>
      </a>
      {addToCart}
    </div>
  );
};
