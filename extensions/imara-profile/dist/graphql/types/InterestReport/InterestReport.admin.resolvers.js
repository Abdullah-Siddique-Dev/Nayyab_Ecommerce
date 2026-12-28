import { buildUrl } from '@evershop/evershop/lib/router';
export default {
    Query: {
        interestReport: async (_root, _args, { pool }) => {
            const [totals, interests, favorites, signups] = await Promise.all([
                pool.query(`
          SELECT (SELECT count(*) FROM "customer")::int AS customers,
                 (SELECT count(DISTINCT "customer_id") FROM "customer_interest")::int AS "customersWithInterests",
                 (SELECT count(*) FROM "customer_interest")::int AS choices,
                 (SELECT count(*) FROM "customer_favorite")::int AS favorites`),
                pool.query(`
          SELECT i."name", i."group_name" AS "group", count(ci."customer_id")::int AS customers
            FROM "interest" i LEFT JOIN "customer_interest" ci ON ci."interest_id" = i."interest_id"
           WHERE i."status" = TRUE
           GROUP BY i."interest_id"
           ORDER BY customers DESC, i."sort_order"`),
                pool.query(`
          SELECT p."uuid", p."sku", d."name", count(*)::int AS saves
            FROM "customer_favorite" f
            JOIN "product" p ON p."product_id" = f."product_id"
            JOIN "product_description" d ON d."product_description_product_id" = p."product_id"
           GROUP BY p."product_id", d."name"
           ORDER BY saves DESC, d."name"
           LIMIT 8`),
                pool.query(`
          SELECT to_char(m, 'YYYY-MM-DD') AS month, count(c."customer_id")::int AS customers
            FROM generate_series(date_trunc('month', now()) - interval '5 months',
                                 date_trunc('month', now()), interval '1 month') m
            LEFT JOIN "customer" c ON date_trunc('month', c."created_at") = m
           GROUP BY m ORDER BY m`)
            ]);
            return {
                ...totals.rows[0],
                interests: interests.rows,
                topFavorites: favorites.rows.map((r) => ({
                    ...r,
                    editUrl: buildUrl('productEdit', { id: r.uuid })
                })),
                signups: signups.rows
            };
        }
    }
};
