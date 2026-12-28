import { updatePassword } from '@evershop/evershop/customer/services';
import { translate } from '@evershop/evershop/lib/locale/translate/translate';
import { error } from '@evershop/evershop/lib/log';
import { pool } from '@evershop/evershop/lib/postgres';
import { comparePassword, verifyPassword } from '@evershop/evershop/lib/util/passwordHelper';
/**
 * POST /api/customers/me/password  { "current_password", "new_password" }
 * For the signed-in customer only, and only with the right current password.
 * Hashing and the write itself are core's updatePassword service.
 */
/* Three arguments on purpose: with two, EverShop moves on by itself and sends a second response. */
export default async (request, response, _next) => {
    var _a;
    const refuse = (status, message) => response.status(status).json({ error: { status, message } });
    const customer = request.getCurrentCustomer();
    if (!customer)
        return refuse(401, translate('Sign in to change your password'));
    const { current_password: current, new_password: next } = request.body || {};
    if (typeof current !== 'string' || typeof next !== 'string' || !current || !next) {
        return refuse(400, translate('Enter your current and new password'));
    }
    try {
        const { rows } = await pool.query('SELECT "password" FROM "customer" WHERE "customer_id" = $1 AND "status" = 1', [customer.customer_id]);
        if (!rows[0] || !comparePassword(current, rows[0].password)) {
            return refuse(400, translate('Your current password is not correct'));
        }
        try {
            verifyPassword(next);
        }
        catch (e) {
            return refuse(400, translate(e.message));
        }
        await updatePassword(customer.customer_id, next, { routeId: (_a = request.currentRoute) === null || _a === void 0 ? void 0 : _a.id });
        return response.status(200).json({ data: {} });
    }
    catch (e) {
        error(e);
        return refuse(500, translate('Something went wrong. Please try again.'));
    }
};
