import { PageHeading } from '@components/admin/PageHeading.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/common/ui/Card.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
const GROUPS = [
    { key: 'occasion', title: 'Occasions' },
    { key: 'fabric', title: 'Fabrics' },
    { key: 'length', title: 'Lengths' }
];
const CSS = `
.imr-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr));gap:1rem}
.imr-tile__value{font-size:2rem;font-weight:600;line-height:1.15}
.imr-soft{opacity:.68;font-size:.875rem}
.imr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:1rem;margin-top:1rem;align-items:start}
.imr-bars{display:grid;gap:.85rem;margin:0;padding:0;list-style:none}
.imr-bar__top{display:flex;justify-content:space-between;gap:1rem;margin-bottom:.3rem}
.imr-bar__top a{text-decoration:underline;text-underline-offset:3px}
.imr-bar__value{font-variant-numeric:tabular-nums;white-space:nowrap}
.imr-bar__track{height:10px;border-bottom:1px solid rgba(128,128,128,.25)}
.imr-bar__fill{height:100%;background:#9a3b43;border-radius:0 4px 4px 0}
.imr-cols{display:flex;gap:.75rem;margin:0;padding:0;list-style:none}
.imr-col{flex:1;text-align:center;min-width:0}
.imr-col__plot{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:10rem;border-bottom:1px solid rgba(128,128,128,.35)}
.imr-col__fill{width:min(2.25rem,100%);background:#9a3b43;border-radius:4px 4px 0 0}
`;
function Bars({ rows, max }) {
    return (React.createElement("ul", { className: "imr-bars" }, rows.map((r) => (React.createElement("li", { key: r.key, title: r.note },
        React.createElement("div", { className: "imr-bar__top" },
            React.createElement("span", null, r.label),
            React.createElement("span", { className: "imr-bar__value" },
                r.value,
                r.note && React.createElement("span", { className: "imr-soft" },
                    " \u00B7 ",
                    r.note))),
        React.createElement("div", { className: "imr-bar__track", "aria-hidden": "true" }, r.value > 0 && React.createElement("div", { className: "imr-bar__fill", style: { width: `${(r.value / max) * 100}%` } })))))));
}
const percent = (n, of) => `${of ? Math.round((n / of) * 100) : 0}%`;
export default function InterestReport({ interestReport: r }) {
    /* One scale for all three groups, so bars can be compared across cards. */
    const maxInterest = Math.max(1, ...r.interests.map((i) => i.customers));
    const maxSaves = Math.max(1, ...r.topFavorites.map((f) => f.saves));
    const maxSignups = Math.max(1, ...r.signups.map((s) => s.customers));
    const tiles = [
        { label: _('Customers'), value: String(r.customers), note: _('All accounts') },
        {
            label: _('Chose interests'),
            value: percent(r.customersWithInterests, r.customers),
            note: _('${count} of ${total} customers', {
                count: String(r.customersWithInterests),
                total: String(r.customers)
            })
        },
        {
            label: _('Interests per customer'),
            value: r.customersWithInterests ? (r.choices / r.customersWithInterests).toFixed(1) : '0',
            note: _('Average, among those who chose')
        },
        { label: _('Saved favorites'), value: String(r.favorites), note: _('All customers together') }
    ];
    const month = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' });
    return (React.createElement("div", null,
        React.createElement("style", null, CSS),
        React.createElement(PageHeading, { heading: _('Customer interests') }),
        React.createElement("div", { className: "imr-tiles" }, tiles.map((t) => (React.createElement(Card, { key: t.label },
            React.createElement(CardContent, null,
                React.createElement("div", null, t.label),
                React.createElement("div", { className: "imr-tile__value" }, t.value),
                React.createElement("div", { className: "imr-soft" }, t.note)))))),
        React.createElement("div", { className: "imr-grid" },
            GROUPS.map((g) => (React.createElement(Card, { key: g.key },
                React.createElement(CardHeader, null,
                    React.createElement(CardTitle, null, _(g.title)),
                    React.createElement(CardDescription, null, _('Customers who chose each, and share of those with interests'))),
                React.createElement(CardContent, null,
                    React.createElement(Bars, { max: maxInterest, rows: r.interests
                            .filter((i) => i.group === g.key)
                            .map((i) => ({
                            key: i.name,
                            label: _(i.name),
                            value: i.customers,
                            note: percent(i.customers, r.customersWithInterests)
                        })) }))))),
            React.createElement(Card, null,
                React.createElement(CardHeader, null,
                    React.createElement(CardTitle, null, _('Most saved products')),
                    React.createElement(CardDescription, null, _('Times each product is in a favorites list'))),
                React.createElement(CardContent, null, r.topFavorites.length === 0 ? (React.createElement("div", null, _('No product has been saved yet.'))) : (React.createElement(Bars, { max: maxSaves, rows: r.topFavorites.map((f) => ({
                        key: f.sku,
                        label: (React.createElement(React.Fragment, null,
                            React.createElement("a", { href: f.editUrl }, f.name),
                            " ",
                            React.createElement("span", { className: "imr-soft" }, f.sku))),
                        value: f.saves
                    })) })))),
            React.createElement(Card, null,
                React.createElement(CardHeader, null,
                    React.createElement(CardTitle, null, _('New customers')),
                    React.createElement(CardDescription, null, _('Accounts created per month, last six months'))),
                React.createElement(CardContent, null,
                    React.createElement("ul", { className: "imr-cols" }, r.signups.map((s) => (React.createElement("li", { key: s.month, className: "imr-col" },
                        React.createElement("div", { className: "imr-col__plot" },
                            React.createElement("span", null, s.customers),
                            s.customers > 0 && (React.createElement("div", { className: "imr-col__fill", style: { height: `${(s.customers / maxSignups) * 82}%` } }))),
                        React.createElement("span", { className: "imr-soft" }, month(s.month)))))))))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
export const query = `
  query Query {
    interestReport {
      customers
      customersWithInterests
      choices
      favorites
      interests {
        name
        group
        customers
      }
      topFavorites {
        name
        sku
        saves
        editUrl
      }
      signups {
        month
        customers
      }
    }
  }
`;
