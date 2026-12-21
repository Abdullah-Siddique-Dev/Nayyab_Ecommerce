import Area from '@components/common/Area.js';
import React from 'react';
/**
 * Imara account shell (overrides core account/MyAccount). Same Areas as core,
 * laid out as: welcome header across the top, side menu on the left, the
 * dashboard sections on the right. Phones: one column, the menu becomes a
 * scrolling tab row.
 */
export default function MyAccount() {
    return (React.createElement("div", { className: "imara-account" },
        React.createElement(Area, { id: "accountPageHeader", noOuter: true }),
        React.createElement("div", { className: "imara-account__body" },
            React.createElement(Area, { id: "accountPageContent", noOuter: true }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
