import { setContextValue } from '@evershop/evershop/graphql/services';
import { translate } from '@evershop/evershop/lib/locale/translate/translate';
import { buildUrl } from '@evershop/evershop/lib/router';
/**
 * /account/settings: signed-in customers only; guests go to the sign-in page
 * and come back here afterwards.
 */
export default (request, response, next) => {
    if (!request.isCustomerLoggedIn()) {
        response.redirect(`${buildUrl('login')}?redirect=${encodeURIComponent('/account/settings')}`);
        return;
    }
    setContextValue(request, 'pageInfo', {
        title: translate('Account settings'),
        description: translate('Your details, password and addresses')
    });
    next();
};
