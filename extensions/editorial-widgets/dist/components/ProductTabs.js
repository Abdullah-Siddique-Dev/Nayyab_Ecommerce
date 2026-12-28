import { WidgetEmptyState, isPageBuilderActive } from '@components/common/page-builder/index.js';
import { ProductList } from '@components/frontStore/catalog/ProductList.js';
import React, { useCallback, useEffect, useRef, useState } from 'react';
export default function ProductTabs({ collectionStackWidget }) {
    var _a;
    const rows = (collectionStackWidget === null || collectionStackWidget === void 0 ? void 0 : collectionStackWidget.rows) || [];
    const columns = (collectionStackWidget === null || collectionStackWidget === void 0 ? void 0 : collectionStackWidget.countPerRow) || 4;
    const [active, setActive] = useState(0);
    const [inPb, setInPb] = useState(false);
    const [edges, setEdges] = useState({ start: true, end: false });
    const panels = useRef({});
    useEffect(() => {
        setInPb(isPageBuilderActive());
    }, []);
    /* The product row of the active tab scrolls sideways (CSS scroll-snap);
     * the arrows move it by most of a screen and grey out at either end. */
    const activeId = (_a = rows[Math.min(active, Math.max(rows.length - 1, 0))]) === null || _a === void 0 ? void 0 : _a.id;
    const scroller = useCallback(() => {
        const panel = activeId ? panels.current[activeId] : null;
        return (panel === null || panel === void 0 ? void 0 : panel.querySelector('.ed-rail > div')) || null;
    }, [activeId]);
    const measure = useCallback(() => {
        const el = scroller();
        if (!el)
            return;
        const max = el.scrollWidth - el.clientWidth;
        const pos = Math.abs(el.scrollLeft);
        setEdges({ start: pos <= 2, end: pos >= max - 2 });
    }, [scroller]);
    useEffect(() => {
        const el = scroller();
        if (!el)
            return undefined;
        measure();
        el.addEventListener('scroll', measure, { passive: true });
        window.addEventListener('resize', measure);
        return () => {
            el.removeEventListener('scroll', measure);
            window.removeEventListener('resize', measure);
        };
    }, [scroller, measure]);
    const nudge = (dir) => {
        const el = scroller();
        if (!el)
            return;
        const rtl = getComputedStyle(el).direction === 'rtl';
        el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.85, behavior: 'smooth' });
    };
    if (!rows.length) {
        return inPb ? (React.createElement(WidgetEmptyState, { type: "editorial_product_tabs", title: "Product tabs", hint: "Add up to three collections in settings. Each becomes a tab." })) : null;
    }
    const current = rows[Math.min(active, rows.length - 1)];
    const uid = rows[0].id;
    const label = (current.viewAllLabel || '').replace(/\s*→\s*$/, '');
    const onKey = (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')
            return;
        e.preventDefault();
        const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + rows.length) % rows.length;
        setActive(next);
        const btn = document.getElementById(`ed-tab-${uid}-${next}`);
        btn === null || btn === void 0 ? void 0 : btn.focus();
    };
    return (React.createElement("section", { className: "ed-tabs" },
        React.createElement("div", { className: "ed-tabs__head" },
            rows.length > 1 ? (React.createElement("div", { className: "ed-tabs__list", role: "tablist", onKeyDown: onKey }, rows.map((row, i) => (React.createElement("button", { key: row.id, id: `ed-tab-${uid}-${i}`, type: "button", role: "tab", "aria-selected": i === active, "aria-controls": `ed-panel-${row.id}`, tabIndex: i === active ? 0 : -1, className: `ed-tabs__tab${i === active ? ' is-active' : ''}`, onClick: () => setActive(i) }, row.title))))) : (React.createElement("h2", { className: "ed-section-title" }, current.title)),
            React.createElement("div", { className: "ed-tabs__tools" },
                current.viewAllLink && (React.createElement("a", { className: "ed-tabs__all", href: current.viewAllLink }, label || 'View all')),
                React.createElement("button", { type: "button", className: "ed-rail__arrow", "aria-label": "Previous products", disabled: edges.start, onClick: () => nudge(-1) },
                    React.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" },
                        React.createElement("path", { d: "M15 5l-7 7 7 7" }))),
                React.createElement("button", { type: "button", className: "ed-rail__arrow", "aria-label": "Next products", disabled: edges.end, onClick: () => nudge(1) },
                    React.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" },
                        React.createElement("path", { d: "M9 5l7 7-7 7" }))))),
        rows.map((row, i) => (React.createElement("div", { key: row.id, id: `ed-panel-${row.id}`, role: rows.length > 1 ? 'tabpanel' : undefined, className: "ed-tabs__panel", hidden: i !== active, ref: (el) => {
                panels.current[row.id] = el;
            } },
            row.subText && React.createElement("p", { className: "ed-tabs__sub" }, row.subText),
            React.createElement("div", { className: "ed-rail", style: { '--ed-rail-cols': columns } },
                React.createElement(ProductList, { products: row.products, gridColumns: columns, layout: "grid", showAddToCart: false })))))));
}
export const query = `
  query Query($collections: JSON, $productCount: Int, $countPerRow: Int, $divider: Boolean) {
    collectionStackWidget(
      collections: $collections
      productCount: $productCount
      countPerRow: $countPerRow
      divider: $divider
    ) {
      rows {
        id
        title
        subText
        viewAllLink
        viewAllLabel
        products {
          ...Product
        }
      }
      productCount
      countPerRow
    }
  }
`;
export const fragments = `
  fragment Product on Product {
    productId
    name
    sku
    variantGroupId
    price {
      regular {
        value
        text
      }
      special {
        value
        text
      }
    }
    inventory {
      isInStock
    }
    image {
      alt
      url
    }
    url
  }
`;
export const variables = `{
  collections: getWidgetSetting("collections", []),
  productCount: getWidgetSetting("productCount", 10),
  countPerRow: getWidgetSetting("countPerRow", 4),
  divider: getWidgetSetting("divider", false)
}`;
