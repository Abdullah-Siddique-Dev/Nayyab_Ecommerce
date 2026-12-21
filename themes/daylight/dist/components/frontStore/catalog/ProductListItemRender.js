import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { ProductListAddToCart } from '@components/frontStore/catalog/ProductListAddToCart.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
function Price({ price }) {
    return (React.createElement("div", { className: "product__list__price" },
        React.createElement("span", { className: "regular-price" }, price.regular.text)));
}
/**
 * Hover photo. Lists only carry the main image, so on the first mouse-over the
 * card asks /api/graphql for the product's other photos and keeps the first
 * uploaded one (lowest id): for the catalog that is the "-2" model shot.
 * Cached per product for the page's life; touch screens never fetch (no hover).
 */
const altCache = new Map();
function loadAltImage(productId) {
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
            var _a, _b;
            const gallery = ((_b = (_a = json === null || json === void 0 ? void 0 : json.data) === null || _a === void 0 ? void 0 : _a.product) === null || _b === void 0 ? void 0 : _b.gallery) || [];
            const first = gallery
                .filter((g) => g.url)
                .sort((x, y) => Number(x.id) - Number(y.id))[0];
            return (first === null || first === void 0 ? void 0 : first.url) || null;
        })
            .catch(() => null);
        altCache.set(productId, p);
    }
    return p;
}
export const ProductListItemRender = ({ product, imageWidth, imageHeight, layout = 'grid', showAddToCart = false, customAddToCartRenderer }) => {
    const soldOut = !product.inventory.isInStock;
    const [altSrc, setAltSrc] = React.useState(null);
    const wantAlt = (e) => {
        if (e.pointerType === 'touch' || altSrc || !product.image)
            return;
        loadAltImage(product.productId).then((url) => url && setAltSrc(url));
    };
    const addToCart = showAddToCart && (React.createElement("div", { className: "product__list__actions" }, customAddToCartRenderer ? (customAddToCartRenderer(product)) : (React.createElement(ProductListAddToCart, { product: product, variant: "outline", className: "w-full" }))));
    const flag = soldOut ? (React.createElement("span", { className: "daylight-card__flag" }, _('Sold out'))) : null;
    if (layout === 'list') {
        return (React.createElement("div", { className: "product__list__item__inner group relative flex gap-5 overflow-hidden" },
            React.createElement("a", { href: product.url, className: "product__list__image relative w-32 flex-shrink-0" },
                product.image ? (React.createElement(Image, { src: product.image.url, alt: product.image.alt || product.name, width: imageWidth || 160, height: imageHeight || 160, loading: "lazy", sizes: "160px" })) : (React.createElement(ProductNoThumbnail, { width: imageWidth, height: imageHeight })),
                flag),
            React.createElement("div", { className: "product__list__info flex flex-1 flex-col justify-center" },
                React.createElement("h3", { className: "product__list__name" },
                    React.createElement("a", { href: product.url }, product.name)),
                React.createElement("div", { className: "product__list__sku text-sm text-muted-foreground" }, _('SKU ${sku}', { sku: product.sku })),
                React.createElement(Price, { price: product.price }),
                addToCart)));
    }
    return (React.createElement("div", { className: "product__list__item__inner group overflow-hidden", onPointerEnter: wantAlt },
        React.createElement("a", { href: product.url, className: "product__list__link block" },
            React.createElement("div", { className: `product__list__image${altSrc ? ' has-alt' : ''}` },
                product.image ? (React.createElement(Image, { src: product.image.url, alt: product.image.alt || product.name, width: imageWidth || 120, height: imageHeight || 120, sizes: "(max-width: 768px) 100vw, 33vw" })) : (React.createElement(ProductNoThumbnail, { width: imageWidth, height: imageHeight })),
                altSrc && (React.createElement("span", { className: "product__list__alt", "aria-hidden": "true" },
                    React.createElement(Image, { src: altSrc, alt: "", width: imageWidth || 120, height: imageHeight || 120, sizes: "(max-width: 768px) 100vw, 33vw" }))),
                flag),
            React.createElement("div", { className: "product__list__info" },
                React.createElement("h3", { className: "product__list__name" }, product.name),
                React.createElement(Price, { price: product.price }))),
        addToCart));
};
