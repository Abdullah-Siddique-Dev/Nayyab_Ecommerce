/**
 * imara-brand 1.4.0: the homepage product tabs became a sideways-scrolling
 * row with arrows, so each tab loads 10 products instead of 4.
 *
 * Changes only the Product tabs widget(s) still on the old default of 4; a
 * count chosen in the page builder is left alone. Runs once per database.
 */
interface Queryable {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: any[]; rowCount: number | null }>;
}

export default async function migrate(db: Queryable): Promise<void> {
  const table = await db.query(
    `SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'widget_instance'`
  );
  if (!table.rowCount) return;
  await db.query(
    `UPDATE widget_instance
        SET settings = jsonb_set(settings, '{productCount}', '10'::jsonb),
            updated_at = NOW()
      WHERE type = 'editorial_product_tabs'
        AND COALESCE(settings->>'productCount', '4') = '4'`
  );
}
