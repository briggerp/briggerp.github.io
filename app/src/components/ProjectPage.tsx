import { projects, type Project } from '../content';
import { ComparisonChart, LinkList, VideoFigure } from './Media';

export function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const charts = project.comparisons && <Charts comparisons={project.comparisons} />;
  const videos = project.videos?.map((video) => <VideoFigure key={video.src} video={video} />);

  // The introduction sits beside a picture, or else a chart. A project whose
  // picture is only a still of its video uses the full width instead.
  const picture = project.image && project.slug !== 'turtlebot' && (
    <img src={project.image.src} alt={project.image.alt} />
  );
  // An upright clip is narrow enough to take the place of the picture.
  const upright = project.videos?.[0].portrait;
  const visual = picture || (upright && videos) || (!videos && charts);
  const evidence = videos && charts;

  return (
    <article className="project">
      <div className={visual ? 'band project-head' : 'band project-head no-picture'}>
        <div>
          <a className="back" href="/#projects">
            All projects
          </a>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <dl className="facts">
            <Fact term="Year" value={project.year} />
            <Fact term="Where" value={project.context} />
            <Fact term="Role" value={project.role} />
            <Fact term="Tools" value={project.stack} />
          </dl>
        </div>
        {visual}
      </div>

      {evidence ? (
        <div className="band evidence">
          <div>{videos}</div>
          {charts}
        </div>
      ) : (
        !upright && videos && <div className="band wide">{videos}</div>
      )}

      <div className="band story">
        {project.sections.map(({ heading, text }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        {project.links.length > 0 && (
          <section>
            <h2>Read more</h2>
            <LinkList links={project.links} />
          </section>
        )}
      </div>

      {project.youtube && (
        <div className="band youtube">
          <h2>Videos</h2>
          <div className="youtube-grid">
            {project.youtube.map(({ id, title }) => (
              <figure key={id}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${id}?mute=1`}
                  title={title}
                  loading="lazy"
                  allow="fullscreen; encrypted-media; picture-in-picture"
                />
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      <a className="band next" href={`/projects/${next.slug}/`}>
        <span>Next project</span>
        <strong>{next.title}</strong>
      </a>
    </article>
  );
}

function Charts({ comparisons }: { comparisons: NonNullable<Project['comparisons']> }) {
  return (
    <div className="charts">
      {comparisons.items.map((comparison) => (
        <ComparisonChart key={comparison.title} comparison={comparison} />
      ))}
      <p className="note">{comparisons.note}</p>
    </div>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt>{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}
