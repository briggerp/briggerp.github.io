import { projects } from './content';
import { Footer, Header } from './components/Layout';
import { Home } from './components/Home';
import { ProjectPage } from './components/ProjectPage';

export function App({ path }: { path: string }) {
  const slug = path.match(/^\/projects\/([^/]+)/)?.[1];
  const project = projects.find((candidate) => candidate.slug === slug);
  const isHome = path === '/' || path === '/index.html';

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header isHome={isHome} />
      <main id="main">
        {isHome ? <Home /> : project ? <ProjectPage project={project} /> : <NotFound />}
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <section className="band not-found">
      <h1>This page doesn’t exist</h1>
      <p>
        <a href="/">Go to the start page</a>
      </p>
    </section>
  );
}
