import Area from '@components/common/Area.js';
import React from 'react';

/** Account settings shell: same frame as Profile, Orders and Favorites. The theme fills both areas. */
export default function AccountSettings() {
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
