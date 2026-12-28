import { NavigationItem } from '@components/admin/NavigationItem.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { BarChart3 } from 'lucide-react';
import React from 'react';

/** "Interests" in the admin menu, under Customers. */
export default function InterestsMenuItem({ interestsUrl }: { interestsUrl: string }) {
  return <NavigationItem Icon={BarChart3} title={_('Interests')} url={interestsUrl} />;
}

export const layout = {
  areaId: 'customerMenuGroup',
  sortOrder: 20
};

export const query = `
  query Query {
    interestsUrl: url(routeId: "interestReport")
  }
`;
