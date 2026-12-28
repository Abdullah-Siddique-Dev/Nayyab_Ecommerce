import React from 'react';
import AccountNavBase from '../account+orderList/AccountNav.js';

/* Same account menu as Overview and Orders (see AccountHeader.tsx). */
export default function AccountNav() {
  return <AccountNavBase />;
}

export const layout = {
  areaId: 'accountPageHeader',
  sortOrder: 20
};
