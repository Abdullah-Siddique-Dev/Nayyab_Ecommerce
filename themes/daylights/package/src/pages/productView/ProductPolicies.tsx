import { Metafield } from '@components/common/metafield/index.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/**
 * Daylight — Returns and Shipping rows under the buy box.
 *
 * Additive component in core's `productPageMiddleRight` Area. The copy is
 * merchant data, not theme source: two shop metafields in the `daylight`
 * namespace, declared in theme.json `metafieldDefinitions` and edited in the
 * admin. A row whose field is empty is not drawn at all. Native `<details>`, so
 * it opens and closes with no script and works from the keyboard.
 *
 * It carries its own `query` because shop metafields are only available to a
 * component that selects them (there is no site-wide Setting context).
 */
interface PoliciesSetting {
  metafields?: { namespace: string; key: string; type?: string | null; value?: unknown }[];
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="daylight-policy">
      <summary className="daylight-policy__title">{title}</summary>
      <div className="daylight-policy__body">{children}</div>
    </details>
  );
}

export default function ProductPolicies({ setting }: { setting?: PoliciesSetting }): React.ReactElement {
  return (
    <div className="daylight-policies">
      <Metafield
        owner="shop"
        namespace="daylight"
        fieldKey="returns"
        entity={setting}
        render={(value) => (
          <Row title={_('Returns')}>
            <p>{String(value)}</p>
          </Row>
        )}
      />
      <Metafield
        owner="shop"
        namespace="daylight"
        fieldKey="shipping"
        entity={setting}
        render={(value) => (
          <Row title={_('Shipping')}>
            <p>{String(value)}</p>
          </Row>
        )}
      />
    </div>
  );
}

/* Keep comments outside the object below; see Logo.tsx. */
export const layout = {
  areaId: 'productPageMiddleRight',
  sortOrder: 40
};

export const query = `
  query Query {
    setting {
      metafields(namespace: "daylight") {
        namespace
        key
        type
        value
      }
    }
  }
`;
