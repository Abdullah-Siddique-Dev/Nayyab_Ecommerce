/**
 * imara-profile 1.0.0
 *
 * interest           the choices a customer can pick (seeded below)
 * customer_interest  one row per choice a customer made
 *
 * An interest points at products in one of two ways, used for its photo and
 * for "Find your next favorite": a category url_key, or words to look for in
 * the product name (ILIKE patterns). Only adds tables; no core table changes.
 */
interface Queryable {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>;
}

type Seed = [code: string, name: string, group: string, category: string | null, terms: string[]];

const SEED: Seed[] = [
  ['everyday', 'Everyday', 'occasion', null, ['%cotton%', '%jersey%', '%denim%']],
  ['work', 'Work', 'occasion', null, ['%linen%', '%crepe%', '%tweed%', '%shift%']],
  ['eid', 'Eid', 'occasion', null, ['%floral%', '%printed%', '%silk%']],
  ['mehndi', 'Mehndi', 'occasion', null, ['%printed%', '%satin%', '%pleated%']],
  ['weddings', 'Weddings', 'occasion', null, ['%velvet%', '%silk%', '%halter%']],
  ['evenings-out', 'Evenings out', 'occasion', null, ['%black dress%', '%satin%', '%velvet%']],
  ['cotton', 'Cotton', 'fabric', null, ['%cotton%']],
  ['linen', 'Linen', 'fabric', null, ['%linen%']],
  ['silk-satin', 'Silk and satin', 'fabric', null, ['%silk%', '%satin%']],
  ['velvet', 'Velvet', 'fabric', null, ['%velvet%']],
  ['wool-tweed', 'Wool and tweed', 'fabric', null, ['%wool%', '%tweed%']],
  ['denim', 'Denim', 'fabric', null, ['%denim%']],
  ['maxi', 'Maxi', 'length', 'maxi', []],
  ['midi', 'Midi', 'length', 'midi', []],
  ['short', 'Short', 'length', 'knee', []]
];

export default async function migrate(db: Queryable): Promise<void> {
  await db.query(`
    CREATE TABLE IF NOT EXISTS "interest" (
      "interest_id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      "code" VARCHAR(64) NOT NULL UNIQUE,
      "name" VARCHAR(120) NOT NULL,
      "group_name" VARCHAR(32) NOT NULL,
      "category_url_key" VARCHAR(255),
      "match_terms" TEXT[] NOT NULL DEFAULT '{}',
      "sort_order" INT NOT NULL DEFAULT 0,
      "status" BOOLEAN NOT NULL DEFAULT TRUE
    )
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS "customer_interest" (
      "customer_id" INT NOT NULL REFERENCES "customer" ("customer_id") ON DELETE CASCADE,
      "interest_id" INT NOT NULL REFERENCES "interest" ("interest_id") ON DELETE CASCADE,
      "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY ("customer_id", "interest_id")
    )
  `);
  await db.query(
    `CREATE INDEX IF NOT EXISTS "IDX_CUSTOMER_INTEREST_INTEREST" ON "customer_interest" ("interest_id")`
  );
  for (const [i, [code, name, group, category, terms]] of SEED.entries()) {
    await db.query(
      `INSERT INTO "interest" ("code", "name", "group_name", "category_url_key", "match_terms", "sort_order")
       VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT ("code") DO NOTHING`,
      [code, name, group, category, terms, (i + 1) * 10]
    );
  }
}
