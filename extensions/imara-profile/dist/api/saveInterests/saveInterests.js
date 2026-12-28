import { error } from '@evershop/evershop/lib/log';
import { pool } from '@evershop/evershop/lib/postgres';
/**
 * PUT /api/customers/me/interests  { "codes": ["linen", "eid"] }
 * Replaces the signed-in customer's whole list; [] clears it. The customer
 * comes from the session, never from the body. Unknown codes are ignored.
 * One statement, so the list is never left half saved.
 */
/* Three arguments on purpose: with two, EverShop moves on by itself and sends a second response. */
export default async (request, response, _next) => {
    var _a;
    const customer = request.getCurrentCustomer();
    if (!customer) {
        return response.status(401).json({
            error: { status: 401, message: 'Sign in to save interests' }
        });
    }
    const codes = (_a = request.body) === null || _a === void 0 ? void 0 : _a.codes;
    if (!Array.isArray(codes) || codes.length > 100 || codes.some((c) => typeof c !== 'string')) {
        return response.status(400).json({
            error: { status: 400, message: 'codes must be a list of interest codes' }
        });
    }
    try {
        await pool.query(`WITH chosen AS (
         SELECT "interest_id" FROM "interest" WHERE "status" = TRUE AND "code" = ANY($2::text[])
       ), removed AS (
         DELETE FROM "customer_interest"
          WHERE "customer_id" = $1 AND "interest_id" NOT IN (SELECT "interest_id" FROM chosen)
       )
       INSERT INTO "customer_interest" ("customer_id", "interest_id")
       SELECT $1, "interest_id" FROM chosen
       ON CONFLICT DO NOTHING`, [customer.customer_id, codes]);
        const { rows } = await pool.query(`SELECT i."code" FROM "customer_interest" ci JOIN "interest" i USING ("interest_id")
        WHERE ci."customer_id" = $1 ORDER BY i."sort_order"`, [customer.customer_id]);
        return response.status(200).json({ data: { codes: rows.map((r) => r.code) } });
    }
    catch (e) {
        error(e);
        return response.status(500).json({ error: { status: 500, message: 'Could not save interests' } });
    }
};
