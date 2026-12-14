import { readdir, realpath, stat, unlink } from 'node:fs/promises';
import path from 'node:path';

// cleanDistDir is disabled only in Windows OneDrive workspaces. Next's export
// phase can otherwise read a cached copy of the previous prerender manifest,
// omitting newly added routes even though their HTML was generated successfully.
// Invalidate just this generated manifest; preserve the reusable compiler cache.
if (process.platform === 'win32' && /[\\/]OneDrive(?:[ -][^\\/]*)?[\\/]/i.test(process.cwd())) {
  await unlink(path.join(process.cwd(), '.next', 'prerender-manifest.json')).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
  // The runtime also persists rendered pages here. Retaining those across a
  // build can serve old HTML/CSS even when server/app contains the new output.
  // Remove generated files only: OneDrive directory reparse points make the
  // usual recursive directory deletion unreliable in this workspace.
  const workspace = await realpath(process.cwd());
  const cache = path.join(workspace, '.next', 'server', 'route-cache');
  async function clearRouteCache(directory) {
    let resolved;
    try {
      resolved = await realpath(directory);
    } catch (error) {
      if (error.code === 'ENOENT') return;
      throw error;
    }
    const relative = path.relative(cache, resolved);
    if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative))
      throw new Error('Refusing to clear a route cache outside the build directory.');
    for (const name of await readdir(resolved)) {
      const target = path.join(resolved, name);
      if ((await stat(target)).isDirectory()) await clearRouteCache(target);
      else await unlink(target);
    }
  }
  await clearRouteCache(cache);
}
