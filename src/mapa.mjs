// Mapa do DEPÓSITO desenhado com as medidas reais da arena do jogo (round_arena.gd): 44 × 64 m, 1 unidade = 1 metro.
const CORES = ['#7a3b22', '#3d4750', '#8a5a24', '#5e2a20'];
const f = (n) => +n.toFixed(2);
const caixa = (x, y, w, h, cor, rot = 0) => {
  let s = `<g transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${rot})` : ''}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${cor}" stroke="#f2b53a" stroke-opacity=".5" stroke-width=".12"/>`;
  if (h > 5) for (let i = 1; i < 8; i++) s += `<path d="M${-w / 2 + .25} ${f(-h / 2 + i * h / 8)}h${w - .5}" stroke="#000" stroke-opacity=".35" stroke-width=".14"/>`;
  return s + '</g>';
};
export function mapa(dicas) {
  let s = '';
  for (const lado of [-1, 1]) for (let i = 0, z = -32; z < 31.9; z += 6.35, i++) s += caixa(lado * 23.22, z + 3.05, 2.44, 6.1, CORES[(i * 3 + (lado > 0)) % 4]);
  for (const l of [1, -1]) {
    const c = (x, y, w, h, cor, r) => { s += caixa(x * l, y * l, w, h, cor, r); };
    const base = l > 0 ? ['#4a90ff', 'AZUL'] : ['#ff4a3a', 'VERMELHA'];
    s += `<rect x="-8.5" y="${l > 0 ? 23.5 : -32}" width="17" height="8.5" fill="${base[0]}" fill-opacity=".16"/><path class="barreira" d="M-8.6 ${23.5 * l}H8.6" stroke="#ffd76a" stroke-width=".5"/>`;
    s += `<text x="0" y="${l > 0 ? 31.3 : -30}" class="base" fill="${base[0]}">${base[1]}</text>`;
    c(-8.85, 27.75, .7, 9, '#574a3d'); c(8.85, 27.75, .7, 9, '#574a3d');
    for (const x of [-8, 8]) for (const k of [0, 1]) c(x, 9.65 + k * 6.3, 2.44, 6.1, CORES[(k + (x > 0) * 2 + (l < 0)) % 4]);
    c(-20.68, 1.2, 2.44, 6.1, '#a8741f');
    s += `<g transform="rotate(${l > 0 ? 0 : 180})"><path d="M-19.4 .3h5.2v1.8h-5.2z" fill="#f2b53a" fill-opacity=".18"/><path d="M-15.2 .6l-.7.6.7.6M-16.6 .6l-.7.6.7.6M-18 .6l-.7.6.7.6" fill="none" stroke="#f2b53a" stroke-width=".2"/></g>`;
    c(-15.5, 13.5, 2.5, 6.4, '#55603f', 7); c(15, 14, 4.5, 2, '#7d3b26', 11); c(4.8, 9.5, 2.1, 4.7, '#6d6a4c', -20);
    c(-12, 20.5, 3.4, .9, '#b59a63'); c(2.2, 17, 3.4, .9, '#b59a63'); c(18, 20.5, 3.6, .7, '#8d867a'); c(-1.8, 12, 3.6, .7, '#8d867a'); c(6.2, -1.8, .7, 2.8, '#8d867a'); c(-4.4, 7.4, 2.8, 1.5, '#a06a34');
    s += `<path transform="translate(${12.6 * l} ${7.8 * l})" d="M-1.7-.4L-.6-1.6 1-1.4 1.9 0 1.1 1.4-.8 1.5z" fill="#4c463e" stroke="#f2b53a" stroke-opacity=".4" stroke-width=".12"/>`;
    s += `<path d="M-1.2 ${2.5 * l}h2.4v${3.2 * l}h-2.4z" fill="#f2b53a" fill-opacity=".18"/><path d="M-.6 ${5 * l}l.6${l > 0 ? '-' : ' '}.7.6${l > 0 ? ' ' : '-'}.7M-.6 ${3.8 * l}l.6${l > 0 ? '-' : ' '}.7.6${l > 0 ? ' ' : '-'}.7" fill="none" stroke="#f2b53a" stroke-width=".2"/>`;
  }
  s += '<rect x="-3" y="-2.5" width="6" height="5" fill="#2b241b" stroke="#ffd76a" stroke-width=".25"/>';
  const trilhas = '<g fill="none" stroke="#f2b53a" stroke-opacity=".12" stroke-width="4" stroke-linecap="round"><path d="M-8 21Q-15 20-15 14V-14Q-15-20-8-21M8 21Q15 20 15 14V-14Q15-20 8-21M0 22V-22"/></g>';
  const pinos = dicas.map(([n, x, y], i) => `<g class="pino" data-pino="${i}" transform="translate(${x} ${y})" aria-hidden="true"><circle class="onda" r="1.7"/><circle r="1.55"/><text y=".72">${i + 1}</text></g>`).join('');
  return `<svg class="mapa-svg" viewBox="-25.2 -33.6 50.4 67.2" role="img" aria-label="Mapa do Depósito visto de cima: duas bases opostas, três corredores separados por contêineres e uma plataforma elevada no centro"><defs><pattern id="gr" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#f2b53a" stroke-opacity=".1" stroke-width=".06"/></pattern></defs><rect x="-22" y="-32" width="44" height="64" fill="#1a140c"/><rect x="-22" y="-32" width="44" height="64" fill="url(#gr)"/>${trilhas}${s}<path d="M-22-32.4H22M-22 32.4H22" stroke="#574a3d" stroke-width=".9"/>${pinos}</svg>`;
}
