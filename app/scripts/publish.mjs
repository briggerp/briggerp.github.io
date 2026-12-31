// Renders every page to static HTML and copies the result to the repository
// root, which is the folder GitHub Pages serves.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(app, '..');
const origin = 'https://briggerp.github.io';

const { pages, render } = await import(resolve(app, '.build/server/entry-server.js'));
const template = await readFile(resolve(app, '.build/client/index.html'), 'utf8');

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head({ path, title, description, image }) {
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${origin}${path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${origin}${path}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${origin}${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
}

async function write(file, html) {
  const target = resolve(site, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}

// Both folders hold build output only.
await rm(resolve(site, 'assets'), { recursive: true, force: true });
await rm(resolve(site, 'projects'), { recursive: true, force: true });
await cp(resolve(app, '.build/client/assets'), resolve(site, 'assets'), { recursive: true });

// Replacement functions keep "$" in the content from being read as a pattern.
const fill = (headHtml, path) =>
  template.replace('<!--head-->', () => headHtml).replace('<!--app-->', () => render(path));

for (const page of pages) {
  await write(`${page.path.slice(1)}index.html`, fill(head(page), page.path));
}
await write(
  '404.html',
  fill('<title>Page not found, Philippe Brigger</title>\n    <meta name="robots" content="noindex" />', '/404'),
);

// Links to the pages of the previous site keep working.
const moved = {
  'msc_rsc.html': '/#msc',
  'bsc_mecheng.html': '/#bsc',
  'professional_experience.html': '/#experience',
};
for (const [file, target] of Object.entries(moved)) {
  await write(
    file,
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page moved</title>
    <link rel="canonical" href="${origin}/" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body><a href="${target}">This page has moved</a></body>
</html>
`,
  );
}

console.log(`Published ${pages.length} pages to ${site}`);
