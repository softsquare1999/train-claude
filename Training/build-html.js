// ponytail: build script only, no framework — reads Slides/*.md + agenda.md,
// embeds raw markdown, renders client-side with marked.js from CDN.
// Slides/*.md -> presentation (one page visible at a time, arrow keys/buttons).
// agenda.md   -> plain scrollable reference doc (it's a table, not a deck).
// Run: node Training/build-html.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const slidesDir = path.join(root, 'Slides');
const slideFiles = fs
  .readdirSync(slidesDir)
  .filter((f) => f.endsWith('.md'))
  .sort();

const sharedHead = (title) => `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>`;

const sharedContentCss = `
  h1 { font-size: 1.8rem; border-bottom: 2px solid #1f2328; padding-bottom: .4rem; }
  h2 { font-size: 1.4rem; margin-top: 0; color: #0b5fff; }
  h3, h4 { color: #333; }
  table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: .95rem; }
  th, td { border: 1px solid #ddd; padding: .5rem .7rem; text-align: left; }
  th { background: #f0f0f0; }
  blockquote { border-left: 4px solid #0b5fff; margin: 1rem 0; padding: .3rem 1rem; background: #eef4ff; color: #333; }
  em { color: #444; }
  a { color: #0b5fff; }
  pre {
    position: relative; background: #1e1e2e; color: #e6e6e6;
    padding: 1rem 1rem; border-radius: 8px; overflow-x: auto; font-size: .85rem; text-align: left;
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
`;

const copyBtnScript = `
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
`;

function docTemplate(title, markdown) {
  return `<!DOCTYPE html>
<html lang="th">
<head>
${sharedHead(title)}
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 2rem 1rem 6rem;
    font-family: "Sarabun", "Segoe UI", sans-serif;
    background: #fafafa; color: #1f2328; line-height: 1.65;
  }
  main { max-width: 760px; margin: 0 auto; }
  hr { border: none; border-top: 1px dashed #ccc; margin: 2.5rem 0; }
  ${sharedContentCss}
</style>
</head>
<body>
<main id="content"></main>
<script id="raw-md" type="text/markdown">${markdown.replace(/<\/script>/g, '<\\/script>')}</script>
<script>
  document.getElementById('content').innerHTML = marked.parse(document.getElementById('raw-md').textContent);
  ${copyBtnScript}
</script>
</body>
</html>
`;
}

function slideTemplate(title, meta, slidesMarkdown) {
  const slidesJson = JSON.stringify(slidesMarkdown);
  return `<!DOCTYPE html>
<html lang="th">
<head>
${sharedHead(title)}
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0; display: flex; flex-direction: column;
    font-family: "Sarabun", "Segoe UI", sans-serif;
    background: #e9ecf1; color: #1f2328;
  }
  header.bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: .5rem 1.2rem; background: #1f2328; color: #eee; font-size: .85rem;
  }
  header.bar a { color: #9cc2ff; text-decoration: none; }
  .progress { height: 4px; background: #d5d9e0; }
  .progress-fill { height: 100%; background: #0b5fff; width: 0%; transition: width .2s; }
  .stage {
    flex: 1; display: flex; align-items: center; justify-content: center;
    overflow: hidden; position: relative; padding: 2rem;
  }
  .slide {
    display: none; max-width: 860px; width: 100%; max-height: 100%;
    overflow-y: auto; background: #fff; border-radius: 12px;
    padding: 2.5rem 3rem; box-shadow: 0 4px 24px rgba(0,0,0,.12);
    line-height: 1.6;
  }
  .slide.active { display: block; }
  .slide.title-slide { text-align: center; }
  .slide.title-slide h1 { border: none; font-size: 2.2rem; }
  .slide.title-slide .meta { color: #666; margin-top: .5rem; }
  ${sharedContentCss}
  nav.controls {
    display: flex; align-items: center; justify-content: center; gap: 1rem;
    padding: .8rem; background: #1f2328;
  }
  nav.controls button {
    background: #0b5fff; color: #fff; border: none; border-radius: 6px;
    padding: .5rem 1.1rem; font-size: .9rem; cursor: pointer;
  }
  nav.controls button:disabled { background: #555; cursor: default; }
  nav.controls .count { color: #ccc; font-size: .85rem; min-width: 4rem; text-align: center; }
</style>
</head>
<body>
<header class="bar">
  <a href="../agenda.html">← Agenda</a>
  <span>${title}${meta ? ' · ' + meta : ''}</span>
</header>
<div class="progress"><div class="progress-fill" id="progress-fill"></div></div>
<div class="stage" id="stage"></div>
<nav class="controls">
  <button id="prev">◀ ก่อนหน้า</button>
  <span class="count" id="count"></span>
  <button id="next">ถัดไป ▶</button>
</nav>
<script id="raw-slides" type="application/json">${slidesJson}</script>
<script>
  const rawSlides = JSON.parse(document.getElementById('raw-slides').textContent);
  const stage = document.getElementById('stage');
  rawSlides.forEach((md, i) => {
    const section = document.createElement('section');
    section.className = 'slide' + (i === 0 ? ' title-slide' : '');
    section.innerHTML = marked.parse(md);
    stage.appendChild(section);
  });
  ${copyBtnScript}

  const slides = Array.from(document.querySelectorAll('.slide'));
  const countEl = document.getElementById('count');
  const fillEl = document.getElementById('progress-fill');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  let idx = 0;

  function render() {
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    countEl.textContent = (idx + 1) + ' / ' + slides.length;
    fillEl.style.width = ((idx + 1) / slides.length * 100) + '%';
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === slides.length - 1;
  }
  function go(delta) {
    idx = Math.max(0, Math.min(slides.length - 1, idx + delta));
    render();
  }
  prevBtn.onclick = () => go(-1);
  nextBtn.onclick = () => go(1);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  render();
</script>
</body>
</html>
`;
}

// agenda.md — plain doc, links rewritten to point at generated .html decks
let agendaMd = fs.readFileSync(path.join(root, 'agenda.md'), 'utf8');
agendaMd = agendaMd.replace(/Slides\/([\w-]+)\.md/g, 'Slides/$1.html');
fs.writeFileSync(path.join(root, 'agenda.html'), docTemplate('Agenda', agendaMd), 'utf8');
console.log('wrote agenda.html');

// Slides/*.md — presentation decks split on the "---" page separators
for (const file of slideFiles) {
  const src = path.join(slidesDir, file);
  const out = path.join(slidesDir, file.replace(/\.md$/, '.html'));
  const raw = fs.readFileSync(src, 'utf8');

  const chunks = raw
    .split(/\n\s*---\s*\n/)
    .map((c) => c.trim())
    .filter(Boolean);

  const firstLine = raw.split('\n')[0].replace(/^#\s*/, '').trim();
  const metaLine = (chunks[0].split('\n').find((l) => l.trim() && !l.startsWith('#')) || '').trim();

  fs.writeFileSync(out, slideTemplate(firstLine, metaLine, chunks), 'utf8');
  console.log('wrote', path.relative(root, out));
}
