import React from 'react';
import AccountHeaderBase, { type AccountHeaderProps } from '../account+orderList/AccountHeader.js';

/* Same account header as Overview and Orders. EverShop reads `layout` and
 * `query` from this file's text, so they are declared here rather than re-exported. */
export default function AccountHeader(props: AccountHeaderProps) {
  return <AccountHeaderBase {...props} />;
}

export const layout = {
  areaId: 'accountPageHeader',
  sortOrder: 10
};

export const query = `
  query Query {
    me: currentCustomer {
      memberSince
    }
  }
`;
