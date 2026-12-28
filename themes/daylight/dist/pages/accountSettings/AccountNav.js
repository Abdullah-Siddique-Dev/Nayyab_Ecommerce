import React from 'react';
import AccountNavBase from '../account+orderList/AccountNav.js';
/* Same account menu as Profile and Orders (see AccountHeader.tsx). */
export default function AccountNav() {
    return React.createElement(AccountNavBase, null);
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 20
};
