export default async function migrate(db) {
    const table = await db.query(`SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'setting'`);
    if (!table.rowCount)
        return;
    await db.query(`INSERT INTO "setting" (name, value, is_json)
     VALUES ('storeLanguages', $1, true)
     ON CONFLICT (name) DO NOTHING`, [JSON.stringify(['ur', 'ar'])]);
}
