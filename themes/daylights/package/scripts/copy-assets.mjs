/**
 * Copy everything tsc does not: stylesheets and any other non-TypeScript file
 * under src/, preserving layout. The CSS carriers (TailwindCss.tsx,
 * GlobalCss.tsx) import these by relative path, so a dist/ without them
 * builds a storefront with no styles at all.
 */
import { cpSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'src');
const dist = resolve(root, 'dist');
if (!existsSync(src)) process.exit(0);
let copied = 0;
cpSync(src, dist, {
  recursive: true,
  filter: (from) => {
    if (/\.tsx?$/.test(from)) return false;
    if (!/\.[a-z0-9]+$/i.test(from)) return true; // directory
    copied += 1;
    return true;
  }
});
console.log(`copy-assets: ${copied} non-TypeScript file(s) copied into dist/`);
