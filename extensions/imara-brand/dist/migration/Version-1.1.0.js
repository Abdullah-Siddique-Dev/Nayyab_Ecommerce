import { existsSync } from 'fs';
import path from 'path';
const ROOT = process.cwd();
const THEME = 'daylight';
/** SKU -> [url, isMain] from themes/daylight/seed/products.json */
const PRODUCT_IMAGES = {
    'DRS-SLP-BLK': [['/assets/demo/catalog/silk-slip-black-1.webp', true], ['/assets/demo/catalog/silk-slip-black-2.webp', false], ['/assets/demo/catalog/silk-slip-black-3.webp', false]],
    'DRS-SLP-BEI': [['/assets/demo/catalog/silk-slip-beige-1.webp', true], ['/assets/demo/catalog/silk-slip-beige-2.webp', false], ['/assets/demo/catalog/silk-slip-beige-3.webp', false]],
    'DRS-COL-NVY': [['/assets/demo/catalog/crepe-column-navy-1.webp', true], ['/assets/demo/catalog/crepe-column-navy-2.webp', false], ['/assets/demo/catalog/crepe-column-navy-3.webp', false]],
    'DRS-COL-WHT': [['/assets/demo/catalog/crepe-column-white-1.webp', true], ['/assets/demo/catalog/crepe-column-white-2.webp', false], ['/assets/demo/catalog/crepe-column-white-3.webp', false]],
    'DRS-SAT-GRN': [['/assets/demo/catalog/bias-satin-green-1.webp', true], ['/assets/demo/catalog/bias-satin-green-2.webp', false], ['/assets/demo/catalog/bias-satin-green-3.webp', false]],
    'DRS-SAT-NVY': [['/assets/demo/catalog/bias-satin-navy-1.webp', true], ['/assets/demo/catalog/bias-satin-navy-2.webp', false], ['/assets/demo/catalog/bias-satin-navy-3.webp', false]],
    'DRS-LBD-BLK': [['/assets/demo/catalog/little-black-dress-1.webp', true], ['/assets/demo/catalog/little-black-dress-2.webp', false], ['/assets/demo/catalog/little-black-dress-3.webp', false]],
    'DRS-PRT-BLU': [['/assets/demo/catalog/printed-viscose-blue-1.webp', true], ['/assets/demo/catalog/printed-viscose-blue-2.webp', false], ['/assets/demo/catalog/printed-viscose-blue-3.webp', false]],
    'DRS-PRT-PNK': [['/assets/demo/catalog/printed-viscose-pink-1.webp', true], ['/assets/demo/catalog/printed-viscose-pink-2.webp', false], ['/assets/demo/catalog/printed-viscose-pink-3.webp', false]],
    'DRS-TEA-PNK': [['/assets/demo/catalog/floral-tea-pink-1.webp', true], ['/assets/demo/catalog/floral-tea-pink-2.webp', false], ['/assets/demo/catalog/floral-tea-pink-3.webp', false]],
    'DRS-TEA-WHT': [['/assets/demo/catalog/floral-tea-white-1.webp', true], ['/assets/demo/catalog/floral-tea-white-2.webp', false], ['/assets/demo/catalog/floral-tea-white-3.webp', false]],
    'DRS-SHT-WHT': [['/assets/demo/catalog/linen-shirt-dress-white-1.webp', true], ['/assets/demo/catalog/linen-shirt-dress-white-2.webp', false], ['/assets/demo/catalog/linen-shirt-dress-white-3.webp', false]],
    'DRS-SHT-BEI': [['/assets/demo/catalog/linen-shirt-dress-beige-1.webp', true], ['/assets/demo/catalog/linen-shirt-dress-beige-2.webp', false], ['/assets/demo/catalog/linen-shirt-dress-beige-3.webp', false]],
    'DRS-SMK-WHT': [['/assets/demo/catalog/cotton-smock-1.webp', true], ['/assets/demo/catalog/cotton-smock-2.webp', false], ['/assets/demo/catalog/cotton-smock-3.webp', false]],
    'DRS-WRP-BLK': [['/assets/demo/catalog/jersey-wrap-black-1.webp', true], ['/assets/demo/catalog/jersey-wrap-black-2.webp', false], ['/assets/demo/catalog/jersey-wrap-black-3.webp', false]],
    'DRS-WRP-NVY': [['/assets/demo/catalog/jersey-wrap-navy-1.webp', true], ['/assets/demo/catalog/jersey-wrap-navy-2.webp', false], ['/assets/demo/catalog/jersey-wrap-navy-3.webp', false]],
    'DRS-RIB-GRY': [['/assets/demo/catalog/ribbed-knit-gray-1.webp', true], ['/assets/demo/catalog/ribbed-knit-gray-2.webp', false], ['/assets/demo/catalog/ribbed-knit-gray-3.webp', false]],
    'DRS-RIB-BLK': [['/assets/demo/catalog/ribbed-knit-black-1.webp', true], ['/assets/demo/catalog/ribbed-knit-black-2.webp', false], ['/assets/demo/catalog/ribbed-knit-black-3.webp', false]],
    'DRS-SHF-GRY': [['/assets/demo/catalog/wool-shift-1.webp', true], ['/assets/demo/catalog/wool-shift-2.webp', false], ['/assets/demo/catalog/wool-shift-3.webp', false]],
    'DRS-PIN-GRN': [['/assets/demo/catalog/tweed-pinafore-1.webp', true], ['/assets/demo/catalog/tweed-pinafore-2.webp', false], ['/assets/demo/catalog/tweed-pinafore-3.webp', false]],
    'DRS-DNM-BLU': [['/assets/demo/catalog/denim-shirt-dress-blue-1.webp', true], ['/assets/demo/catalog/denim-shirt-dress-blue-2.webp', false], ['/assets/demo/catalog/denim-shirt-dress-blue-3.webp', false]],
    'DRS-DNM-BLK': [['/assets/demo/catalog/denim-shirt-dress-black-1.webp', true], ['/assets/demo/catalog/denim-shirt-dress-black-2.webp', false], ['/assets/demo/catalog/denim-shirt-dress-black-3.webp', false]],
    'DRS-MIN-RED': [['/assets/demo/catalog/cotton-mini-1.webp', true], ['/assets/demo/catalog/cotton-mini-2.webp', false], ['/assets/demo/catalog/cotton-mini-3.webp', false]],
    'DRS-PLT-YEL': [['/assets/demo/catalog/pleated-midi-1.webp', true], ['/assets/demo/catalog/pleated-midi-2.webp', false], ['/assets/demo/catalog/pleated-midi-3.webp', false]],
    'DRS-VEL-RED': [['/assets/demo/catalog/velvet-evening-red-1.webp', true], ['/assets/demo/catalog/velvet-evening-red-2.webp', false], ['/assets/demo/catalog/velvet-evening-red-3.webp', false]],
    'DRS-VEL-GRN': [['/assets/demo/catalog/velvet-evening-green-1.webp', true], ['/assets/demo/catalog/velvet-evening-green-2.webp', false], ['/assets/demo/catalog/velvet-evening-green-3.webp', false]],
    'DRS-HLT-WHT': [['/assets/demo/catalog/halter-maxi-white-1.webp', true], ['/assets/demo/catalog/halter-maxi-white-2.webp', false], ['/assets/demo/catalog/halter-maxi-white-3.webp', false]],
    'DRS-HLT-BLU': [['/assets/demo/catalog/halter-maxi-blue-1.webp', true], ['/assets/demo/catalog/halter-maxi-blue-2.webp', false], ['/assets/demo/catalog/halter-maxi-blue-3.webp', false]]
};
const JOURNAL_THUMBNAILS = {
    'why-we-cut-on-the-bias': '/assets/imara/journal/why-we-cut-on-the-bias.jpg',
    'living-with-linen': '/assets/imara/journal/living-with-linen.jpg',
    'the-dress-we-never-stopped-making': '/assets/imara/journal/the-dress-we-never-stopped-making.jpg'
};
async function hasColumn(db, table, column) {
    var _a;
    const r = await db.query(`SELECT 1 FROM information_schema.columns
      WHERE table_schema = current_schema() AND table_name = $1 AND column_name = $2`, [table, column]);
    return ((_a = r.rowCount) !== null && _a !== void 0 ? _a : 0) > 0;
}
/** True when a stored image URL can still be served. */
function imageExists(url) {
    if (!url)
        return false;
    if (/^https?:\/\//i.test(url))
        return true; // remote storage: assume fine
    const rel = url.replace(/^\/+/, '').replace(/^assets\//, '');
    return [
        path.join(ROOT, 'media', rel),
        path.join(ROOT, 'public', rel),
        path.join(ROOT, 'themes', THEME, 'public', rel)
    ].some((p) => existsSync(p));
}
export default async function migrate(db) {
    var _a;
    if ((await hasColumn(db, 'product_image', 'origin_image')) &&
        (await hasColumn(db, 'product', 'sku'))) {
        for (const [sku, images] of Object.entries(PRODUCT_IMAGES)) {
            const product = await db.query(`SELECT product_id FROM "product" WHERE sku = $1`, [sku]);
            const productId = (_a = product.rows[0]) === null || _a === void 0 ? void 0 : _a.product_id;
            if (!productId)
                continue;
            const current = await db.query(`SELECT origin_image FROM "product_image" WHERE product_image_product_id = $1`, [productId]);
            if (current.rows.some((r) => imageExists(r.origin_image)))
                continue;
            await db.query(`DELETE FROM "product_image" WHERE product_image_product_id = $1`, [productId]);
            for (const [url, isMain] of images) {
                await db.query(`INSERT INTO "product_image" (product_image_product_id, origin_image, is_main)
           VALUES ($1, $2, $3)`, [productId, url, isMain]);
            }
        }
    }
    if ((await hasColumn(db, 'blog_post', 'thumbnail')) &&
        (await hasColumn(db, 'blog_post_description', 'url_key'))) {
        for (const [urlKey, thumbnail] of Object.entries(JOURNAL_THUMBNAILS)) {
            const post = await db.query(`SELECT p.blog_post_id, p.thumbnail FROM "blog_post" p
           JOIN "blog_post_description" d ON d.blog_post_description_blog_post_id = p.blog_post_id
          WHERE d.url_key = $1`, [urlKey]);
            for (const row of post.rows) {
                if (imageExists(row.thumbnail))
                    continue;
                await db.query(`UPDATE "blog_post" SET thumbnail = $2 WHERE blog_post_id = $1`, [
                    row.blog_post_id,
                    thumbnail
                ]);
            }
        }
        // Journal copy still carries the old label name.
        for (const column of ['name', 'short_description', 'description', 'meta_title', 'meta_description']) {
            if (!(await hasColumn(db, 'blog_post_description', column)))
                continue;
            await db.query(`UPDATE "blog_post_description" SET "${column}" = replace("${column}", 'Daylight', 'Imara')
          WHERE "${column}" LIKE '%Daylight%'`);
        }
    }
}
