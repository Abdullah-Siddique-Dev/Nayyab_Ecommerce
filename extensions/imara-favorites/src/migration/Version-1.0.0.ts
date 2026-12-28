/**
 * imara-favorites 1.0.0: one row per product a customer has saved.
 * Deleting a customer or a product removes its rows; a product can be saved
 * once per customer. Runs once per database.
 */
interface Queryable {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>;
}

export default async function migrate(db: Queryable): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS "customer_favorite" (
      "favorite_id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      "customer_id" INT NOT NULL REFERENCES "customer" ("customer_id") ON DELETE CASCADE,
      "product_id" INT NOT NULL REFERENCES "product" ("product_id") ON DELETE CASCADE,
      "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
      CONSTRAINT "CUSTOMER_FAVORITE_UNIQUE" UNIQUE ("customer_id", "product_id")
    )
  `);
  await db.query(
    `CREATE INDEX IF NOT EXISTS "IDX_CUSTOMER_FAVORITE_CUSTOMER" ON "customer_favorite" ("customer_id", "created_at" DESC)`
  );
}
