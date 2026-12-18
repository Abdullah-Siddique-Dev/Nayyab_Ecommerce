import { _ } from '@evershop/evershop/lib/locale/translate/_';
import React from 'react';
/**
 * Daylight — the blog home title. Replaces core's `blogHome/BlogHomeHeader` by
 * key (page-component rung of the ladder).
 *
 * Core titles the page with a fixed "Blog". A theme cannot ship a dictionary, so
 * a menu that says "Journal" would sit above a page that says "Blog". Same
 * block, same place, a different word, set as this theme's rule label.
 */ export default function BlogHomeHeader() {
    return /*#__PURE__*/ React.createElement("h1", {
        className: "daylight-page-label"
    }, _('Journal'));
}
/* Keep comments outside the object below; see Logo.tsx. */ export const layout = {
    areaId: 'blogListHeader',
    sortOrder: 10
};
