import Area from '@components/common/Area.js';
import React from 'react';
/** Imara favorites shell (overrides imara-favorites' plain shell): same frame as the account overview. */
export default function Favorites() {
    return (React.createElement("div", { className: "imara-account" },
        React.createElement(Area, { id: "accountPageHeader", noOuter: true }),
        React.createElement("div", { className: "imara-account__body" },
            React.createElement(Area, { id: "accountPageContent", noOuter: true }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
