import { unlink } from 'node:fs/promises';
import path from 'node:path';

// cleanDistDir is disabled only in Windows OneDrive workspaces. Next's export
// phase can otherwise read a cached copy of the previous prerender manifest,
// omitting newly added routes even though their HTML was generated successfully.
// Invalidate just this generated manifest; preserve the reusable compiler cache.
if (process.platform === 'win32' && /[\\/]OneDrive(?:[ -][^\\/]*)?[\\/]/i.test(process.cwd())) {
  await unlink(path.join(process.cwd(), '.next', 'prerender-manifest.json')).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
}
