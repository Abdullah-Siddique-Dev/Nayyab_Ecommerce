import React from 'react';
import AccountHeaderBase from '../account+orderList/AccountHeader.js';
/* Same account header as Overview and Orders. EverShop reads `layout` from
 * this file's text, so it is declared here rather than re-exported. */
export default function AccountHeader() {
    return React.createElement(AccountHeaderBase, null);
}
export const layout = {
    areaId: 'accountPageHeader',
    sortOrder: 10
};
