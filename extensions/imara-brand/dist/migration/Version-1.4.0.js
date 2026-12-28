export default async function migrate(db) {
    const table = await db.query(`SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'widget_instance'`);
    if (!table.rowCount)
        return;
    await db.query(`UPDATE widget_instance
        SET settings = jsonb_set(settings, '{productCount}', '10'::jsonb),
            updated_at = NOW()
      WHERE type = 'editorial_product_tabs'
        AND COALESCE(settings->>'productCount', '4') = '4'`);
}
