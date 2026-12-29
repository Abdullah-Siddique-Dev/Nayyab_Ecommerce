import { getProductsBaseQuery } from '@evershop/evershop/catalog/services';
import { getActiveLocale } from '@evershop/evershop/lib/locale/localeContext';
import { camelCase } from '@evershop/evershop/lib/util/camelCase';
import { getStoreTimezone } from '@evershop/evershop/setting/services';
/* Does product p (name d, category cd) belong to interest i? */
const MATCHES = `(
  (i."category_url_key" IS NOT NULL AND i."category_url_key" = cd."url_key")
  OR d."name" ILIKE ANY(i."match_terms")
)`;
const PRODUCT_JOINS = `
  JOIN "product_description" d ON d."product_description_product_id" = p."product_id"
  LEFT JOIN "category_description" cd ON cd."category_description_category_id" = p."category_id"`;
const INTEREST_COLUMNS = `
  i."code", i."name", i."group_name" AS "group",
  (SELECT pi."origin_image"
     FROM "product" p ${PRODUCT_JOINS}
     JOIN "product_image" pi ON pi."product_image_product_id" = p."product_id" AND pi."is_main" = TRUE
    WHERE p."status" = TRUE AND p."visibility" = TRUE AND ${MATCHES}
    ORDER BY md5(i."code" || p."product_id"::text)
    LIMIT 1) AS "image"`;
export default {
    Query: {
        interests: async (_root, _args, { pool }) => {
            const { rows } = await pool.query(`SELECT ${INTEREST_COLUMNS} FROM "interest" i WHERE i."status" = TRUE ORDER BY i."sort_order"`);
            return rows;
        }
    },
    /* Parent is the camel-cased customer row: the signed-in customer on the
     * storefront, the customer being edited in the admin. */
    Customer: {
        memberSince: (customer) => {
            const joined = new Date(customer === null || customer === void 0 ? void 0 : customer.createdAt);
            if (!(customer === null || customer === void 0 ? void 0 : customer.createdAt) || Number.isNaN(joined.getTime()))
                return null;
            /* nu-latn: Western digits in every language, as in the rest of the shop. */
            return new Intl.DateTimeFormat(`${getActiveLocale() || 'en'}-u-nu-latn`, {
                month: 'long',
                year: 'numeric',
                timeZone: getStoreTimezone()
            }).format(joined);
        },
        interests: async (customer, _args, { pool }) => {
            if (!(customer === null || customer === void 0 ? void 0 : customer.customerId))
                return [];
            const { rows } = await pool.query(`SELECT ${INTEREST_COLUMNS}
           FROM "customer_interest" ci JOIN "interest" i ON i."interest_id" = ci."interest_id"
          WHERE ci."customer_id" = $1 AND i."status" = TRUE
          ORDER BY i."sort_order"`, [customer.customerId]);
            return rows;
        },
        recommendedProducts: async (customer, { limit }, { pool }) => {
            if (!(customer === null || customer === void 0 ? void 0 : customer.customerId))
                return [];
            const max = Math.min(Math.max(Number(limit) || 8, 1), 20);
            const { rows } = await pool.query(`WITH scored AS (
           SELECT p."product_id", p."variant_group_id",
                  (SELECT count(*) FROM "customer_interest" ci
                     JOIN "interest" i ON i."interest_id" = ci."interest_id"
                    WHERE ci."customer_id" = $1 AND i."status" = TRUE AND ${MATCHES}) AS score
             FROM "product" p ${PRODUCT_JOINS}
            WHERE p."status" = TRUE AND p."visibility" = TRUE
              AND p."exclude_from_recommendation" IS NOT TRUE
              AND NOT EXISTS (SELECT 1 FROM "customer_favorite" f
                               WHERE f."customer_id" = $1 AND f."product_id" = p."product_id")
         ), one_per_group AS (
           SELECT DISTINCT ON (COALESCE("variant_group_id", -"product_id")) "product_id", score
             FROM scored
            ORDER BY COALESCE("variant_group_id", -"product_id"), score DESC, "product_id" DESC
         )
         SELECT "product_id" FROM one_per_group ORDER BY score DESC, "product_id" DESC LIMIT $2`, [customer.customerId, max]);
            const ids = rows.map((r) => r.product_id);
            if (ids.length === 0)
                return [];
            const query = getProductsBaseQuery();
            query.where('product.product_id', 'IN', ids);
            const products = await query.execute(pool);
            return products
                .sort((a, b) => ids.indexOf(a.product_id) - ids.indexOf(b.product_id))
                .map((row) => camelCase(row));
        }
    }
};
