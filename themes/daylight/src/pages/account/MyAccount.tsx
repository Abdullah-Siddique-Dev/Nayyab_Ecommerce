import Area from '@components/common/Area.js';
import React from 'react';

/**
 * Imara account shell (overrides core account/MyAccount). Same Areas as core,
 * laid out as: welcome header across the top, side menu on the left, the
 * dashboard sections on the right. Phones: one column, the menu becomes a
 * scrolling tab row.
 */
export default function MyAccount() {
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
