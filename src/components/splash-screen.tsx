import { BrandMark } from './brand-mark';

// Runs before first paint, independently of React hydration or the portrait download.
// The default CSS hides the overlay, so a blocked script or storage still opens the site.
export const introScript = `(() => {
  const root = document.documentElement;
  if (document.hidden) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const animated = root.dataset.motion === 'full' && !motion.matches;
  const controller = new AbortController();
  const opts = { signal: controller.signal };
  const timeout = setTimeout(finish, animated ? 2300 : 950);
  function finish() {
    clearTimeout(timeout);
    controller.abort();
    delete root.dataset.intro;
    for (const prop of ['--land-x','--land-y','--land-scale']) root.style.removeProperty(prop);
  }
  function aim() {
    const flight = document.querySelector('.intro-flight');
    const brand = document.querySelector('.site-header .brand-mark');
    if (!flight || !brand) return;
    const dest = brand.getBoundingClientRect();
    const origin = flight.parentElement.getBoundingClientRect();
    root.style.setProperty('--land-x', (dest.left + dest.width/2 - origin.left - origin.width/2) + 'px');
    root.style.setProperty('--land-y', (dest.top + dest.height/2 - origin.top - origin.height/2) + 'px');
    root.style.setProperty('--land-scale', String(dest.height / flight.offsetHeight));
  }
  if (animated) {
    document.addEventListener('animationstart', (event) => {
      if (event.animationName === 'intro-sweep') aim();
      if (event.animationName === 'intro-depart' && root.dataset.intro === 'play') {
        aim();
        root.dataset.intro = 'exit';
      }
    }, opts);
    document.addEventListener('animationend', (event) => {
      if (event.animationName === 'intro-lifetime') finish();
    }, opts);
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') finish();
  }, opts);
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('.intro-skip')) finish();
  }, opts);
  document.addEventListener('visibilitychange', finish, opts);
  window.addEventListener('pagehide', finish, opts);
  if (animated) {
    window.addEventListener('hashchange', finish, opts);
    window.addEventListener('wheel', finish, { ...opts, passive: true });
    window.addEventListener('resize', aim, opts);
    motion.addEventListener('change', finish, opts);
  }
  root.dataset.intro = animated ? 'play' : 'static';
})();`;

export function SplashScreen() {
  return (
    <div className="portfolio-intro">
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-light" />
        <svg className="intro-orbits" viewBox="0 0 600 600" fill="none">
          <defs>
            <linearGradient id="intro-edge" x1="0" x2="1" y1="0" y2=".75">
              <stop stopColor="#aedaff" stopOpacity=".75" />
              <stop offset=".38" stopColor="#397bff" stopOpacity=".09" />
              <stop offset=".68" stopColor="#397bff" stopOpacity=".55" />
              <stop offset="1" stopColor="#aedaff" stopOpacity=".08" />
            </linearGradient>
          </defs>
          <g stroke="url(#intro-edge)">
            <circle cx="300" cy="300" r="206" />
            <circle cx="300" cy="300" r="247" opacity=".44" />
            <circle
              cx="300"
              cy="300"
              r="220"
              strokeDasharray="1 10.52"
              strokeWidth="3"
              opacity=".55"
            />
          </g>
          <g stroke="#74a9ff" opacity=".56">
            <path d="M300 40v22m0 476v22M40 300h22m476 0h22" />
            <path d="M111 157v-13h13m352 312h13v-13" />
          </g>
          <g className="intro-arc">
            <ellipse cx="300" cy="300" rx="275" ry="148" stroke="url(#intro-edge)" />
            <circle className="intro-star" cx="575" cy="300" r="4" fill="#c4e3ff" />
            <circle cx="25" cy="300" r="2.5" fill="#82b4ff" />
          </g>
        </svg>
      </div>
      <div className="intro-origin" aria-hidden="true">
        <div className="intro-flight">
          <div className="intro-emblem">
            <BrandMark />
          </div>
        </div>
      </div>
      <button className="intro-skip" type="button">
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
