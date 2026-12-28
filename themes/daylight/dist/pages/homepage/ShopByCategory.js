import { Image } from '@components/common/Image.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
export default function ShopByCategory({ categories }) {
    const items = ((categories === null || categories === void 0 ? void 0 : categories.items) || []).filter((c) => { var _a, _b, _c, _d, _e; return c && c.url && (((_a = c.image) === null || _a === void 0 ? void 0 : _a.url) || ((_e = (_d = (_c = (_b = c.products) === null || _b === void 0 ? void 0 : _b.items) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.image) === null || _e === void 0 ? void 0 : _e.url)); }).sort((a, b) => a.categoryId - b.categoryId);
    if (!items.length)
        return null;
    return (React.createElement("section", { className: "imara-cats", "aria-labelledby": "imara-cats-title" },
        React.createElement("div", { className: "imara-cats__head" },
            React.createElement("h2", { id: "imara-cats-title", className: "imara-cats__title" }, _('Shop by category')),
            React.createElement("a", { className: "imara-cats__all", href: "/products" }, _('Shop all'))),
        React.createElement("ul", { className: `imara-cats__grid imara-cats__grid--${Math.min(items.length, 4)}` }, items.map((c) => {
            var _a, _b, _c, _d, _e;
            const photo = ((_a = c.image) === null || _a === void 0 ? void 0 : _a.url) ? c.image : (_d = (_c = (_b = c.products) === null || _b === void 0 ? void 0 : _b.items) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.image;
            const total = ((_e = c.products) === null || _e === void 0 ? void 0 : _e.total) || 0;
            return (React.createElement("li", { key: c.categoryId, className: "imara-cats__item" },
                React.createElement("a", { href: c.url, className: "imara-cats__link" },
                    React.createElement("span", { className: "imara-cats__media" },
                        React.createElement(Image, { src: photo.url, alt: photo.alt || c.name, width: 900, height: 1200, sizes: "(max-width: 899px) 80vw, 33vw", loading: "lazy" })),
                    React.createElement("span", { className: "imara-cats__name" }, c.name),
                    total > 0 && (React.createElement("span", { className: "imara-cats__count" }, total === 1 ? _('1 style') : _('${count} styles', { count: String(total) }))))));
        }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 25
};
export const query = `
  query Query {
    categories(filters: [{ key: "limit", operation: eq, value: "6" }]) {
      items {
        categoryId
        name
        url
        image {
          url
          alt
        }
        products(filters: [{ key: "limit", operation: eq, value: "1" }]) {
          total
          items {
            name
            image {
              url
              alt
            }
          }
        }
      }
    }
  }
`;
