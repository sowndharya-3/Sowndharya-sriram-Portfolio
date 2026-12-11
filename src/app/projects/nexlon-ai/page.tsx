import type { Metadata } from 'next';
import Link from 'next/link';
import { siteUrl } from '@/data';

export const metadata: Metadata = {
  title: 'Nexlaun AI — Updated project address',
  robots: { index: false, follow: true },
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/projects/nexlaun-ai/` } } : {}),
};

// Static-host fallback. Hosts with redirect support should use the supplied
// permanent redirect rules; this also works when JavaScript is disabled.
export default function PreviousProjectAddress() {
  return (
    <main id="main" className="wrap case-study">
      <meta httpEquiv="refresh" content="0;url=/projects/nexlaun-ai/" />
      <h1>Nexlaun AI</h1>
      <p>The project has a corrected address.</p>
      <Link className="button button-primary" href="/projects/nexlaun-ai/">
        Continue to the case study
      </Link>
    </main>
  );
}
