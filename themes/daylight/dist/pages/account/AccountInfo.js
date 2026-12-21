import AccountInfo from '@components/frontStore/customer/AccountInfo.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/** Imara overview: profile card around core's account information form. */
export default function AccountInfoBlock() {
    return (React.createElement("section", { className: "imara-card", id: "profile" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Profile'))),
        React.createElement(AccountInfo, null)));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 20
};
