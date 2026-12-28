// tsc does not copy .graphql schema files; mirror them from src/ into dist/.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let copied = 0;
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const from = path.join(dir, name);
    if (fs.statSync(from).isDirectory()) walk(from);
    else if (name.endsWith('.graphql') || name.endsWith('.json')) {
      const to = path.join(root, 'dist', path.relative(path.join(root, 'src'), from));
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
      copied++;
    }
  }
}
walk(path.join(root, 'src'));
console.log(`copy-graphql: ${copied} file(s) copied into dist/`);
