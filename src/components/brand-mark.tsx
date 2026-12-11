import brand from '@/data/brand.json';

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`brand-mark ${className}`}
      viewBox={brand.viewBox}
      role="img"
      aria-label="SS monogram — design, develop, lead"
      fill="none"
    >
      <path className="brand-frame" d={brand.frame} />
      <ellipse
        className="brand-orbit"
        cx="48"
        cy="44"
        rx="46"
        ry="38"
        transform="rotate(-12 48 44)"
      />
      {brand.paths.map((path, i) => (
        <path
          key={i}
          className={`brand-stroke brand-stroke-${i}${path.accent ? ' brand-accent' : ''}`}
          d={path.d}
          pathLength="1"
        />
      ))}
      <circle className="brand-light" cx="87" cy="11" r="3" />
    </svg>
  );
}
