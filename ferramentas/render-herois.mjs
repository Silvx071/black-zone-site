// Gera as artes dos heróis (fundo transparente) a partir dos GLB do jogo.
// Uso: node ferramentas/render-herois.mjs <pasta-de-saida>
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const src = `import {montar} from './src/js/cena3d.js';
window.draw = async (url,o)=>{const {r,s,modelo,mixer,cam}=await montar(url,o.rim);r.setSize(o.w,o.h);mixer.setTime(1);modelo.rotation.y=o.rot;
cam.fov=o.fov;cam.aspect=o.w/o.h;cam.updateProjectionMatrix();cam.position.set(0,o.cy,o.dist);cam.lookAt(0,o.ty,0);r.render(s,cam);return r.domElement.toDataURL('image/png');};`;
const js = (await build({ stdin: { contents: src, resolveDir: process.cwd() }, bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const srv = http.createServer((q, a) => { if (q.url === '/') { a.setHeader('content-type', 'text/html'); a.end('<body></body>'); } else a.end(fs.readFileSync(path.join('public', q.url))); }).listen(0);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage(); await pg.goto(`http://localhost:${srv.address().port}/`); await pg.addScriptTag({ content: js });
const jobs = [];
for (const [id, rim] of [['operador', 0xff7a1a], ['astrea', 0x9a6bff]]) {
  jobs.push([id, id, { w: 900, h: 1400, fov: 20, cy: .95, ty: .92, dist: 5.6, rot: id === 'operador' ? .42 : -.38, rim }]);
  jobs.push([id + '-busto', id, { w: 1100, h: 1100, fov: 24, cy: 1.55, ty: 1.42, dist: 2.6, rot: id === 'operador' ? .55 : -.45, rim }]);
}
for (const [n, id, o] of jobs) { const d = await pg.evaluate(([u, o]) => window.draw(u, o), [`/modelos/${id}.glb`, o]); fs.writeFileSync(`${out}/${n}.png`, Buffer.from(d.split(',')[1], 'base64')); console.log(n); }
await b.close(); srv.close();
