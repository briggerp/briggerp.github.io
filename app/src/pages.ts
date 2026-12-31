import { profile, projects } from './content';

export interface Page {
  path: string;
  title: string;
  description: string;
  image: string;
}

/** Every page that the build writes out as its own HTML file. */
export const pages: Page[] = [
  {
    path: '/',
    title: 'Philippe Brigger, Forward Deployed Engineer',
    description: profile.summary,
    image: '/resources/media/social.jpg',
  },
  ...projects.map((project) => ({
    path: `/projects/${project.slug}/`,
    title: `${project.title}, Philippe Brigger`,
    description: project.summary,
    image: project.slug === 'labyrinth' ? '/resources/media/labyrinth.jpg' : '/resources/media/social.jpg',
  })),
];
