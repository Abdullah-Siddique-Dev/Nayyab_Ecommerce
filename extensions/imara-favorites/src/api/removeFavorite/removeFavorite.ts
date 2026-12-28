import { pool } from '@evershop/evershop/lib/postgres';
import { error } from '@evershop/evershop/lib/log';

/**
 * DELETE /api/customers/me/favorites/:product_id
 * Removes a saved product for the signed-in customer only.
 */
/* Three arguments on purpose: with two, EverShop moves on by itself and sends a second response. */
export default async (request: any, response: any, _next: any) => {
  const customer = request.getCurrentCustomer();
  if (!customer) {
    return response.status(401).json({
      error: { status: 401, message: 'Sign in to manage favorites' }
    });
  }
  const productId = Number(request.params?.product_id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return response.status(400).json({
      error: { status: 400, message: 'product_id must be a positive integer' }
    });
  }
  try {
    await pool.query(
      'DELETE FROM "customer_favorite" WHERE "customer_id" = $1 AND "product_id" = $2',
      [customer.customer_id, productId]
    );
    return response.status(200).json({ data: { product_id: productId, favorite: false } });
  } catch (e: any) {
    error(e);
    return response.status(500).json({ error: { status: 500, message: e.message } });
  }
};
