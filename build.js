// Builds dist/future-of-controls.html: one self-contained file (CSS, JS and fonts inlined)
// that opens offline by double-click. Usage: node build.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

let html = read('index.html');

// Inline the stylesheet, embedding the fonts as data URIs
let css = read('css/app.css').replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${fs.readFileSync(path.join(dir, 'fonts', f)).toString('base64')})`);
html = html.replace(/<link rel="preload"[^>]*>\n?/, '')
           .replace('<link rel="stylesheet" href="css/app.css">', () => `<style>\n${css}\n</style>`);

// Inline every script in load order
html = html.replace(/<script src="([^"]+)"><\/script>\n?/g, (_, src) =>
  `<script>\n/* ${src} */\n${read(src).replace(/<\/script/gi, '<\\/script')}\n</script>\n`);

fs.mkdirSync(path.join(dir, 'dist'), { recursive: true });
const out = path.join(dir, 'dist', 'future-of-controls.html');
fs.writeFileSync(out, html);
console.log(`Built ${path.relative(dir, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
