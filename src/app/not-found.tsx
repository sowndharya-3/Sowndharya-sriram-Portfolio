import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="not-found wrap">
      <span className="eyebrow">404 / A SMALL DETOUR</span>
      <h1>
        Nothing here.
        <br />
        <em>Plenty to explore.</em>
      </h1>
      <p>This page could not be found. Let’s get you back to the work.</p>
      <Link className="button button-primary" href="/#projects">
        Explore the projects
      </Link>
    </main>
  );
}
