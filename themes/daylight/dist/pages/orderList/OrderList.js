import Area from '@components/common/Area.js';
import React from 'react';
/** Imara order list shell (overrides core orderList/OrderList): same frame as the account overview. */
export default function OrderList() {
    return (React.createElement("div", { className: "imara-account" },
        React.createElement(Area, { id: "accountPageHeader", noOuter: true }),
        React.createElement("div", { className: "imara-account__body" },
            React.createElement(Area, { id: "accountPageContent", noOuter: true }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
