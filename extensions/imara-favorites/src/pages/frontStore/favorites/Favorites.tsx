import Area from '@components/common/Area.js';
import React from 'react';

/**
 * Favorites page shell: same account frame as Overview and Orders. The theme
 * fills accountPageHeader (header + menu) and accountPageContent (the grid).
 */
export default function Favorites() {
  return (
    <div className="account mx-auto max-w-2xl py-10">
      <Area id="accountPageHeader" noOuter />
      <div className="mt-8">
        <Area id="accountPageContent" noOuter />
      </div>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};
