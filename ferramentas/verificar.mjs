// Abre todas as páginas no celular e no computador: erros, links quebrados, largura e capturas.
// Uso: npm run build && node ferramentas/verificar.mjs <pasta-das-capturas>   (precisa do Playwright)
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium, devices } = createRequire(import.meta.url)('playwright'); const out = process.argv[2] || 'capturas'; fs.mkdirSync(out, { recursive: true });
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', woff2: 'font/woff2', mp3: 'audio/mpeg', png: 'image/png', jpg: 'image/jpeg', glb: 'model/gltf-binary', webmanifest: 'application/manifest+json' };
const B = '/black-zone-site/'; const srv = http.createServer((q, a) => { let p = new URL(q.url, 'http://x').pathname; if (!p.startsWith(B)) { a.statusCode = 404; return a.end(); } p = 'dist/' + p.slice(B.length); if (p.endsWith('/')) p += 'index.html'; if (!fs.existsSync(p)) { a.statusCode = 404; return a.end(); } a.setHeader('content-type', T[p.split('.').pop()] || 'text/plain'); a.end(fs.readFileSync(p)); }).listen(0); const U = `http://localhost:${srv.address().port}${B}`;
const pgs = ['', 'herois/', 'herois/operador/', 'herois/astrea/', 'herois/glitch/', 'herois/raven/', 'universo/', 'mapas/', 'modos/', 'eventos/', 'novidades/', 'galeria/', 'baixar/', 'faq/', '404.html'];
const b = await chromium.launch(); let ruim = 0; const links = new Set();
const uma = async (nome, opt, p) => { const c = await b.newContext(opt), g = await c.newPage(), er = []; g.on('pageerror', (e) => er.push(e.message)); g.on('console', (m) => { if (m.type() === 'error') er.push(m.text()); }); g.on('response', (r) => { if (r.status() >= 400) er.push(r.status() + ' ' + r.url()); });
  await g.goto(U + p); await g.waitForTimeout(900); const n = (p.replace(/\/$/, '').replace(/[/.]/g, '-') || 'inicio');
  await g.screenshot({ path: path.join(out, `${n}-${nome}.jpg`), type: 'jpeg', quality: 80 });
  const w = await g.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); if (w[0] > w[1]) er.push(`largura ${w}`);
  (await g.$$eval('a[href]', (a) => a.map((x) => x.href.split('#')[0]))).forEach((l) => l.startsWith(U) && links.add(l));
  await g.evaluate(() => document.querySelectorAll('.vem').forEach((e) => e.classList.add('visto'))); await g.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); }); await g.waitForTimeout(900);
  await g.screenshot({ path: path.join(out, `${n}-${nome}-inteira.jpg`), type: 'jpeg', quality: 70, fullPage: true }); if (er.length) { ruim++; console.log('ERRO', nome, p, er); } await c.close(); };
const cel = { ...devices['Pixel 7'], deviceScaleFactor: 1.5 }, pc = { viewport: { width: 1440, height: 860 } }; const fila = pgs.flatMap((p) => [['celular', cel, p], ['computador', pc, p]]);
await Promise.all([0, 1, 2, 3].map(async () => { while (fila.length) await uma(...fila.shift()); }));
for (const l of links) { const r = await fetch(l); if (!r.ok) { ruim++; console.log('LINK QUEBRADO', l); } } console.log(`${pgs.length} páginas x 2 telas, ${links.size} links internos, ${ruim} problemas`); await b.close(); srv.close(); process.exit(ruim ? 1 : 0);
