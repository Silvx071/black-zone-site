import { montar } from './cena3d.js';
export async function abrir(el, zoomBt, calmo) {
  const giro0 = +el.dataset.giro, { r, s, modelo, mixer, cam } = await montar(el.dataset.modelo, el.dataset.cor);
  const c = r.domElement; c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Modelo 3D. Arraste ou use as setas para girar.');
  let yaw = giro0, alvo = giro0, v = 0, perto = 0, pertoAlvo = 0, pega = false, x0 = 0, visivel = true, id = 0, ant = 0;
  const tam = () => { const w = Math.round(el.clientWidth * 1.6), h = el.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const quadro = (t) => {
    const dt = Math.min(.05, (t - ant) / 1000 || 0); ant = t; if (!calmo) mixer.update(dt); else if (!ant) mixer.setTime(1);
    if (!pega) { alvo += v; v *= .94; } yaw += (alvo - yaw) * .22; perto += (pertoAlvo - perto) * .1;
    modelo.rotation.y = yaw; const y = .92 + perto * .58, d = 5.75 - perto * 3.35; cam.position.set(0, y + .03, d); cam.lookAt(0, y, 0);
    r.render(s, cam); id = visivel ? requestAnimationFrame(quadro) : 0;
  };
  c.addEventListener('pointerdown', (e) => { pega = true; x0 = e.clientX; v = 0; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', (e) => { if (!pega) return; const d = (e.clientX - x0) * .011; x0 = e.clientX; alvo += d; v = d * .6; });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { pega = false; });
  c.addEventListener('keydown', (e) => { const k = { ArrowLeft: -.4, ArrowRight: .4 }[e.key]; if (k) { alvo += k; e.preventDefault(); } });
  zoomBt.hidden = false; zoomBt.onclick = () => { pertoAlvo = pertoAlvo ? 0 : 1; zoomBt.textContent = pertoAlvo ? 'Corpo inteiro' : 'Ver de perto'; };
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel && !id) { ant = performance.now(); id = requestAnimationFrame(quadro); } }).observe(el);
  mixer.setTime(1); el.append(c); tam(); addEventListener('resize', tam); ant = performance.now(); quadro(ant); if (!id) id = requestAnimationFrame(quadro); el.classList.add('vivo');
  if (!calmo) alvo += Math.PI * 2; // volta de apresentação
}
