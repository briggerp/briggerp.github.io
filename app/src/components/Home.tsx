import {
  achievements,
  degrees,
  otherRoles,
  profile,
  projects,
  roles,
  skills,
  type Degree,
  type Project,
  type Role,
} from '../content';
import { LinkList, VideoFigure } from './Media';

export function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <Education />
      <Skills />
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-intro">
        <div className="hero-text">
          <h1>{profile.name}</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p>{profile.summary}</p>
          <div className="actions">
            <a className="button" href="#experience">
              View my experience
            </a>
            <a className="button quiet" href={profile.linkedin}>
              Connect on LinkedIn
            </a>
          </div>
        </div>
        <img
          className="portrait"
          src="/resources/media/portrait.webp"
          width="1101"
          height="1400"
          alt="Portrait of Philippe Brigger"
          fetchPriority="high"
        />
      </div>
      <ul className="achievements">
        {achievements.map(({ figure, source, text, href }) => (
          <li key={source}>
            <a href={href}>
              <strong>{figure}</strong>
              <span className="source">{source}</span>
              <span>{text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="band">
      <h2>Experience</h2>
      <ol className="roles">
        {roles.map((role) => (
          <RoleRow key={role.company} role={role} />
        ))}
      </ol>
      <h3 className="sub">Teaching, service and early work</h3>
      <ul className="other-roles">
        {otherRoles.map((role) => (
          <li key={role.company}>
            <h4>
              {role.title}, {role.company}
            </h4>
            <p className="when">{role.period}</p>
            <p>{role.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RoleRow({ role }: { role: Role }) {
  return (
    <li>
      <div>
        <h3>{role.company}</h3>
        <p className="role-title">{role.title}</p>
        <p className="when">{role.period}</p>
      </div>
      <div>
        <ul className="points">
          {role.points.map(({ lead, text }) => (
            <li key={lead}>
              <strong>{lead}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function Projects() {
  const [griffin, labyrinth, ...others] = projects;
  return (
    <section id="projects" className="band projects">
      <h2>Projects</h2>
      <Feature project={griffin} dark>
        <img
          src="/resources/media/griffin-dark.webp"
          width="1242"
          height="888"
          alt="The Griffin aerial manipulator standing in fog"
          loading="lazy"
        />
      </Feature>
      <Feature project={labyrinth}>
        <img
          src="/resources/media/labyrinth-rig.webp"
          width="965"
          height="1099"
          alt="A wooden labyrinth board with a camera above it and two motors that tilt it"
          loading="lazy"
        />
      </Feature>
      <div className="trio">
        {others.map((project) => (
          <Feature key={project.slug} project={project} />
        ))}
      </div>
      <p className="code-link">
        <a href={profile.github}>View my code on GitHub</a>
      </p>
    </section>
  );
}

interface FeatureProps {
  project: Project;
  dark?: boolean;
  /** The picture or clip beside the text. */
  children?: React.ReactNode;
}

function Feature({ project, dark, children }: FeatureProps) {
  const variant = dark ? ' dark' : children ? '' : ' plain';
  return (
    <article className={`feature${variant}`}>
      {children && <div className="feature-media">{children}</div>}
      <div className="feature-text">
        <h3>
          <a href={`/projects/${project.slug}/`}>{project.title}</a>
        </h3>
        <p className="when">
          {project.year}, {project.context}
        </p>
        <p>{project.summary}</p>
        <p className="stack">{project.stack}</p>
        <span className="more" aria-hidden="true">
          Read about the project
        </span>
      </div>
    </article>
  );
}

function Education() {
  return (
    <section id="education" className="band">
      <h2>Education</h2>
      {degrees.map((degree) => (
        <DegreeBlock key={degree.id} degree={degree} />
      ))}
    </section>
  );
}

function DegreeBlock({ degree }: { degree: Degree }) {
  return (
    <article id={degree.id} className="degree">
      <div className="degree-head">
        <h3>{degree.title}</h3>
        <p className="when">
          {degree.school}, {degree.period}
        </p>
        <p className="grade">{degree.grade}</p>
        <p>{degree.text}</p>
      </div>
      <div className="courses">
        {degree.courseGroups.map((group) => (
          <div key={group.heading}>
            <h4>{group.heading}</h4>
            {group.courses.map((course) => (
              <details key={course.title}>
                <summary>{course.title}</summary>
                <div className={course.video ? 'course-body with-video' : 'course-body'}>
                  <div className="course-text">
                    <p>{course.topics}</p>
                    {course.work && <p>{course.work}</p>}
                    {course.links && <LinkList links={course.links} />}
                  </div>
                  {course.video && <VideoFigure video={course.video} />}
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </article>
  );
}

function Skills() {
  return (
    <section id="skills" className="band skills">
      <h2>Skills</h2>
      <dl>
        {skills.map(({ area, items }) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
