import {
  Blocks,
  Sparkles,
  ShoppingBag,
  LayoutDashboard,
  Search,
  MessageCircle,
} from 'lucide-react';
export function DemoPreview({ kind, accent }: { kind: string; accent: string }) {
  const style = { '--demo-accent': accent } as React.CSSProperties;
  return (
    <div
      className={`demo-preview ${kind === 'Mobile Application UI' ? 'demo-mobile' : ''}`}
      style={style}
    >
      <div className="demo-header">
        <Blocks size={18} />
        <strong>
          {kind === 'E-commerce Interface'
            ? 'everyday.'
            : kind === 'Portfolio Interface'
              ? 'Studio / Sample'
              : 'Workspace'}
        </strong>
        <span>DEMO</span>
      </div>
      {kind === 'Dashboard' ? (
        <>
          <div className="demo-title">
            <small>YOUR SPACE, AT A GLANCE</small>
            <h3>Make room for good work.</h3>
          </div>
          <div className="demo-stat-row">
            <div>
              <small>Ideas</small>
              <strong>12</strong>
            </div>
            <div>
              <small>In progress</small>
              <strong>04</strong>
            </div>
            <div>
              <small>Reviewed</small>
              <strong>08</strong>
            </div>
          </div>
          <div
            className="demo-chart"
            role="img"
            aria-label="Decorative chart with fictional sample values"
          >
            {[35, 55, 42, 72, 62, 90, 78, 96].map((v, i) => (
              <i key={i} style={{ height: `${v}%` }} />
            ))}
          </div>
          <small className="demo-footnote">Fictional sample data</small>
        </>
      ) : kind === 'Login Interface' ? (
        <div className="demo-login">
          <span className="demo-spark">
            <Sparkles />
          </span>
          <h3>A fresh start.</h3>
          <p>Welcome to your sample workspace.</p>
          <div className="demo-field">Email address</div>
          <div className="demo-field">Password</div>
          <div className="demo-fake-button">Sign in · visual example</div>
        </div>
      ) : kind === 'E-commerce Interface' ? (
        <>
          <div className="demo-title">
            <small>THOUGHTFUL EVERYDAY OBJECTS</small>
            <h3>Less, but a little better.</h3>
          </div>
          <div className="demo-products">
            {['Studio mug', 'Desk plant', 'Notebook'].map((p, i) => (
              <div key={p}>
                <div className={`demo-object object-${i}`}>
                  <ShoppingBag size={32} />
                </div>
                <span>{p}</span>
                <small>Sample product</small>
              </div>
            ))}
          </div>
        </>
      ) : kind === 'Portfolio Interface' ? (
        <div className="demo-portfolio">
          <small>INDEPENDENT DESIGN STUDIO</small>
          <h3>
            Ideas worth
            <br />
            <em>making real.</em>
          </h3>
          <div className="demo-portfolio-art" />
          <span>Selected work / Concept direction</span>
        </div>
      ) : (
        <div className="demo-mobile-content">
          <small>A LITTLE SPACE FOR YOU</small>
          <h3>
            Your day,
            <br />
            with intention.
          </h3>
          <div className="demo-mobile-card">
            <Sparkles />
            <strong>A moment to focus</strong>
            <span>Sample daily activity</span>
          </div>
          <div className="demo-field">Explore your ideas</div>
          <div className="demo-mobile-nav">
            <LayoutDashboard size={18} />
            <Search size={18} />
            <MessageCircle size={18} />
          </div>
        </div>
      )}
    </div>
  );
}
