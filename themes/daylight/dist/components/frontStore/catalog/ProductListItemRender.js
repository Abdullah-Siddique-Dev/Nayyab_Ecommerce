import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { ProductListAddToCart } from '@components/frontStore/catalog/ProductListAddToCart.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
function Price({ price }) {
    return (React.createElement("div", { className: "product__list__price" },
        React.createElement("span", { className: "regular-price" }, price.regular.text)));
}
export const ProductListItemRender = ({ product, imageWidth, imageHeight, layout = 'grid', showAddToCart = false, customAddToCartRenderer }) => {
    const soldOut = !product.inventory.isInStock;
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
    return (React.createElement("div", { className: "product__list__item__inner group overflow-hidden" },
        React.createElement("a", { href: product.url, className: "product__list__link block" },
            React.createElement("div", { className: "product__list__image" },
                product.image ? (React.createElement(Image, { src: product.image.url, alt: product.image.alt || product.name, width: imageWidth || 120, height: imageHeight || 120, sizes: "(max-width: 768px) 100vw, 33vw" })) : (React.createElement(ProductNoThumbnail, { width: imageWidth, height: imageHeight })),
                flag),
            React.createElement("div", { className: "product__list__info" },
                React.createElement("h3", { className: "product__list__name" }, product.name),
                React.createElement(Price, { price: product.price }))),
        addToCart));
};
