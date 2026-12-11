import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, siteUrl, person } from '@/data';
import { ProjectVisual } from '@/components/project-visual';
import { Reveal } from '@/components/motion';
import { AcademicCaseDemo } from '@/components/academic-showcase';
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title + ' — Case Study',
    description: project.description,
    ...(siteUrl
      ? {
          alternates: { canonical: `${siteUrl}/projects/${slug}/` },
          openGraph: {
            title: project.title + ' | Sowndharya S',
            description: project.description,
            url: `${siteUrl}/projects/${slug}/`,
            images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630 }],
          },
        }
      : {}),
  };
}
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const previous = projects[(projects.indexOf(project) - 1 + projects.length) % projects.length];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.fullTitle,
    description: project.overview,
    about: project.category,
    author: { '@type': 'Person', name: person.name },
    ...(siteUrl ? { url: `${siteUrl}/projects/${slug}/` } : {}),
  };
  return (
    <main id="main" className="case-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div className="wrap">
        <div className="case-breadcrumb">
          <Link href="/#projects">All projects</Link>
          <span>/</span>
          <span>
            {project.id} · {project.title}
          </span>
        </div>
        <div className="case-intro">
          <span className="eyebrow">{project.category}</span>
          <h1>
            {project.title}
            <em>.</em>
          </h1>
          <p>{project.headline}</p>
          <div className="case-meta">
            {project.classification && <span>{project.classification}</span>}
            {project.company && <span>{project.company}</span>}
            <span>{project.status}</span>
          </div>
        </div>
        <ProjectVisual slug={project.slug} className="case-visual" />
        <div className="case-overview">
          <span className="eyebrow">THE OVERVIEW</span>
          <div>
            <h2>{project.fullTitle}</h2>
            <p>{project.overview}</p>
          </div>
        </div>
      </div>
      <section className="light-section case-context">
        <div className="wrap case-two-col">
          <Reveal>
            <span className="eyebrow">THE CHALLENGE</span>
            <h2>
              Understanding
              <br />
              <em>the problem.</em>
            </h2>
            <p>{project.problem}</p>
          </Reveal>
          <Reveal>
            <span className="eyebrow">THE DIRECTION</span>
            <h2>
              Designing
              <br />
              <em>a way forward.</em>
            </h2>
            <p>{project.solution}</p>
          </Reveal>
        </div>
      </section>
      <div className="wrap case-content">
        <AcademicCaseDemo slug={slug} />
        <section className="case-two-col">
          <div>
            <span className="eyebrow">MY CONTRIBUTION</span>
            <h2>
              Where I<br />
              <em>came in.</em>
            </h2>
          </div>
          <div>
            <p>{project.role}</p>
            {project.contributions.length > 0 && (
              <ul className="contribution-list">
                {project.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
        <section className="case-workflow">
          <span className="eyebrow">{project.workflowLabel}</span>
          <h2>
            From intent
            <br />
            <em>to experience.</em>
          </h2>
          <p>{project.approach}</p>
          <ol>
            {project.workflow.map((step, i) => (
              <li key={step}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <section className="case-two-col case-evidence">
          <div>
            <span className="eyebrow">WHAT IS CONFIRMED</span>
            <h3>Documented scope</h3>
            <ul>
              {project.verifiedScope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">TECHNOLOGY & INTEGRATIONS</span>
            <h3>{project.technologyStatus}</h3>
            {project.stack.length ? (
              <div className="stack-tags">
                {project.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            ) : (
              <p>
                Original technical documentation is needed to confirm the project stack and
                individual integrations. My broader toolkit is available in the{' '}
                <Link className="inline-link" href="/#skills">
                  skills section
                </Link>
                .
              </p>
            )}
          </div>
        </section>
        <section className="case-outcome">
          <span className="eyebrow">OUTCOME & CURRENT STATUS</span>
          <h2>
            What this
            <br />
            <em>work represents.</em>
          </h2>
          <p>{project.outcome}</p>
          <details>
            <summary>Content sources & visual disclosure</summary>
            <p>{project.evidence}</p>
            <p>
              All interface visuals on this page are original conceptual mockups. They are not
              production screenshots, do not demonstrate completed functionality and contain no real
              customer data.
            </p>
          </details>
          {project.slug === 'genedit-ui' && (
            <Link href="/#ai-lab" className="button button-primary">
              Explore the concept playground
            </Link>
          )}
        </section>
        <div className="case-next">
          <Link href="/#projects" className="button button-outline">
            Return to All Projects
          </Link>
          <Link href={`/projects/${previous.slug}/`}>
            <span className="eyebrow">PREVIOUS PROJECT / {previous.id}</span>
            <h3>{previous.title}</h3>
          </Link>
          <Link href={`/projects/${next.slug}/`}>
            <span className="eyebrow">NEXT PROJECT / {next.id}</span>
            <h3>{next.title}</h3>
          </Link>
        </div>
      </div>
    </main>
  );
}
