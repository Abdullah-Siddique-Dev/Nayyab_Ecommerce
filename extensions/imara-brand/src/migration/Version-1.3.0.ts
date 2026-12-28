/**
 * imara-brand 1.3.0: turn on Urdu and Arabic as additional storefront
 * languages (English stays the default, served without a URL prefix; Urdu at
 * /ur/..., Arabic at /ar/...). Interface translations ship in
 * translations/ur and translations/ar; the location picker in the theme
 * switches between them.
 *
 * Writes the same setting the admin's Store settings > Additional languages
 * writes. If that setting already exists (chosen in the admin), it is left
 * alone. Runs once per database.
 *
 * Core warms its in-memory setting cache at boot, before migrations run, so
 * the cache is refreshed here; otherwise /ur and /ar 404 until the next restart.
 */
import { refreshSetting } from '@evershop/evershop/setting/services';

interface Queryable {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>;
}

export default async function migrate(db: Queryable): Promise<void> {
  const table = await db.query(
    `SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'setting'`
  );
  if (!table.rowCount) return;
  await db.query(
    `INSERT INTO "setting" (name, value, is_json)
     VALUES ('storeLanguages', $1, true)
     ON CONFLICT (name) DO NOTHING`,
    [JSON.stringify(['ur', 'ar'])]
  );
  try {
    await refreshSetting();
  } catch {
    /* cache will load lazily on first use */
  }
}
