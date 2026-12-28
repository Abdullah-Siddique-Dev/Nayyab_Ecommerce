import { pool } from '@evershop/evershop/lib/postgres';
import { error } from '@evershop/evershop/lib/log';
/**
 * POST /api/customers/me/favorites  { "product_id": 12 }
 * Saves a product for the signed-in customer. The customer always comes from
 * the session/JWT, never from the body. Saving twice is a no-op.
 */
/* Three arguments on purpose: with two, EverShop moves on by itself and sends a second response. */
export default async (request, response, _next) => {
    var _a;
    const customer = request.getCurrentCustomer();
    if (!customer) {
        return response.status(401).json({
            error: { status: 401, message: 'Sign in to save favorites' }
        });
    }
    const productId = Number((_a = request.body) === null || _a === void 0 ? void 0 : _a.product_id);
    if (!Number.isInteger(productId) || productId <= 0) {
        return response.status(400).json({
            error: { status: 400, message: 'product_id must be a positive integer' }
        });
    }
    try {
        const product = await pool.query('SELECT 1 FROM "product" WHERE "product_id" = $1 AND "status" = true', [productId]);
        if (!product.rowCount) {
            return response.status(404).json({
                error: { status: 404, message: 'Product not found' }
            });
        }
        await pool.query(`INSERT INTO "customer_favorite" ("customer_id", "product_id")
       VALUES ($1, $2) ON CONFLICT ("customer_id", "product_id") DO NOTHING`, [customer.customer_id, productId]);
        return response.status(200).json({ data: { product_id: productId, favorite: true } });
    }
    catch (e) {
        error(e);
        return response.status(500).json({ error: { status: 500, message: e.message } });
    }
};
