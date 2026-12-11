import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // OneDrive placeholders can be reported as links by Node on Windows.
  // Keep the generated cache here; normal builds elsewhere still clean it.
  cleanDistDir: !(
    process.platform === 'win32' && /[\\/]OneDrive(?:[ -][^\\/]*)?[\\/]/i.test(process.cwd())
  ),
  turbopack: { root: process.cwd() },
};
export default config;
