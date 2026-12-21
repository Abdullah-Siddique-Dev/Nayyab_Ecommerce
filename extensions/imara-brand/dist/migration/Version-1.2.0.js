const SWAPS = {
    'DRS-SLP-BLK': ['/assets/demo/catalog/silk-slip-black-2.webp', '/assets/demo/catalog/silk-slip-black-3.webp'],
    'DRS-SLP-BEI': ['/assets/demo/catalog/silk-slip-beige-2.webp', '/assets/demo/catalog/silk-slip-beige-3.webp']
};
export default async function migrate(db) {
    const table = await db.query(`SELECT 1 FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = 'product_image'`);
    if (!table.rowCount)
        return;
    for (const [sku, [back, model]] of Object.entries(SWAPS)) {
        const rows = await db.query(`SELECT i.product_image_id, i.origin_image
         FROM "product_image" i JOIN "product" p ON p.product_id = i.product_image_product_id
        WHERE p.sku = $1 AND i.is_main = false
        ORDER BY i.product_image_id`, [sku]);
        if (rows.rows.length !== 2)
            continue;
        const [first, second] = rows.rows;
        if (first.origin_image !== back || second.origin_image !== model)
            continue;
        await db.query(`UPDATE "product_image" AS t
          SET origin_image = s.origin_image,
              thumb_image = s.thumb_image,
              listing_image = s.listing_image,
              single_image = s.single_image
         FROM "product_image" AS s
        WHERE (t.product_image_id, s.product_image_id) IN (($1::int, $2::int), ($2::int, $1::int))`, [first.product_image_id, second.product_image_id]);
    }
}
