import Area from '@components/common/Area.js';
import { MyAddresses } from '@components/frontStore/customer/MyAddresses.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/** Imara overview: address card around core's address book. */
export default function AccountAddressBook() {
    return (React.createElement("section", { className: "imara-card", id: "addresses" },
        React.createElement("div", { className: "imara-card__head" },
            React.createElement("h2", { className: "imara-card__title" }, _('Addresses'))),
        React.createElement(MyAddresses, null),
        React.createElement(Area, { id: "accountPageAddressBook", noOuter: true })));
}
export const layout = {
    areaId: 'accountPageContent',
    sortOrder: 30
};
