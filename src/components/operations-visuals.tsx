import {
  ArrowUpRight,
  Boxes,
  CircleCheck,
  Crosshair,
  ScanLine,
  Users,
  Warehouse,
} from 'lucide-react';

function WindowStrip({ title }: { title: string }) {
  return (
    <div className="operations-window-strip">
      <span>● ● ●</span>
      <span>{title}</span>
      <span>•••</span>
    </div>
  );
}
function SampleFrame() {
  return (
    <svg viewBox="0 0 340 215" aria-hidden="true" className="annotation-sample">
      <path d="M20 184H320M35 195H305" stroke="#53647d" strokeWidth="2" />
      <path d="M90 94H230V161H90Z" fill="#788ca8" stroke="#b7c8df" strokeWidth="2" />
      <ellipse cx="90" cy="127" rx="34" ry="39" fill="#566e8c" stroke="#bacde2" strokeWidth="2" />
      <ellipse cx="90" cy="127" rx="22" ry="27" fill="#263c56" stroke="#8ea8c7" strokeWidth="3" />
      <path
        d="M82 116H26V138H82M124 101V153M142 101V153M160 101V153M178 101V153M196 101V153M214 101V153"
        fill="none"
        stroke="#c1d2e3"
        strokeWidth="5"
      />
      <path d="M112 163V181H148V163M206 163V181H242V163M148 72H202V94H148Z" fill="#8ca1b9" />
      <path d="M244 112H297V140H244" fill="#4d6785" stroke="#b7c8df" strokeWidth="2" />
      <rect
        x="46"
        y="59"
        width="214"
        height="127"
        rx="3"
        stroke="#a4cbff"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
      />
      <g fill="#d7e7ff">
        {[
          [46, 59],
          [260, 59],
          [46, 186],
          [260, 186],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" />
        ))}
      </g>
      <rect x="46" y="40" width="106" height="19" rx="3" fill="#d7e7ff" />
      <text x="54" y="53" fill="#14213d" fontSize="9" fontFamily="monospace">
        SAMPLE REGION
      </text>
    </svg>
  );
}

export function OperationsVisual({ slug }: { slug: string }) {
  if (slug === 'predictive-maintenance')
    return (
      <div className="operations-scene predictive-scene">
        <div className="operations-window">
          <WindowStrip title="Predictive Maintenance / Interface concept" />
          <div className="operations-heading">
            <div>
              <small>COMPUTER VISION WORKSPACE</small>
              <h3>Inspect. Annotate. Clarify.</h3>
            </div>
            <ScanLine />
          </div>
          <div className="annotation-workspace">
            <div className="annotation-viewport">
              <div>
                <span>Illustrative visual sample</span>
                <Crosshair />
              </div>
              <SampleFrame />
              <small>Concept frame · no model inference</small>
            </div>
            <div className="annotation-notes">
              <span className="operations-mini-label">ANNOTATION LAYER</span>
              <div>
                <Crosshair />
                <strong>Region of interest</strong>
                <span>Illustrative object label</span>
              </div>
              <div>
                <CircleCheck />
                <strong>Review notes</strong>
                <span>Make the label clear.</span>
              </div>
              <p>UI design and annotation work.</p>
            </div>
          </div>
          <div className="operations-bottom">
            <span>OBSERVE / LABEL / REVIEW</span>
            <span>PORTFOLIO CONCEPT</span>
          </div>
        </div>
        <div className="operations-floating-card">
          <Crosshair />
          <div>
            <strong>Design meets detail.</strong>
            <small>CV MODEL UI + ANNOTATION</small>
          </div>
        </div>
      </div>
    );
  if (slug === 'lead-management-platform')
    return (
      <div className="operations-scene lead-scene">
        <div className="operations-window">
          <WindowStrip title="Lead Management Platform / CRM concept" />
          <div className="lead-workspace">
            <aside>
              <Boxes />
              <span>
                <Users />
                Leads
              </span>
              <span>
                <Warehouse />
                Warehouse
              </span>
              <span>
                <CircleCheck />
                Workspace
              </span>
            </aside>
            <div className="lead-workspace-main">
              <div className="operations-heading">
                <div>
                  <small>CRM + WAREHOUSE MANAGEMENT</small>
                  <h3>One connected workspace.</h3>
                </div>
                <ArrowUpRight />
              </div>
              <div className="lead-concept-board">
                {['New lead', 'In review', 'Follow up'].map((label, i) => (
                  <div key={label}>
                    <small>{label}</small>
                    <div>
                      <Users />
                      <strong>Sample lead {String(i + 1).padStart(2, '0')}</strong>
                      <span>Fictional demonstration record</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="warehouse-concept">
                <div>
                  <Warehouse />
                  <small>WAREHOUSE AREA</small>
                  <strong>Operations, in view.</strong>
                  <span>Illustrative workspace structure</span>
                </div>
                <div className="warehouse-shelves" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="operations-bottom">
                <span>DESIGN + DEVELOPMENT</span>
                <span>FICTIONAL DATA ONLY</span>
              </div>
            </div>
          </div>
        </div>
        <div className="operations-floating-card">
          <Warehouse />
          <div>
            <strong>Beyond the lead.</strong>
            <small>COMPLETE CRM + WAREHOUSE</small>
          </div>
        </div>
      </div>
    );
  return null;
}
