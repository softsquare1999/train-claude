// ponytail: build script only, no framework — reads Slides/*.md + agenda.md,
// embeds raw markdown, renders client-side with marked.js from CDN.
// Run: node Training/build-html.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const slidesDir = path.join(root, 'Slides');
const files = [
  { src: path.join(root, 'agenda.md'), out: path.join(root, 'agenda.html'), title: 'Agenda' },
  ...fs
    .readdirSync(slidesDir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => ({
      src: path.join(slidesDir, f),
      out: path.join(slidesDir, f.replace(/\.md$/, '.html')),
      title: f.replace(/\.md$/, ''),
    })),
];

const template = (title, markdown) => `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 2rem 1rem 6rem;
    font-family: "TH Sarabun New", "Segoe UI", -apple-system, sans-serif;
    background: #fafafa; color: #1f2328; line-height: 1.65;
  }
  main { max-width: 760px; margin: 0 auto; }
  h1 { font-size: 1.6rem; border-bottom: 2px solid #1f2328; padding-bottom: .4rem; }
  h2 { font-size: 1.25rem; margin-top: 3rem; color: #0b5fff; }
  h3, h4 { color: #333; }
  hr { border: none; border-top: 1px dashed #ccc; margin: 2.5rem 0; }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: .95rem; }
  th, td { border: 1px solid #ddd; padding: .5rem .7rem; text-align: left; }
  th { background: #f0f0f0; }
  blockquote { border-left: 4px solid #0b5fff; margin: 1rem 0; padding: .3rem 1rem; background: #eef4ff; color: #333; }
  em { color: #444; }
  a { color: #0b5fff; }
  pre {
    position: relative; background: #1e1e2e; color: #e6e6e6;
    padding: 1rem 1rem; border-radius: 8px; overflow-x: auto; font-size: .9rem;
  }
  code { font-family: "Cascadia Code", Consolas, monospace; }
  :not(pre) > code { background: #eee; padding: .1rem .35rem; border-radius: 4px; font-size: .9em; }
  .copy-btn {
    position: absolute; top: .5rem; right: .5rem;
    background: #333; color: #eee; border: none; border-radius: 5px;
    padding: .25rem .6rem; font-size: .75rem; cursor: pointer; opacity: .7;
  }
  .copy-btn:hover { opacity: 1; }
  .copy-btn.copied { background: #1f8a3d; opacity: 1; }
  nav.top { max-width: 760px; margin: 0 auto 1rem; font-size: .9rem; }
  nav.top a { margin-right: 1rem; }
</style>
</head>
<body>
<nav class="top"><a href="../agenda.html">← Agenda</a></nav>
<main id="content"></main>
<script id="raw-md" type="text/markdown">${markdown.replace(/<\/script>/g, '<\\/script>')}</script>
<script>
  const raw = document.getElementById('raw-md').textContent;
  document.getElementById('content').innerHTML = marked.parse(raw);

  document.querySelectorAll('pre').forEach((pre) => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.onclick = () => {
      navigator.clipboard.writeText(pre.innerText.replace(/Copy$/, '').trim());
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1200);
    };
    pre.appendChild(btn);
  });
</script>
</body>
</html>
`;

for (const { src, out, title } of files) {
  let markdown = fs.readFileSync(src, 'utf8');
  const isAgenda = src.endsWith('agenda.md');
  if (isAgenda) markdown = markdown.replace(/Slides\/([\w-]+)\.md/g, 'Slides/$1.html');
  let html = template(title, markdown);
  if (isAgenda) html = html.replace('<nav class="top"><a href="../agenda.html">← Agenda</a></nav>', '');
  fs.writeFileSync(out, html, 'utf8');
  console.log('wrote', path.relative(root, out));
}
