import { getProductsBaseQuery } from '@evershop/evershop/catalog/services';
import { camelCase } from '@evershop/evershop/lib/util/camelCase';
/* Parent is the camel-cased customer row from `currentCustomer`, which core
 * only ever builds from the signed-in session, so one customer can never read
 * another's list. */
async function savedIds(pool, customerId) {
    const { rows } = await pool.query(`SELECT f."product_id"
       FROM "customer_favorite" f
       JOIN "product" p ON p."product_id" = f."product_id" AND p."status" = true
      WHERE f."customer_id" = $1
      ORDER BY f."created_at" DESC, f."favorite_id" DESC`, [customerId]);
    return rows.map((r) => r.product_id);
}
export default {
    Customer: {
        favoriteProductIds: async (customer, _args, { pool }) => (customer === null || customer === void 0 ? void 0 : customer.customerId) ? savedIds(pool, customer.customerId) : [],
        favorites: async (customer, _args, { pool }) => {
            if (!(customer === null || customer === void 0 ? void 0 : customer.customerId))
                return [];
            const ids = await savedIds(pool, customer.customerId);
            const products = await Promise.all(ids.map(async (id) => {
                const query = getProductsBaseQuery();
                query.where('product.product_id', '=', id);
                const row = await query.load(pool);
                return row ? camelCase(row) : null;
            }));
            return products.filter(Boolean);
        }
    }
};
