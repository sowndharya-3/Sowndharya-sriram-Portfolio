import type { Metadata } from 'next';
import Link from 'next/link';
import { siteUrl } from '@/data';
export const metadata: Metadata = {
  title: 'New Gen bio science — Updated project address',
  robots: { index: false, follow: true },
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/projects/new-gen-bio-science/` } } : {}),
};
export default function PreviousProjectAddress() {
  return (
    <main id="main" className="wrap case-study">
      <meta httpEquiv="refresh" content="0;url=/projects/new-gen-bio-science/" />
      <h1>New Gen bio science</h1>
      <p>This project has an updated name and address.</p>
      <Link className="button button-primary" href="/projects/new-gen-bio-science/">
        Continue to the case study
      </Link>
    </main>
  );
}
