// Next.js on Windows can emit nested RSC cache files where the browser requests
// dotted filenames. Copy only those generated files to their portable filenames.
// Upstream: https://github.com/vercel/next.js/issues/85374
// This is a no-op when Next.js already emits the correct flat filenames.
import { readdir, readFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('out');
let count = 0;
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(source);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.txt')) continue;
    const parts = path.relative(root, source).split(path.sep);
    const start = parts.findIndex((part) => part.startsWith('__next.'));
    if (start < 0 || start === parts.length - 1) continue;
    const target = path.join(root, ...parts.slice(0, start), parts.slice(start).join('.'));
    if (!target.startsWith(root + path.sep)) throw new Error('Export path escaped out/.');
    const existing = await readFile(target).catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (existing) {
      if (!existing.equals(await readFile(source)))
        throw new Error(`Conflicting generated cache file: ${target}`);
    } else {
      await copyFile(source, target);
      count++;
    }
  }
}
await walk(root);
console.log(`Export ready. Normalized ${count} Windows navigation cache files.`);
