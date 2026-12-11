import {
  Blocks,
  Check,
  Code2,
  Heart,
  Leaf,
  PanelsTopLeft,
  Search,
  ShoppingBasket,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { projects, type Project } from '@/data';
import { CommerceVisual } from './commerce-visuals';
import { OperationsVisual } from './operations-visuals';

function WindowBar({ name }: { name: string }) {
  return (
    <div className="window-bar">
      <span className="window-dots">
        <i />
        <i />
        <i />
      </span>
      <span>{name}</span>
      <span>•••</span>
    </div>
  );
}

export function ProjectVisual({
  slug,
  className = '',
}: {
  slug: Project['slug'];
  className?: string;
}) {
  return (
    <div
      className={`project-visual visual-${slug} ${className}`}
      role="img"
      aria-label={`${projects.find((p) => p.slug === slug)?.title || slug} conceptual interface mockup. Illustrative design, not a production screenshot.`}
    >
      {slug === 'matrimonial' && (
        <>
          <div className="matri-orbit" />
          <div className="mock-window matri-window">
            <WindowBar name="a meaningful connection" />
            <div className="matri-nav">
              <Heart size={18} /> together<span>Discover · Our story</span>
            </div>
            <div className="matri-main">
              <small>A NEW CHAPTER</small>
              <h3>
                Good things begin
                <br />
                with a <em>connection.</em>
              </h3>
              <p>A thoughtful space for meaningful possibilities.</p>
              <span className="fake-button">Find your connection</span>
              <div className="matri-flowers">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="mock-phone matri-phone">
            <span className="phone-notch" />
            <Heart size={20} />
            <h4>
              Your story
              <br />
              starts here.
            </h4>
            <div className="abstract-profile">
              <Heart size={34} />
            </div>
            <span>Make a meaningful connection.</span>
            <div className="fake-line" />
            <div className="fake-line short" />
            <span className="fake-button">Explore profiles</span>
          </div>
        </>
      )}
      {slug === 'genedit-ui' && (
        <>
          <div className="gen-grid" />
          <div className="mock-window gen-window">
            <WindowBar name="GenEdit UI · Concept workspace" />
            <div className="gen-toolbar">
              <span>
                <Blocks size={18} /> GenEdit
              </span>
              <small>DESIGN WITH INTENT</small>
            </div>
            <div className="gen-body">
              <div className="gen-prompt">
                <Sparkles size={22} />
                <h4>
                  What would you
                  <br />
                  like to change?
                </h4>
                <div className="prompt-preview">
                  Make this interface
                  <br />
                  feel a little more human.<span>⌘ ↵</span>
                </div>
                <small>SELECT · DESCRIBE · REFINE</small>
              </div>
              <div className="gen-preview">
                <div className="gen-preview-nav">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="gen-preview-label">YOUR NEXT IDEA</span>
                <h4>
                  Room for
                  <br />
                  <em>possibility.</em>
                </h4>
                <div className="gen-preview-shapes">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="selection-tag">
                  <Code2 size={12} /> component: hero
                </div>
              </div>
            </div>
            <div className="gen-bottom">
              <span>
                <Check size={12} /> Preview before you commit
              </span>
              <SlidersHorizontal size={14} />
            </div>
          </div>
          <span className="floating-token">{'<idea />'}</span>
        </>
      )}
      {slug === 'sol-ai' && (
        <>
          <div className="solar-sun" />
          <div className="solar-panels">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-window solar-window">
            <WindowBar name="SOL.AI · Interface direction" />
            <div className="solar-nav">
              <Sun size={21} /> SOL.AI<span>Energy, made clearer.</span>
            </div>
            <div className="solar-body">
              <span className="micro-label">A SUSTAINABLE PERSPECTIVE</span>
              <h3>
                Tomorrow starts
                <br />
                with better <em>energy.</em>
              </h3>
              <div className="solar-tiles">
                <div>
                  <Sun />
                  <strong>Solar energy</strong>
                  <small>Explore the possibilities</small>
                </div>
                <div>
                  <Leaf />
                  <strong>Green hydrogen</strong>
                  <small>A cleaner direction</small>
                </div>
              </div>
            </div>
          </div>
          <div className="solar-stamp">
            <Leaf size={25} />
            <span>
              Designed for
              <br />a greener future
            </span>
          </div>
        </>
      )}
      {slug === 'crm-platform' && (
        <>
          <div className="crm-background-word">clarity.</div>
          <div className="mock-window crm-window">
            <WindowBar name="CRM · Illustrative workspace" />
            <div className="crm-body">
              <div className="crm-sidebar">
                <Blocks />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="crm-content">
                <div className="crm-title">
                  <div>
                    <small>WORKSPACE</small>
                    <h3>A clearer overview.</h3>
                  </div>
                  <Users size={22} />
                </div>
                <div className="crm-stats">
                  <div>
                    <span>Customer information</span>
                    <strong>Organized.</strong>
                  </div>
                  <div>
                    <span>Business workflows</span>
                    <strong>Connected.</strong>
                  </div>
                </div>
                <div className="crm-table">
                  <div>
                    <span>ILLUSTRATIVE WORKFLOW</span>
                    <span>STAGE</span>
                  </div>
                  {[
                    ['Discovery', 'Understand'],
                    ['Interface design', 'Create'],
                    ['Implementation', 'Build'],
                    ['Quality review', 'Validate'],
                  ].map(([a, b]) => (
                    <div key={a}>
                      <span>
                        <i />
                        {a}
                      </span>
                      <span className="crm-pill">{b}</span>
                    </div>
                  ))}
                </div>
                <small className="mock-data-note">Demonstration content only</small>
              </div>
            </div>
          </div>
        </>
      )}
      {slug === 'zingmart' && (
        <>
          <div className="zing-word">
            fresh
            <br />
            <em>thinking.</em>
          </div>
          <div className="grocery-orb orb-one" />
          <div className="grocery-orb orb-two" />
          <div className="mock-phone zing-phone">
            <span className="phone-notch" />
            <div className="zing-nav">
              <ShoppingBasket size={20} />
              <strong>
                zingmart<span>®</span>
              </strong>
            </div>
            <small>EVERYDAY, A LITTLE FRESHER</small>
            <h3>
              Good food.
              <br />
              Good days.
            </h3>
            <div className="zing-search">
              <Search size={13} /> Find your everyday essentials
            </div>
            <div className="zing-banner">
              <span>
                Fresh finds
                <br />
                <strong>for your day.</strong>
              </span>
              <Leaf size={42} />
            </div>
            <div className="produce-grid">
              <div>
                <span className="produce avocado" />
                <small>Fresh produce</small>
              </div>
              <div>
                <span className="produce orange" />
                <small>Seasonal picks</small>
              </div>
            </div>
            <div className="zing-bottom">
              <ShoppingBasket size={16} />
              <Search size={16} />
              <Heart size={16} />
            </div>
          </div>
          <span className="zing-sticker">
            a little
            <br />
            <em>fresh.</em>
          </span>
        </>
      )}
      {slug === 'nexlaun-ai' && (
        <>
          <div className="nexlaun-orbit" />
          <span className="nexlaun-word">
            intelligence,
            <br />
            <em>with direction.</em>
          </span>
          <div className="mock-window nexlaun-window">
            <WindowBar name="Nexlaun AI · Concept studio" />
            <div className="nexlaun-mock-body">
              <span className="eyebrow">PRODUCT INTELLIGENCE</span>
              <h3>A new perspective.</h3>
              <div className="nexlaun-mock-product">
                <span>◒</span>
                <div>
                  <strong>Everyday bottle</strong>
                  <small>Illustrative sample product</small>
                </div>
              </div>
              <div className="nexlaun-mock-insight">
                <Sparkles size={18} />
                <div>
                  <small>SEASONAL DIRECTION</small>
                  <strong>Warm-weather routines</strong>
                </div>
              </div>
              <div className="nexlaun-mock-bars">
                {[35, 62, 48, 85, 70, 94, 55].map((v, i) => (
                  <i key={i} style={{ height: `${v}%` }} />
                ))}
              </div>
              <small>Fictional illustration · no market data</small>
            </div>
          </div>
          <div className="nexlaun-floating-card">
            <Sparkles size={24} />
            <span>
              From a product
              <br />
              to <em>a possibility.</em>
            </span>
            <small>ANALYZE · EXPLORE · REVIEW</small>
          </div>
        </>
      )}
      <CommerceVisual slug={slug} />
      <OperationsVisual slug={slug} />
      <span className="concept-label">Conceptual interface · not a production screenshot</span>
    </div>
  );
}
