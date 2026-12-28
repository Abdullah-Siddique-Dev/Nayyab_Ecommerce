import { ProductListItemRender } from '@components/frontStore/catalog/ProductListItemRender.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
/**
 * Profile: products not saved yet, best match with the customer's interests
 * first. Same rail as the landing page: swipe, or use the arrows.
 */
export default function NextFavorite({ me }) {
    const products = (me === null || me === void 0 ? void 0 : me.recommendedProducts) || [];
    const rail = useRef(null);
    const [edges, setEdges] = useState({ start: true, end: false });
    const measure = useCallback(() => {
        const el = rail.current;
        if (!el)
            return;
        const pos = Math.abs(el.scrollLeft);
        setEdges({ start: pos <= 2, end: pos >= el.scrollWidth - el.clientWidth - 2 });
    }, []);
    useEffect(() => {
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [measure, products.length]);
    if (products.length === 0)
        return null;
    const nudge = (dir) => {
        const el = rail.current;
        if (!el)
            return;
        const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
        el.scrollBy({ left: dir * rtl * el.clientWidth * 0.8, behavior: 'smooth' });
    };
    return (React.createElement("section", { className: "imara-card", id: "next-favorite" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Find your next favorite')),
            React.createElement("div", { className: "imara-card__arrows" },
                React.createElement("button", { type: "button", className: "ed-rail__arrow", "aria-label": _('Previous products'), disabled: edges.start, onClick: () => nudge(-1) },
                    React.createElement(ChevronLeft, { "aria-hidden": "true" })),
                React.createElement("button", { type: "button", className: "ed-rail__arrow", "aria-label": _('Next products'), disabled: edges.end, onClick: () => nudge(1) },
                    React.createElement(ChevronRight, { "aria-hidden": "true" })))),
        React.createElement("div", { className: "ed-rail", style: { '--ed-rail-cols': 3 } },
            React.createElement("div", { ref: rail, onScroll: measure }, products.map((product) => (React.createElement("div", { key: product.productId },
                React.createElement(ProductListItemRender, { product: product, imageWidth: 400, imageHeight: 533 }))))))));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 15
};
export const query = `
  query Query {
    me: currentCustomer {
      recommendedProducts(limit: 10) {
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
