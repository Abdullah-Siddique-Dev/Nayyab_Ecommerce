/**
 * One-time rebrand to Imara. EverShop runs this once per database, on server
 * start, inside a transaction (bin/lib/bootstrap/migrate.js), and records
 * `imara-brand@1.0.0` in the `migration` table so it never runs again.
 * Later edits in the admin are therefore kept.
 *
 * Every statement first checks that its table/column exists: a failed
 * migration stops the server from booting.
 */
interface Queryable {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>;
}

const BRAND = 'Imara';
const DESCRIPTION = 'Imara: unstitched, pret and festive wear.';
const COPYRIGHT = '© Imara. All rights reserved.';

/** The column's data type, or null when the table/column does not exist. */
async function columnType(db: Queryable, table: string, column: string): Promise<string | null> {
  const r = await db.query(
    `SELECT data_type FROM information_schema.columns
      WHERE table_schema = current_schema() AND table_name = $1 AND column_name = $2`,
    [table, column]
  );
  return r.rows[0]?.data_type ?? null;
}

async function hasColumn(db: Queryable, table: string, column: string): Promise<boolean> {
  return (await columnType(db, table, column)) !== null;
}

async function upsertSetting(db: Queryable, name: string, value: string): Promise<void> {
  const updated = await db.query(`UPDATE "setting" SET value = $2 WHERE name = $1`, [name, value]);
  if (!updated.rowCount) {
    await db.query(`INSERT INTO "setting" (name, value, is_json) VALUES ($1, $2, false)`, [name, value]);
  }
}

export default async function migrate(db: Queryable): Promise<void> {
  // 1. Store name / description: drive the header, footer, homepage <title>,
  //    copyright fallback and emails.
  if (await hasColumn(db, 'setting', 'name')) {
    await upsertSetting(db, 'storeName', BRAND);
    await upsertSetting(db, 'storeDescription', DESCRIPTION);
  }

  // 2. Custom copyright. When set, core also stops printing
  //    "Powered by EverShop" (ThemeConfig resolver: showPoweredBy = false).
  if (await hasColumn(db, 'metafield_shop', 'meta_data')) {
    await db.query(
      `INSERT INTO "metafield_shop" (id, meta_data)
         VALUES (true, jsonb_build_object('custom', jsonb_build_object('copyright', $1::text)))
       ON CONFLICT (id) DO UPDATE SET meta_data =
         COALESCE("metafield_shop".meta_data, '{}'::jsonb)
         || jsonb_build_object('custom',
              COALESCE("metafield_shop".meta_data -> 'custom', '{}'::jsonb)
              || jsonb_build_object('copyright', $1::text))`,
      [COPYRIGHT]
    );
  }

  // 3. Old brand names in SEO titles and page copy. Case-sensitive, so the
  //    theme key `daylight` and asset paths are untouched.
  const targets: [string, string[]][] = [
    ['product_description', ['meta_title', 'meta_description', 'description']],
    ['category_description', ['meta_title', 'meta_description']],
    ['cms_page_description', ['meta_title', 'meta_description', 'content']],
    ['landing_page', ['meta_title', 'meta_description', 'description']]
  ];
  for (const [table, columns] of targets) {
    for (const column of columns) {
      const type = await columnType(db, table, column);
      if (!type) continue;
      const cast = type === 'jsonb' ? '::jsonb' : type === 'json' ? '::json' : '';
      for (const old of ['EverShop Store', 'EverShop', 'Daylight']) {
        await db.query(
          `UPDATE "${table}" SET "${column}" = replace("${column}"::text, $1, $2)${cast}
            WHERE "${column}"::text LIKE '%' || $1 || '%'`,
          [old, BRAND]
        );
      }
    }
  }
}
