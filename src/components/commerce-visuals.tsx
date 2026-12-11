import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Dna,
  FlaskConical,
  ListChecks,
  Search,
  ShoppingBag,
} from 'lucide-react';
import type { ReactNode } from 'react';

function ConceptWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="commerce-window">
      <div className="commerce-window-bar">
        <span>
          <i />
          <i />
          <i />
        </span>
        <small>{title}</small>
        <span>•••</span>
      </div>
      {children}
    </div>
  );
}
function Apparel({ light = false }: { light?: boolean }) {
  return (
    <svg className="apparel-art" viewBox="0 0 180 200" aria-hidden="true">
      <path
        d="M54 24 24 40 6 79 36 95 47 77 44 183 Q90 197 136 183 L133 77 144 95 174 79 156 40 126 24 Q90 49 54 24Z"
        fill={light ? '#c6c1b5' : '#292c2e'}
        stroke={light ? '#eee6d8' : '#77797a'}
        strokeWidth="1.2"
      />
      <path d="M66 29 Q90 58 114 29" fill="none" stroke="#777" strokeWidth="3" />
      <path
        d="M68 96 90 77 112 96 90 121Z"
        fill="none"
        stroke={light ? '#303134' : '#ddd8cc'}
        strokeWidth="2"
      />
      <text
        x="90"
        y="143"
        textAnchor="middle"
        fill={light ? '#303134' : '#ddd8cc'}
        fontFamily="monospace"
        fontSize="9"
        letterSpacing="3"
      >
        GHOSTER
      </text>
    </svg>
  );
}
function Book({ tone, title, subtitle }: { tone: string; title: string; subtitle: string }) {
  return (
    <div className={`publication-book book-${tone}`}>
      <small>VICTORY / CONCEPT EDITION</small>
      <BookOpen />
      <strong>{title}</strong>
      <span>{subtitle}</span>
      <i />
    </div>
  );
}
function ProductBottle({ category }: { category: string }) {
  return (
    <div className="science-bottle">
      <span className="bottle-cap" />
      <div className="bottle-label">
        <Dna />
        <small>NEW GEN</small>
        <strong>{category}</strong>
        <span>CONCEPT PACKAGING</span>
      </div>
    </div>
  );
}
export function CommerceVisual({ slug }: { slug: string }) {
  if (slug === 'ghoster')
    return (
      <div className="commerce-scene ghoster-scene">
        <span className="scene-backdrop-word" aria-hidden="true">
          RIDE / REPEAT
        </span>
        <div className="road-lines" />
        <ConceptWindow title="Ghoster / Lifestyle concept">
          <div className="commerce-nav">
            <strong>
              GHOSTER<span>®</span>
            </strong>
            <small>APPAREL / OUR WORLD</small>
            <ShoppingBag />
          </div>
          <div className="ghoster-store">
            <div>
              <small>FOR THE ONES WHO RIDE.</small>
              <h3>
                Life beyond
                <br />
                the ordinary.
              </h3>
              <p>
                Built for the road.
                <br />
                Designed for the lifestyle.
              </p>
              <span className="scene-cta">
                Explore the collection <ArrowUpRight />
              </span>
            </div>
            <Apparel />
          </div>
          <div className="commerce-bottom">
            <span>INDEPENDENT SPIRIT</span>
            <span>APPAREL · LIFESTYLE · CULTURE</span>
          </div>
        </ConceptWindow>
        <div className="commerce-phone ghoster-phone">
          <span className="phone-notch" />
          <strong>GHOSTER.</strong>
          <Apparel light />
          <small>THE EVERYDAY RIDER</small>
          <span>Wear your own direction.</span>
          <i className="scene-cta">
            View apparel <ChevronRight />
          </i>
        </div>
        <span className="scene-floating-label">01 / THE OPEN ROAD</span>
      </div>
    );
  if (slug === 'victory-educational')
    return (
      <div className="commerce-scene victory-scene">
        <span className="scene-backdrop-word" aria-hidden="true">
          a world of learning.
        </span>
        <ConceptWindow title="Victory Educational / Publication concept">
          <div className="commerce-nav">
            <strong>
              <BookOpen /> Victory Educational
            </strong>
            <small>PUBLICATIONS / OUR PURPOSE</small>
          </div>
          <div className="victory-store">
            <div>
              <small>KNOWLEDGE, WITH PURPOSE.</small>
              <h3>
                A little curiosity.
                <br />
                <em>A world of possibility.</em>
              </h3>
              <p>Books and ideas for a more aware generation.</p>
              <div className="publication-categories">
                <span>Learning</span>
                <span>Awareness</span>
                <span>Explore all ↗</span>
              </div>
            </div>
            <div className="book-shelf">
              <Book tone="navy" title="A curious mind." subtitle="Learning, one idea at a time." />
              <Book tone="gold" title="Know your world." subtitle="Student awareness series" />
            </div>
          </div>
        </ConceptWindow>
        <div className="commerce-phone victory-phone">
          <span className="phone-notch" />
          <BookOpen />
          <strong>
            Your next
            <br />
            discovery.
          </strong>
          <div className="mini-book-row">
            <i />
            <i />
            <i />
          </div>
          <span>Books · Awareness · Learning</span>
          <div className="phone-catalogue">
            <span>Explore publications</span>
            <ChevronRight />
          </div>
        </div>
        <span className="scene-floating-label">LEARN / UNDERSTAND / GROW</span>
      </div>
    );
  if (slug === 'dbs-agencies')
    return (
      <div className="commerce-scene dbs-scene">
        <span className="scene-backdrop-word" aria-hidden="true">
          a clearer working day.
        </span>
        <ConceptWindow title="DBS Agencies / Illustrative operations workspace">
          <div className="dbs-workspace">
            <aside>
              <ListChecks />
              <i />
              <i />
              <i />
              <i />
            </aside>
            <div className="dbs-workspace-main">
              <div className="commerce-nav">
                <strong>DBS Agencies</strong>
                <small>DEMONSTRATION DATA</small>
              </div>
              <div className="dbs-heading">
                <div>
                  <small>REGULAR ORDERS</small>
                  <h3>Everything in perspective.</h3>
                </div>
                <Search />
              </div>
              <div className="dbs-summary">
                <span>
                  Organize<strong>One workspace.</strong>
                </span>
                <span>
                  Review<strong>A clear next step.</strong>
                </span>
              </div>
              <div className="dbs-table">
                <div>
                  <span>REFERENCE</span>
                  <span>WORKFLOW</span>
                  <span>STATUS</span>
                </div>
                {[
                  ['DEMO-001', 'Regular order', 'To review'],
                  ['DEMO-002', 'Regular order', 'In progress'],
                  ['DEMO-003', 'Regular order', 'Reviewed'],
                ].map(([id, label, status], i) => (
                  <div key={id}>
                    <strong>{id}</strong>
                    <span>{label}</span>
                    <span className={`order-status status-${i}`}>{status}</span>
                  </div>
                ))}
              </div>
              <small className="dbs-disclosure">
                Fictional records · illustrative status labels
              </small>
            </div>
          </div>
        </ConceptWindow>
        <div className="dbs-workflow-card">
          <ListChecks />
          <span>FROM ORDER TO OVERVIEW</span>
          <div>
            <i />
            Organize
            <ChevronRight />
            Review
            <ChevronRight />
            Follow up
          </div>
        </div>
      </div>
    );
  if (slug === 'new-gen-bio-science')
    return (
      <div className="commerce-scene neugen-scene">
        <div className="science-orbit orbit-a" />
        <div className="science-orbit orbit-b" />
        <span className="scene-backdrop-word" aria-hidden="true">
          science. clearly.
        </span>
        <ConceptWindow title="New Gen bio science / Corporate commerce concept">
          <div className="commerce-nav">
            <strong>
              <Dna /> New Gen bio science
            </strong>
            <small>OUR COMPANY / PRODUCTS</small>
          </div>
          <div className="neugen-store">
            <div>
              <small>ANIMAL HEALTH / BIOSCIENCES</small>
              <h3>
                Clarity in every
                <br />
                <em>connection.</em>
              </h3>
              <p>
                Explore our world.
                <br />
                Find your product category.
              </p>
              <div className="science-categories">
                <span>
                  <FlaskConical />
                  Poultry
                  <ChevronRight />
                </span>
                <span>
                  <Dna />
                  Ruminant
                  <ChevronRight />
                </span>
              </div>
            </div>
            <ProductBottle category="Poultry" />
          </div>
        </ConceptWindow>
        <div className="commerce-phone neugen-phone">
          <span className="phone-notch" />
          <Dna />
          <strong>
            Product discovery,
            <br />
            made clearer.
          </strong>
          <ProductBottle category="Ruminant" />
          <span>
            Browse by category <ChevronRight />
          </span>
        </div>
        <span className="scene-floating-label">STRUCTURED / ACCESSIBLE / CONNECTED</span>
      </div>
    );
  return null;
}
