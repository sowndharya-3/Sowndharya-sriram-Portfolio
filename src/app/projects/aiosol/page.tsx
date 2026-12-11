import type { Metadata } from 'next';
import Link from 'next/link';
import { siteUrl } from '@/data';
export const metadata: Metadata = {
  title: 'SOL.AI — Updated project address',
  robots: { index: false, follow: true },
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/projects/sol-ai/` } } : {}),
};
export default function PreviousProjectAddress() {
  return (
    <main id="main" className="wrap case-study">
      <meta httpEquiv="refresh" content="0;url=/projects/sol-ai/" />
      <h1>SOL.AI</h1>
      <p>This project has an updated name and address.</p>
      <Link className="button button-primary" href="/projects/sol-ai/">
        Continue to the case study
      </Link>
    </main>
  );
}
