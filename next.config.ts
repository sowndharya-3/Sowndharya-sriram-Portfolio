import type { NextConfig } from 'next';
const config: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/projects/nexlon-ai/:path*',
        destination: '/projects/nexlaun-ai/',
        permanent: true,
      },
      { source: '/projects/aiosol/:path*', destination: '/projects/sol-ai/', permanent: true },
      {
        source: '/projects/neugen-biosciences/:path*',
        destination: '/projects/new-gen-bio-science/',
        permanent: true,
      },
    ];
  },
  // OneDrive placeholders can be reported as links by Node on Windows.
  // Keep the generated cache here; normal builds elsewhere still clean it.
  cleanDistDir: !(
    process.platform === 'win32' && /[\\/]OneDrive(?:[ -][^\\/]*)?[\\/]/i.test(process.cwd())
  ),
  turbopack: { root: process.cwd() },
};
export default config;
