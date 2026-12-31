import type { Comparison, Link, Video } from '../content';

export function LinkList({ links }: { links: Link[] }) {
  return (
    <ul className="links">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href}>
            {label}
            {href.endsWith('.pdf') && ' (PDF)'}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function VideoFigure({ video }: { video: Video }) {
  return (
    <figure className={video.portrait ? 'video tall' : 'video'}>
      <video controls muted playsInline preload="none" poster={video.poster} src={video.src} />
      <figcaption>{video.label}</figcaption>
    </figure>
  );
}

export function ComparisonChart({ comparison }: { comparison: Comparison }) {
  const max = Math.max(...comparison.bars.map((bar) => bar.value));
  return (
    <div className="chart">
      <h3>{comparison.title}</h3>
      <dl>
        {comparison.bars.map(({ label, value, highlight }) => (
          <div key={label} className={highlight ? 'highlight' : undefined}>
            <dt>{label}</dt>
            <dd>
              <span className="track" aria-hidden="true">
                <span className="bar" style={{ width: `${(value / max) * 100}%` }} />
              </span>
              <span className="value">
                {value} {comparison.unit}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
