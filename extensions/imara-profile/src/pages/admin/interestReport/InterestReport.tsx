import { PageHeading } from '@components/admin/PageHeading.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/common/ui/Card.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Admin > Customers > Interests: headline totals, how many customers chose
 * each interest (by group), the most saved products, and sign-ups per month.
 * Bars are plain HTML in one colour with the figure printed beside each, so
 * the page reads without hover and needs no chart library.
 */
interface Report {
  customers: number;
  customersWithInterests: number;
  choices: number;
  favorites: number;
  interests: { name: string; group: string; customers: number }[];
  topFavorites: { name: string; sku: string; saves: number; editUrl: string }[];
  signups: { month: string; customers: number }[];
}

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

function Bars({ rows, max }: { rows: { key: string; label: React.ReactNode; value: number; note?: string }[]; max: number }) {
  return (
    <ul className="imr-bars">
      {rows.map((r) => (
        <li key={r.key} title={r.note}>
          <div className="imr-bar__top">
            <span>{r.label}</span>
            <span className="imr-bar__value">
              {r.value}
              {r.note && <span className="imr-soft"> · {r.note}</span>}
            </span>
          </div>
          <div className="imr-bar__track" aria-hidden="true">
            {r.value > 0 && <div className="imr-bar__fill" style={{ width: `${(r.value / max) * 100}%` }} />}
          </div>
        </li>
      ))}
    </ul>
  );
}

const percent = (n: number, of: number) => `${of ? Math.round((n / of) * 100) : 0}%`;

export default function InterestReport({ interestReport: r }: { interestReport: Report }) {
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
  const month = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' });

  return (
    <div>
      <style>{CSS}</style>
      <PageHeading heading={_('Customer interests')} />
      <div className="imr-tiles">
        {tiles.map((t) => (
          <Card key={t.label}>
            <CardContent>
              <div>{t.label}</div>
              <div className="imr-tile__value">{t.value}</div>
              <div className="imr-soft">{t.note}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="imr-grid">
        {GROUPS.map((g) => (
          <Card key={g.key}>
            <CardHeader>
              <CardTitle>{_(g.title)}</CardTitle>
              <CardDescription>{_('Customers who chose each, and share of those with interests')}</CardDescription>
            </CardHeader>
            <CardContent>
              <Bars
                max={maxInterest}
                rows={r.interests
                  .filter((i) => i.group === g.key)
                  .map((i) => ({
                    key: i.name,
                    label: _(i.name),
                    value: i.customers,
                    note: percent(i.customers, r.customersWithInterests)
                  }))}
              />
            </CardContent>
          </Card>
        ))}
        <Card>
          <CardHeader>
            <CardTitle>{_('Most saved products')}</CardTitle>
            <CardDescription>{_('Times each product is in a favorites list')}</CardDescription>
          </CardHeader>
          <CardContent>
            {r.topFavorites.length === 0 ? (
              <div>{_('No product has been saved yet.')}</div>
            ) : (
              <Bars
                max={maxSaves}
                rows={r.topFavorites.map((f) => ({
                  key: f.sku,
                  label: (
                    <>
                      <a href={f.editUrl}>{f.name}</a> <span className="imr-soft">{f.sku}</span>
                    </>
                  ),
                  value: f.saves
                }))}
              />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{_('New customers')}</CardTitle>
            <CardDescription>{_('Accounts created per month, last six months')}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="imr-cols">
              {r.signups.map((s) => (
                <li key={s.month} className="imr-col">
                  <div className="imr-col__plot">
                    <span>{s.customers}</span>
                    {s.customers > 0 && (
                      <div className="imr-col__fill" style={{ height: `${(s.customers / maxSignups) * 82}%` }} />
                    )}
                  </div>
                  <span className="imr-soft">{month(s.month)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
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
