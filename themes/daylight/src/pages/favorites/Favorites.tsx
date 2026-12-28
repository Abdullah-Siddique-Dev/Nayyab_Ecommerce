import Area from '@components/common/Area.js';
import React from 'react';

/** Imara favorites shell (overrides imara-favorites' plain shell): same frame as the account overview. */
export default function Favorites() {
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
