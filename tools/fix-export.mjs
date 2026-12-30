// On Windows, `next build` writes preload files as __next.apps/$d$id/__PAGE__.txt,
// but the browser asks for __next.apps.$d$id.__PAGE__.txt. Copy them to that name.
// Finds nothing to do where Next.js already writes the dotted names.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
let count = 0;

for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const parts = path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep);
  const at = parts.findIndex((p) => p.startsWith('__next.'));
  if (at < 0 || at === parts.length - 1) continue;
  const target = path.join(root, ...parts.slice(0, at), parts.slice(at).join('.'));
  fs.copyFileSync(path.join(root, ...parts), target);
  count++;
}
if (count) console.log(`Renamed ${count} preload files for the browser.`);
