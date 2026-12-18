import { Image } from '@components/common/Image.js';
import { ProductNoThumbnail } from '@components/common/ProductNoThumbnail.js';
import { ProductListAddToCart } from '@components/frontStore/catalog/ProductListAddToCart.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
function Price({ price }) {
    return /*#__PURE__*/ React.createElement("div", {
        className: "product__list__price"
    }, /*#__PURE__*/ React.createElement("span", {
        className: "regular-price"
    }, price.regular.text));
}
export const ProductListItemRender = ({ product, imageWidth, imageHeight, layout = 'grid', showAddToCart = false, customAddToCartRenderer })=>{
    const soldOut = !product.inventory.isInStock;
    const addToCart = showAddToCart && /*#__PURE__*/ React.createElement("div", {
        className: "product__list__actions"
    }, customAddToCartRenderer ? customAddToCartRenderer(product) : /*#__PURE__*/ React.createElement(ProductListAddToCart, {
        product: product,
        variant: "outline",
        className: "w-full"
    }));
    const flag = soldOut ? /*#__PURE__*/ React.createElement("span", {
        className: "daylight-card__flag"
    }, _('Sold out')) : null;
    if (layout === 'list') {
        return /*#__PURE__*/ React.createElement("div", {
            className: "product__list__item__inner group relative flex gap-5 overflow-hidden"
        }, /*#__PURE__*/ React.createElement("a", {
            href: product.url,
            className: "product__list__image relative w-32 flex-shrink-0"
        }, product.image ? /*#__PURE__*/ React.createElement(Image, {
            src: product.image.url,
            alt: product.image.alt || product.name,
            width: imageWidth || 160,
            height: imageHeight || 160,
            loading: "lazy",
            sizes: "160px"
        }) : /*#__PURE__*/ React.createElement(ProductNoThumbnail, {
            width: imageWidth,
            height: imageHeight
        }), flag), /*#__PURE__*/ React.createElement("div", {
            className: "product__list__info flex flex-1 flex-col justify-center"
        }, /*#__PURE__*/ React.createElement("h3", {
            className: "product__list__name"
        }, /*#__PURE__*/ React.createElement("a", {
            href: product.url
        }, product.name)), /*#__PURE__*/ React.createElement("div", {
            className: "product__list__sku text-sm text-muted-foreground"
        }, _('SKU ${sku}', {
            sku: product.sku
        })), /*#__PURE__*/ React.createElement(Price, {
            price: product.price
        }), addToCart));
    }
    return /*#__PURE__*/ React.createElement("div", {
        className: "product__list__item__inner group overflow-hidden"
    }, /*#__PURE__*/ React.createElement("a", {
        href: product.url,
        className: "product__list__link block"
    }, /*#__PURE__*/ React.createElement("div", {
        className: "product__list__image"
    }, product.image ? /*#__PURE__*/ React.createElement(Image, {
        src: product.image.url,
        alt: product.image.alt || product.name,
        width: imageWidth || 120,
        height: imageHeight || 120,
        sizes: "(max-width: 768px) 100vw, 33vw"
    }) : /*#__PURE__*/ React.createElement(ProductNoThumbnail, {
        width: imageWidth,
        height: imageHeight
    }), flag), /*#__PURE__*/ React.createElement("div", {
        className: "product__list__info"
    }, /*#__PURE__*/ React.createElement("h3", {
        className: "product__list__name"
    }, product.name), /*#__PURE__*/ React.createElement(Price, {
        price: product.price
    }))), addToCart);
};
