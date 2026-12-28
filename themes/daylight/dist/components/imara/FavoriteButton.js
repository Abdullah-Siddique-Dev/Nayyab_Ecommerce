import { toast } from '@components/common/ui/Sonner.js';
import { useCustomer } from '@components/frontStore/customer/CustomerContext.jsx';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
import { Heart } from 'lucide-react';
import React, { useState } from 'react';
import { isFavorite, loginUrlFor, toggleFavorite, useFavoritesVersion } from './favorites.js';
/* The card is also drawn in page-builder previews, which have no
 * CustomerProvider; useCustomer throws there. useContext runs either way, so
 * hook order is stable. */
function useCustomerSafe() {
    try {
        return useCustomer().customer;
    }
    catch (_a) {
        return undefined;
    }
}
/**
 * Heart toggle. Signed-in customers save/remove in place; guests are sent to
 * sign in and brought back to the page they were on.
 *
 *   variant="icon"   round button over a product photo (cards)
 *   variant="full"   wide outlined button under Add to cart (product page)
 */
export function FavoriteButton({ productId, productName, variant = 'icon' }) {
    useFavoritesVersion();
    const customer = useCustomerSafe();
    const [busy, setBusy] = useState(false);
    const saved = !!customer && isFavorite(productId);
    const onClick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!customer) {
            window.location.href = loginUrlFor(window.location.pathname + window.location.search);
            return;
        }
        if (busy)
            return;
        setBusy(true);
        try {
            const now = await toggleFavorite(productId);
            toast.success(now ? _('Added to favorites') : _('Removed from favorites'));
        }
        catch (_a) {
            toast.error(_('Something went wrong. Please try again.'));
        }
        finally {
            setBusy(false);
        }
    };
    const label = saved ? _('Remove from favorites') : _('Add to favorites');
    return (React.createElement("button", { type: "button", className: `imara-fav-btn imara-fav-btn--${variant}${saved ? ' is-saved' : ''}`, onClick: onClick, "aria-pressed": saved, "aria-label": productName ? `${label}: ${productName}` : label, title: label, disabled: busy },
        React.createElement(Heart, { "aria-hidden": "true" }),
        variant === 'full' && React.createElement("span", null, saved ? _('Saved to favorites') : _('Favorite'))));
}
