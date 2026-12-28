import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { ProductData } from '@components/frontStore/catalog/ProductContext.js';
import { ProductListAddToCart } from '@components/frontStore/catalog/ProductListAddToCart.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React, { ReactNode } from 'react';
import { FavoriteButton } from '../../imara/FavoriteButton.js';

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

/**
 * Hover photo. Lists only carry the main image, so the card asks /api/graphql
 * for the product's other photos and keeps the first uploaded one (lowest id):
 * for the catalog that is the model shot. On mouse devices this starts when the
 * card comes near the viewport, so the photo is downloaded and decoded before
 * the first hover; the hover state is only enabled once it has loaded.
 * Cached per product for the page's life; touch screens never fetch (no hover).
 */
const altCache = new Map<number, Promise<string | null>>();

function loadAltImage(productId: number): Promise<string | null> {
  let p = altCache.get(productId);
  if (!p) {
    p = fetch('/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'query HoverImage($id: ID) { product(id: $id) { gallery { id url } } }',
        variables: { id: productId }
      })
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const gallery: { id: string; url: string | null }[] = json?.data?.product?.gallery || [];
        const first = gallery
          .filter((g) => g.url)
          .sort((x, y) => Number(x.id) - Number(y.id))[0];
        return first?.url || null;
      })
      .catch(() => null);
    altCache.set(productId, p);
  }
  return p;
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
  const [altSrc, setAltSrc] = React.useState<string | null>(null);
  const [altReady, setAltReady] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const requestAlt = React.useCallback(() => {
    if (!product.image) return;
    loadAltImage(product.productId).then((url) => url && setAltSrc(url));
  }, [product.productId, product.image]);
  const wantAlt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch' && !altSrc) requestAlt();
  };
  // Mouse devices: fetch ahead, when the card is about to scroll into view.
  React.useEffect(() => {
    const el = cardRef.current;
    if (!el || layout !== 'grid' || typeof IntersectionObserver === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          io.disconnect();
          requestAlt();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [layout, requestAlt]);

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
    <div ref={cardRef} className="product__list__item__inner group overflow-hidden" onPointerEnter={wantAlt}>
      <a href={product.url} className="product__list__link block">
        <div className={`product__list__image${altReady ? ' has-alt' : ''}`}>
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
          {altSrc && (
            <span className="product__list__alt" aria-hidden="true">
              <Image
                src={altSrc}
                alt=""
                onLoad={() => setAltReady(true)}
                width={imageWidth || 120}
                height={imageHeight || 120}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </span>
          )}
          {flag}
        </div>
        <div className="product__list__info">
          <h3 className="product__list__name">{product.name}</h3>
          <Price price={product.price} />
        </div>
      </a>
      <FavoriteButton productId={product.productId} productName={product.name} />
      {addToCart}
    </div>
  );
};
