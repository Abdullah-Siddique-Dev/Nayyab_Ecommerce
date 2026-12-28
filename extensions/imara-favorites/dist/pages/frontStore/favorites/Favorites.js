import Area from '@components/common/Area.js';
import React from 'react';
/**
 * Favorites page shell: same account frame as Overview and Orders. The theme
 * fills accountPageHeader (header + menu) and accountPageContent (the grid).
 */
export default function Favorites() {
    return (React.createElement("div", { className: "account mx-auto max-w-2xl py-10" },
        React.createElement(Area, { id: "accountPageHeader", noOuter: true }),
        React.createElement("div", { className: "mt-8" },
            React.createElement(Area, { id: "accountPageContent", noOuter: true }))));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
