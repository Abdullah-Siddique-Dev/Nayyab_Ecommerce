import Area from '@components/common/Area.js';
import React from 'react';
/** Account settings shell: same frame as Profile, Orders and Favorites. The theme fills both areas. */
export default function AccountSettings() {
    return (React.createElement("div", { className: "imara-account" },
        React.createElement(Area, { id: "accountPageHeader", noOuter: true }),
        React.createElement("div", { className: "imara-account__body" },
            React.createElement(Area, { id: "accountPageContent", noOuter: true }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
