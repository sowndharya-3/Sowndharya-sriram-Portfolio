import { existsSync } from 'node:fs';
import nextEnv from '@next/env';
nextEnv.loadEnvConfig(process.cwd());
if (
  process.env.NEXT_PUBLIC_RESUME_APPROVED === 'true' &&
  !existsSync('public/resume/sowndharya-resume.pdf')
) {
  throw new Error(
    'Resume is marked approved, but the reviewed PDF is missing. Read README.md before enabling the download.',
  );
}
if (process.env.SITE_URL) {
  const url = new URL(process.env.SITE_URL);
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  )
    throw new Error('SITE_URL must be a clean HTTPS origin.');
}
