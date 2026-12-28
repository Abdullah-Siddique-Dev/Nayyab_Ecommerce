import { setContextValue } from '@evershop/evershop/graphql/services';
import { translate } from '@evershop/evershop/lib/locale/translate/translate';
import { buildUrl } from '@evershop/evershop/lib/router';
/**
 * /account/favorites: signed-in customers only; guests go to the sign-in page
 * and come back here afterwards.
 */
export default (request, response, next) => {
    if (!request.isCustomerLoggedIn()) {
        response.redirect(`${buildUrl('login')}?redirect=${encodeURIComponent('/account/favorites')}`);
        return;
    }
    setContextValue(request, 'pageInfo', {
        title: translate('Favorites'),
        description: translate('Products you have saved')
    });
    next();
};
