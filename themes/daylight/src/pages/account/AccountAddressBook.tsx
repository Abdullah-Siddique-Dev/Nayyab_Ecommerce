import Area from '@components/common/Area.js';
import { MyAddresses } from '@components/frontStore/customer/MyAddresses.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';

/** Imara overview: address card around core's address book. */
export default function AccountAddressBook() {
  return (
    <section className="imara-card" id="addresses">
      <div className="imara-card__head">
        <h2 className="imara-card__title">{_('Addresses')}</h2>
      </div>
      <MyAddresses />
      <Area id="accountPageAddressBook" noOuter />
    </section>
  );
}

export const layout = {
  areaId: 'accountPageContent',
  sortOrder: 30
};
