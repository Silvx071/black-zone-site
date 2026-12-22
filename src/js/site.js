const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const raiz = document.body.dataset.raiz, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const html = document.documentElement, OURO = '#f2b53a';

/* ---------- som (desligado por padrão) ---------- */
let som = false; try { som = localStorage.som === '1'; } catch {}
const sons = {}; const toca = (n) => { if (!som) return; const a = sons[n] ||= new Audio(`${raiz}sons/${n}.mp3`); a.volume = .5; a.currentTime = 0; a.play().catch(() => {}); };
const btSom = $('.som'); const pintaSom = () => btSom.setAttribute('aria-pressed', som); pintaSom();
btSom.onclick = () => { som = !som; try { localStorage.som = som ? '1' : '0'; } catch {} pintaSom(); toca('ativar'); };

/* ---------- topo e menu ---------- */
const abre = $('.abre'), menu = (on) => { html.classList.toggle('menu-on', on); abre.setAttribute('aria-expanded', on); abre.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu'); };
abre.onclick = () => { menu(!html.classList.contains('menu-on')); toca('clique'); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && html.classList.contains('menu-on')) { menu(false); abre.focus(); } });
addEventListener('pageshow', () => menu(false));
const rolou = () => html.classList.toggle('rolou', scrollY > 30); addEventListener('scroll', rolou, { passive: true }); rolou();
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.vem').forEach((e) => io.observe(e));

/* roda uma animação só enquanto o elemento está na tela */
const vivo = (el, fn) => { let id = 0, on = false; const q = (t) => { fn(t); id = on ? requestAnimationFrame(q) : 0; }; new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) id = requestAnimationFrame(q); }).observe(el); };

/* ---------- abertura: brasas e luz do sol que segue o dedo ---------- */
const ab = $('.abertura');
if (ab && !calmo) {
  const c = $('.brasas'), g = c.getContext('2d'); let W, H, mx = 0, my = 0, x = 0, y = 0, px = -999, py = -999; const n = innerWidth < 760 ? 38 : 80;
  const B = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .02 + Math.random() * .06, f: Math.random() * 6 }));
  const tam = () => { W = c.width = ab.clientWidth; H = c.height = ab.clientHeight; }; tam(); addEventListener('resize', tam);
  ab.addEventListener('pointermove', (e) => { const b = ab.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; mx = px / W * 2 - 1; my = py / H * 2 - 1; }, { passive: true });
  let ant = 0; vivo(ab, (t) => {
    const dt = Math.min(.05, (t - ant) / 1000); ant = t; const ax = x, ay = y; x += (mx - x) * .06; y += (my - y) * .06;
    if (Math.abs(ax - x) + Math.abs(ay - y) > .0008) { ab.style.setProperty('--x', x.toFixed(3)); ab.style.setProperty('--y', y.toFixed(3)); }
    g.clearRect(0, 0, W, H);
    for (const b of B) {
      b.y -= b.v * dt; b.x += Math.sin(t / 900 + b.f) * .00045; if (b.y < -.03) { b.y = 1.03; b.x = Math.random(); }
      let X = b.x * W, Y = b.y * H; const dx = X - px, dy = Y - py, d = Math.hypot(dx, dy); if (d < 110) { b.x += dx / d * .003; b.y += dy / d * .002; }
      g.globalAlpha = .35 + .6 * Math.abs(Math.sin(t / 420 + b.f)); g.fillStyle = b.r > 1.9 ? '#ffe09a' : b.r > 1.2 ? OURO : '#ff7a2a'; g.fillRect(X, Y, b.r * 1.5, b.r * 1.5);
    }
  });
}

/* ---------- seletor de herói: desfaz e refaz em blocos dourados, como a queda em holograma do jogo ---------- */
$$('.palco').forEach((palco) => {
  const c = $('.arte', palco), g = c.getContext('2d'), abas = $$('[role=tab]', palco), nome = $('.nomao', palco), W = c.width, H = c.height, NX = 15, NY = 25, bw = W / NX, bh = H / NY;
  const pega = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; }); const cache = {}; const arte = (a) => cache[a.dataset.arte] ||= pega(a.dataset.arte);
  const seed = Array.from({ length: NX * NY }, (_, i) => { const s = Math.sin(i * 91.7) * 4375.5; return s - Math.floor(s); });
  let atual = null, vez = 0;
  const blocos = (img, p, cor) => { // p: 0 inteiro → 1 desfeito
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const s = seed[j * NX + i], k = Math.max(0, Math.min(1, p * 2 - (1 - j / NY) * .6 - s * .4)); if (k >= 1) continue;
      const x = i * bw, y = j * bh - k * k * 190 * (.4 + s); g.globalAlpha = 1 - k; const e = 1 - k * .5;
      g.drawImage(img, i * bw, j * bh, bw, bh, x + bw * (1 - e) / 2, y, bw * e + .6, bh * e + .6);
      if (k > .02 && s > .45) { g.strokeStyle = cor; g.lineWidth = 2; g.strokeRect(x + bw * (1 - e) / 2, y, bw * e, bh * e); }
    } g.globalAlpha = 1;
  };
  const troca = async (a) => {
    const v = ++vez, img = await arte(a); if (v !== vez || !img) return; const velho = atual, t0 = performance.now(); atual = img;
    if (calmo) { g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0); return; }
    const q = (t) => { if (v !== vez) return; const p = Math.min(1, (t - t0) / 720); g.clearRect(0, 0, W, H); if (velho && p < .6) blocos(velho, p / .6, OURO); if (p > .25) blocos(img, 1 - (p - .25) / .75, OURO); if (p < 1) requestAnimationFrame(q); else { g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0); } }; requestAnimationFrame(q);
  };
  const escolhe = (a, foco) => {
    if (a.getAttribute('aria-selected') === 'true' && atual) return;
    abas.forEach((b) => { const on = b === a; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
    palco.style.setProperty('--c', a.style.getPropertyValue('--c')); nome.textContent = a.dataset.nome; nome.style.setProperty('--n', a.dataset.nome.length); c.setAttribute('aria-label', a.dataset.nome); if (foco) a.focus(); toca('selecionar'); troca(a);
  };
  abas.forEach((a, i) => { a.onclick = () => escolhe(a); a.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); escolhe(abas[(i + d + abas.length) % abas.length], true); } }; });
  let x0 = null; c.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); c.style.touchAction = 'pan-y'; c.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { const i = abas.findIndex((a) => a.ariaSelected === 'true' || a.getAttribute('aria-selected') === 'true'); escolhe(abas[(i + (d < 0 ? 1 : 3)) % 4]); } });
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); troca(abas[0]); setTimeout(() => abas.slice(1).forEach(arte), 1200); } }, { rootMargin: '200px' }).observe(c);
});

/* ---------- herói em 3D (só baixa na página do herói, quando a pessoa interage) ---------- */
const visor = $('.visor[data-modelo]');
if (visor) {
  const bt = $('[data-3d]'), zoom = $('[data-zoom]'); let foi = false;
  const liga = async () => { if (foi) return; foi = true; visor.classList.add('carregando'); try { const m = await import(new URL(`${raiz}js/visor.js?${visor.dataset.v}`, location.href)); await m.abrir(visor, zoom, calmo); bt.hidden = true; } catch (e) { console.warn('3D indisponível:', e); bt.textContent = '3D indisponível neste aparelho'; } visor.classList.remove('carregando'); };
  bt.onclick = () => { toca('selecionar'); liga(); }; visor.addEventListener('pointerdown', liga, { once: true });
  if (!navigator.connection?.saveData) for (const n of ['pointermove', 'touchstart', 'keydown']) addEventListener(n, (e) => { if (n !== 'pointermove' || e.movementX || e.movementY) liga(); }, { passive: true }); // ignora o movimento falso que o navegador cria ao abrir a página
}
const radar = $('.radar'); if (radar) { const l = $('.lente', radar), mv = (e) => { const b = radar.getBoundingClientRect(); l.style.setProperty('--lx', e.clientX - b.left + 'px'); l.style.setProperty('--ly', e.clientY - b.top + 'px'); radar.classList.add('on'); }; radar.addEventListener('pointermove', mv); radar.addEventListener('pointerdown', (e) => { mv(e); toca('passar'); }); radar.addEventListener('pointerleave', () => radar.classList.remove('on')); }

/* ---------- cartões de habilidade ---------- */
const lim = (v) => Math.max(0, Math.min(1, v)), suave = (v) => { v = lim(v); return v * v * (3 - 2 * v); };
function boneco(g, x, y, cor, s = 1, a = 1) { // soldado de perfil 3/4, arma apontada para o outro lado do cartão
  const v = x > 400 ? -1 : 1; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s * 1.25 * v, s * 1.25); g.fillStyle = cor; const f = (...p) => { g.beginPath(); p.forEach(([i, j]) => g.lineTo(i, j)); g.fill(); };
  f([-9, -88], [4, -91], [11, -84], [11, -74], [5, -69], [-7, -69], [-11, -76]); f([-16, -66], [13, -66], [17, -56], [11, -34], [-12, -34], [-18, -54]); f([-12, -32], [0, -32], [-3, -15], [-8, 0], [-19, 0], [-16, -16]); f([1, -32], [11, -32], [15, -15], [18, 0], [7, 0], [4, -14]);
  g.globalAlpha *= .55; f([-24, -62], [-18, -64], [-18, -42], [-24, -44]); g.globalAlpha /= .55; g.fillStyle = '#0c0803'; f([1, -83], [11, -83], [11, -78], [1, -78]); f([-2, -58], [33, -58], [33, -53], [18, -52], [15, -44], [10, -44], [10, -51], [-2, -50]); g.fillStyle = cor; f([12, -57], [44, -57], [44, -54], [12, -54]); g.restore(); }
const barra = (g, x, y, w, p, cor) => { g.fillStyle = '#0009'; g.fillRect(x, y, w, 10); g.fillStyle = cor; g.fillRect(x, y, w * lim(p), 10); };
const txt = (g, s, x, y, cor, t = 30) => { g.fillStyle = cor; g.font = `900 ${t}px Titulo,Impact`; g.textAlign = 'center'; g.fillText(s, x, y); };
const V = '#ff5340', A = '#6fb0ff', BR = '#f4ebdc'; const SIM = {
  escudo: [3, (g, t, c, on) => { boneco(g, 170, 250, c); boneco(g, 560, 250, V); const e = on ? suave(t / .3) * (1 - suave((t - 2.7) / .3)) : 0; g.save(); g.globalAlpha = .25 + e * .75; g.strokeStyle = OURO; g.lineWidth = 5; g.fillStyle = '#f2b53a33'; g.beginPath(); g.moveTo(222, 250); g.lineTo(222, 250 - 130 * e - 6); g.lineTo(240, 250 - 140 * e - 6); g.lineTo(240, 250); g.fill(); g.stroke(); g.restore(); if (on) for (let i = 0; i < 6; i++) { const k = (t - .4 - i * .35) / .3; if (k > 0 && k < 1) { g.fillStyle = V; g.fillRect(500 - k * 255, 178 + (i % 3) * 12, 26, 4); } else if (k >= 1 && k < 1.9) { g.globalAlpha = 1.9 - k; g.fillStyle = '#ffe09a'; for (let j = 0; j < 5; j++) g.fillRect(246 + (k - 1) * 60 * (j + 1) / 3, 184 + (i % 3) * 12 + (j - 2) * (k - 1) * 40, 5, 5); g.globalAlpha = 1; } } }],
  recarga: [3, (g, t, c, on) => { [['Operador', 1.1, c, 95], ['Outros heróis', 2.1, '#a08f74', 205]].forEach(([n, d, cor, y]) => { const p = on ? lim(t / d) : 0; g.textAlign = 'left'; g.font = '600 26px Hud'; g.fillStyle = BR; g.fillText(n, 60, y - 22); for (let i = 0; i < 15; i++) { g.fillStyle = i < p * 15 ? cor : '#ffffff1c'; g.fillRect(60 + i * 34, y, 22, 42); } if (p >= 1) { txt(g, 'Pronto', 590, y - 20, cor, 28); } }); }],
  dominio: [4, (g, t, c, on) => { const e = on ? suave(t / .5) * (1 - suave((t - 3.5) / .5)) : 0; g.save(); g.translate(320, 250); g.scale(1, .3); for (let i = 0; i < 3; i++) { g.strokeStyle = i ? c : OURO; g.globalAlpha = .2 + e * .8 - i * .2 > 0 ? .2 + e * .8 - i * .2 : 0; g.lineWidth = 7 - i * 2; g.beginPath(); g.arc(0, 0, Math.max(4, 50 + e * 190 - i * 26), 0, 7); g.stroke(); } g.globalAlpha = e * .3; g.fillStyle = c; g.beginPath(); g.arc(0, 0, 50 + e * 190, 0, 7); g.fill(); g.restore(); boneco(g, 210, 246, A, .85); boneco(g, 430, 246, A, .85); boneco(g, 320, 262, c); if (e > .1) { g.globalAlpha = e; txt(g, '−35% de dano', 320, 66, OURO, 48); g.globalAlpha = 1; } }],
  julgamento: [3.4, (g, t, c, on) => { boneco(g, 150, 250, c); const tiro = on ? t / .3 : -1; const r = on ? (t - .35) / .6 : 0; const vis = on ? lim((t - .85) / .15) * (1 - suave((t - 2.9) / .4)) : 0; boneco(g, 520, 250, V, 1, .12 + vis * .88); g.fillStyle = '#4b3a22'; g.globalAlpha = 1 - vis * .7; g.fillRect(470, 130, 100, 120); g.globalAlpha = 1; if (tiro > 0 && tiro < 1) { g.fillStyle = V; g.fillRect(470 - tiro * 300, 185, 30, 4); } if (r > 0 && r < 1) { g.strokeStyle = c; g.lineWidth = 5; g.globalAlpha = 1 - r; g.beginPath(); g.arc(150, 195, r * 420, 0, 7); g.stroke(); g.globalAlpha = 1; } if (vis) { g.globalAlpha = vis; g.strokeStyle = OURO; g.lineWidth = 5; const m = 62; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(520 + a * m, 200 + b * (m - 22)); g.lineTo(520 + a * m, 200 + b * m); g.lineTo(520 + a * (m - 22), 200 + b * m); g.stroke(); } txt(g, 'Localizado', 520, 116, OURO, 34); g.globalAlpha = 1; } }],
  dash: [.7, null],
  freio: [2.2, (g, t, c, on) => { g.fillStyle = '#4b3a22'; g.fillRect(60, 70, 170, 230); g.fillRect(0, 268, 640, 32); const p = on ? t < .6 ? (t / .6) ** 2 * .62 : .62 + suave((t - .6) / 1.1) * .38 : 0; const x = on ? 200 + suave(t / .7) * 180 : 190, y = 70 + p * 198; if (on && t > .5 && t < 1.8) { for (let i = 0; i < 14; i++) { g.globalAlpha = .7 - i * .05; g.fillStyle = i % 3 ? c : '#fff'; g.fillRect(x - 18 + (i % 2) * 28 + Math.sin(i * 9 + t * 40) * 5, y - 28 + i * 6, 8, 8); } g.globalAlpha = 1; } boneco(g, x, y, c, .9); if (on && t > 1.6) txt(g, 'Dano 0', 520, 150, c, 52); }],
  drone: [4, (g, t, c, on) => { const e = on ? suave(t / .4) * (1 - suave((t - 3.6) / .4)) : 0, dx = 320 + Math.sin(t * 1.8) * 26 * e, dy = 230 - e * 160 + Math.sin(t * 4) * 5; g.save(); g.translate(320, 262); g.scale(1, .22); g.globalAlpha = e * .35; g.fillStyle = c; g.beginPath(); g.arc(0, 0, Math.max(0, 260 * e), 0, 7); g.fill(); g.restore(); [120, 230, 410, 520].forEach((x, i) => { boneco(g, x, 262, i === 1 ? c : A, .8); const v = lim([.3, .7, .45, .2][i] + (on ? Math.max(0, t - .4) * .24 : 0)); barra(g, x - 34, 160, 68, v, v > .95 ? c : OURO); if (on && e > .5) { g.globalAlpha = .8 - ((t * 1.4 + i * .3) % 1) * .8; txt(g, '+', x + 34, 150 - ((t * 1.4 + i * .3) % 1) * 40, c, 40); g.globalAlpha = 1; } }); g.globalAlpha = .35 + e * .65; g.fillStyle = BR; g.fillRect(dx - 26, dy - 9, 52, 18); g.fillStyle = c; g.fillRect(dx - 4, dy - 7, 8, 14); g.fillRect(dx - 7, dy - 3, 14, 6); g.fillStyle = '#c4b69f'; const h = Math.abs(Math.sin(t * 40)) * 16 + 6; g.fillRect(dx - 34 - h / 2, dy - 15, h, 3); g.fillRect(dx + 34 - h / 2, dy - 15, h, 3); g.globalAlpha = 1; }],
  maos: [3, (g, t, c, on) => { [['Raven', 1, c, 190], ['Outros heróis', 2, '#a08f74', 450]].forEach(([n, d, cor, x]) => { const p = on ? lim(t / d) : 0; g.lineWidth = 16; g.strokeStyle = '#ffffff1c'; g.beginPath(); g.arc(x, 130, 72, 0, 7); g.stroke(); g.strokeStyle = cor; g.beginPath(); g.arc(x, 130, 72, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); g.stroke(); g.fillStyle = p >= 1 ? cor : BR; g.fillRect(x - 9, 100, 18, 60); g.fillRect(x - 30, 121, 60, 18); g.font = '600 26px Hud'; g.textAlign = 'center'; g.fillStyle = BR; g.fillText(n, x, 254); }); }],
};
$$('.hab').forEach((b) => {
  const c = $('canvas', b), g = c.getContext('2d'), cor = getComputedStyle(b).getPropertyValue('--c').trim(), [dur, fn] = SIM[b.dataset.sim]; let vez = 0;
  if (b.dataset.sim === 'dash') { // 3 cargas de verdade: 8 s cada, uma de cada vez
    let cargas = 3, prox = 0, x = 320, y = 0, de = [320, 0], para = [320, 0], ini = -9e9, n = 0, rodando = false; const dest = [[500, 0], [500, 110], [140, 110], [140, 0], [320, 90], [320, 0]], msg = $('.toque', b), msg0 = msg.textContent;
    const q = (t) => { g.clearRect(0, 0, 640, 300); g.fillStyle = '#4b3a22'; g.fillRect(0, 262, 640, 38); if (cargas < 3 && t >= prox) { cargas++; prox += 8000; } const p = calmo ? 1 : suave((t - ini) / 260); for (let i = 6; i >= 0; i--) { const k = lim(p - i * .1); boneco(g, de[0] + (para[0] - de[0]) * k, 260 - (de[1] + (para[1] - de[1]) * k), cor, .9, i ? (p < 1 ? .4 - i * .05 : 0) : 1); } x = para[0]; y = para[1];
      for (let i = 0; i < 3; i++) { const f = i < cargas ? 1 : i === cargas ? 1 - (prox - t) / 8000 : 0; g.fillStyle = '#ffffff1c'; g.fillRect(200 + i * 84, 22, 72, 16); g.fillStyle = f >= 1 ? cor : OURO; g.fillRect(200 + i * 84, 22, 72 * lim(f), 16); }
      msg.textContent = cargas ? msg0 : `Recarregando: ${Math.max(1, Math.ceil((prox - t) / 1000))} s`; if (cargas < 3 || p < 1) requestAnimationFrame(q); else rodando = false; };
    q(performance.now()); document.fonts?.ready.then(() => q(performance.now()));
    b.onclick = () => { const t = performance.now(); if (!cargas) { toca('passar'); return; } if (cargas === 3) prox = t + 8000; cargas--; de = [x, y]; para = dest[n++ % dest.length]; ini = t; toca('ativar'); if (!rodando) { rodando = true; requestAnimationFrame(q); } }; return;
  }
  const parado = () => { g.clearRect(0, 0, 640, 300); fn(g, 0, cor, false); }; parado(); document.fonts?.ready.then(() => { if (!vez) parado(); });
  b.onclick = () => { const v = ++vez, t0 = performance.now(); b.classList.add('on'); toca('ativar'); if (calmo) { g.clearRect(0, 0, 640, 300); fn(g, dur * .55, cor, true); return; } const q = (t) => { if (v !== vez) return; const s = (t - t0) / 1000; g.clearRect(0, 0, 640, 300); if (s < dur) { fn(g, Math.max(0, s), cor, true); requestAnimationFrame(q); } else { parado(); b.classList.remove('on'); } }; requestAnimationFrame(q); };
});

/* ---------- mapa ---------- */
const pontos = $$('[data-ponto]'); if (pontos.length) { const pinos = $$('.pino'), vai = (i) => { pontos.forEach((b, k) => { b.setAttribute('aria-expanded', k === i); $('#ponto-' + k).hidden = k !== i; pinos[k].classList.toggle('on', k === i); }); }; pontos.forEach((b, i) => { b.onclick = () => { vai(i); toca('clique'); }; pinos[i].addEventListener('click', () => { vai(i); toca('clique'); if (innerWidth < 900) b.scrollIntoView({ block: 'nearest', behavior: calmo ? 'auto' : 'smooth' }); }); }); vai(0); }

/* ---------- roleta (mesmas chances e garantia do jogo; só simulação) ---------- */
const roda = $('.roda'); if (roda) {
  const P = [['ASTRÉA', 2], ['150 B', 8], ['60 B', 20], ['30 B', 30], ['Spray', 15], ['Emblema', 15], ['Banner', 10]], NOME = { Spray: 'Spray Zona Royale', Emblema: 'Emblema Dourado', Banner: 'Banner Pôr do Sol' }, N = P.length, F = Math.PI * 2 / N, g = roda.getContext('2d'), bt = $('[data-girar]'), sai = $('.saida'), pr = $('progress'), num = $('.garantia b'), painel = $('.painel'); let ang = 0, azar = 0, total = 0;
  const pinta = (br = -1) => { g.clearRect(0, 0, 900, 900); g.save(); g.translate(450, 450); g.rotate(ang - Math.PI / 2); for (let i = 0; i < N; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 420, (i - .5) * F, (i + .5) * F); g.closePath(); g.fillStyle = i === br ? '#ffe09a' : i === 0 ? OURO : i % 2 ? '#1c140a' : '#3a2a0f'; g.fill(); g.strokeStyle = '#f2b53a'; g.lineWidth = 4; g.stroke(); g.save(); g.rotate(i * F); g.fillStyle = i === 0 || i === br ? '#140c02' : '#ffe09a'; g.font = `900 ${i ? 50 : 70}px Titulo,Impact`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(P[i][0].toUpperCase(), 390, 4); g.restore(); } g.lineWidth = 14; g.beginPath(); g.arc(0, 0, 426, 0, 7); g.stroke(); g.restore(); g.fillStyle = '#0c0803'; g.beginPath(); g.arc(450, 450, 84, 0, 7); g.fill(); g.strokeStyle = '#ffe09a'; g.lineWidth = 8; g.stroke(); g.fillStyle = '#ffe09a'; g.font = '900 100px Titulo,Impact'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', 450, 456); };
  pinta(); document.fonts?.load('900 50px Titulo').then(() => pinta());
  const sorteia = () => { if (azar >= 19) return 0; let r = Math.random() * 100; for (let i = 0; i < N; i++) if ((r -= P[i][1]) <= 0) return i; return N - 1; };
  bt.onclick = () => { bt.disabled = true; painel.classList.remove('ganhou'); const i = sorteia(), de = ang, volta = Math.PI * 2, para = Math.ceil(de / volta) * volta + volta * 4 - i * F + (Math.random() - .5) * F * .7, t0 = performance.now(), D = calmo ? 1 : 3200; let casa = -1; sai.textContent = 'Girando…'; toca('ativar');
    const fim = () => { ang = para % volta; pinta(i); total++; const n = NOME[P[i][0]] || P[i][0]; if (i) { azar++; sai.textContent = `Saiu ${n}. ${20 - azar === 1 ? 'O próximo giro é garantido!' : `Faltam ${20 - azar} giros para a garantia.`}`; } else { sai.textContent = `ASTRÉA é sua, no giro ${total}! Agora consiga no jogo de verdade.`; azar = 0; total = 0; painel.classList.add('ganhou'); } pr.value = azar; num.textContent = `${azar}/20`; bt.disabled = false; toca('selecionar'); };
    const q = (t) => { const p = lim((t - t0) / D); ang = de + (para - de) * (1 - (1 - p) ** 4); const k = Math.floor(ang / F + .5); if (k !== casa) { casa = k; if (p < .96) toca('passar'); } if (p < 1) { pinta(); requestAnimationFrame(q); } else fim(); }; requestAnimationFrame(q); };
}

/* ---------- galeria ---------- */
const luz = $('.luz'); if (luz) { const it = $$('[data-g]'), im = $('img', luz), p = $('p', luz); let i = 0; const ve = (k) => { i = (k + it.length) % it.length; im.src = it[i].dataset.g; im.alt = p.textContent = it[i].dataset.l; }; it.forEach((b, k) => { b.onclick = () => { ve(k); luz.showModal(); toca('clique'); }; }); $('[data-ant]').onclick = () => ve(i - 1); $('[data-seg]').onclick = () => ve(i + 1); $('[data-fecha]').onclick = () => luz.close(); luz.addEventListener('close', () => it[i].focus()); luz.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') ve(i - 1); if (e.key === 'ArrowRight') ve(i + 1); }); let x0; luz.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); luz.addEventListener('pointerup', (e) => { const d = e.clientX - x0; if (Math.abs(d) > 50) ve(i + (d < 0 ? 1 : -1)); }); luz.addEventListener('click', (e) => { if (e.target === luz) luz.close(); }); im.draggable = false; im.style.touchAction = 'pan-y'; }

/* ---------- transmissão interceptada: 5 toques no emblema do rodapé, ou digitar "zona" ---------- */
let toques = 0, zera, tecl = ''; const MSG = 'TRANSMISSÃO INTERCEPTADA\nOrigem: dentro do Depósito\nData: amanhã, 18h07\n\n“Se você está ouvindo isto, eu consegui.\nNão procure a antena. Não suba no centro.\nO sol não parou, Glitch.\nEle está esperando.”';
const intercepta = () => { const d = document.createElement('dialog'); d.className = 'intercepta'; d.setAttribute('aria-label', 'Transmissão interceptada'); d.innerHTML = '<p></p><button class="bt" type="button">Cortar sinal</button>'; document.body.append(d); const p = $('p', d), R = '▓░#/<>01'; let n = calmo ? MSG.length : 0; p.setAttribute('aria-label', MSG); $('button', d).onclick = () => d.close(); d.addEventListener('close', () => { clearInterval(k); d.remove(); }); d.showModal(); toca('ativar'); const k = setInterval(() => { n += 1.6; p.textContent = MSG.slice(0, n) + (n < MSG.length ? R[Math.random() * R.length | 0] + R[Math.random() * R.length | 0] : ''); if (n >= MSG.length) clearInterval(k); }, 40); };
$('.segredo').onclick = () => { clearTimeout(zera); zera = setTimeout(() => { toques = 0; }, 2500); toca('clique'); if (++toques === 5) { toques = 0; intercepta(); } };
addEventListener('keydown', (e) => { if (e.key.length === 1 && !$('dialog[open]')) { tecl = (tecl + e.key.toLowerCase()).slice(-4); if (tecl === 'zona') { tecl = ''; intercepta(); } } });
