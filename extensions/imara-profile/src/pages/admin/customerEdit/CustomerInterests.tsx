import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/common/ui/Card.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/** Customer page: what this customer said they like, and how many pieces they saved. */
export default function CustomerInterests({
  customer
}: {
  customer?: { interests?: { code: string; name: string }[]; favoriteProductIds?: number[] } | null;
}) {
  const interests = customer?.interests || [];
  const saved = customer?.favoriteProductIds?.length || 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle>{_('Interests')}</CardTitle>
        <CardDescription>
          {saved === 1 ? _('1 saved favorite') : _('${count} saved favorites', { count: String(saved) })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {interests.length === 0 ? (
          <div>{_('This customer has not chosen any interests.')}</div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {interests.map((i) => (
              <span
                key={i.code}
                style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(125, 42, 49, 0.1)' }}
              >
                {_(i.name)}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export const layout = {
  areaId: 'rightSide',
  sortOrder: 20
};

export const query = `
  query Query {
    customer(id: getContextValue("customerUuid", null)) {
      interests {
        code
        name
      }
      favoriteProductIds
    }
  }
`;
