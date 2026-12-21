import Area from '@components/common/Area.js';
import React from 'react';

/** Imara order list shell (overrides core orderList/OrderList): same frame as the account overview. */
export default function OrderList() {
  return (
    <div className="imara-account">
      <Area id="accountPageHeader" noOuter />
      <div className="imara-account__body">
        <Area id="accountPageContent" noOuter />
      </div>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};
