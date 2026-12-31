# Portfolio website

The source of [briggerp.github.io](https://briggerp.github.io), built with React, TypeScript and Vite.

## Structure

| Path | Contents |
| --- | --- |
| `app/src/content.ts` | All text, links and media on the site |
| `app/src/components/` | React components |
| `app/src/styles.css` | Styles |
| `resources/` | Images, videos and PDFs |
| `index.html`, `404.html`, `projects/`, `assets/` | Build output, served by GitHub Pages |

`msc_rsc.html`, `bsc_mecheng.html` and `professional_experience.html` are also build output. They redirect links to the previous site.

## Changing the site

You need Node.js 22 or later.

```bash
cd app
npm install
npm run dev
```

To publish a change, run `npm run build`, commit the source together with the build output, and merge to `main`. The build renders every page to static HTML, so the content is readable without JavaScript.

`npm run preview` serves the built site at http://localhost:4173.

A new project in `content.ts` gets its own page at `/projects/<slug>/` with the next build.
