# Converte capturas e artes do jogo para WebP/AVIF. Uso: python3 preparar-imagens.py <pasta-de-referencia> <pasta-public>
# <ref> precisa ter: branding/ (do repositório do jogo), nat/ (fundo) e renders/ (render-herois.mjs + recortes).
import sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
R, P = Path(sys.argv[1]), Path(sys.argv[2])
CAP, IMG = R/'branding/screenshots', P/'img'

def semfps(im, x):  # apaga o contador de FPS do servidor (não vale como medida) interpolando o céu
    a = np.asarray(im).astype(float); y0, y1 = 24, 60; x0, x1 = x, x+66
    if im.width == 1280: y0, y1, x0, x1 = 18, 50, 938, 1000
    t = np.linspace(0, 1, y1-y0)[:, None, None]
    a[y0:y1, x0:x1] = a[y0-2:y0+1, x0:x1].mean(0)*(1-t) + a[y1:y1+3, x0:x1].mean(0)*t
    return Image.fromarray(a.astype('uint8'))

GAL = [('trio','v0.1.9.1/bracos_astrea_bots_frente.png',0),('flanco','v0.1.9.1/bracos_astrea_bots_lado.png',0),
 ('inimigos','v0.1.9.1/bracos_inimigos.png',0),('anime','v0.1.9.1/estilo_anime.png',1),('centro','v0.1.9.1/mapa_centro.png',0),
 ('deposito','v0.1.9.1/mapa_fechado_perspectiva.png',0),('barreira','v0.1.9/fase_compra_barreira.png',1),('loja','v0.1.9/loja.png',1),
 ('hud','v0.1.9/hud_icones.png',1),('vitoria','v0.1.9/fim_partida.png',1),('espectador','v0.1.10/espectador_sem_botoes.png',1),('holograma','v0.1.8/morte_holograma.jpg',0),
 ('multiplayer','v0.1.10/lobby_botao_multiplayer.png',0),('royale','v0.1.8/evento_zona_royale.jpg',0),('pordosol','v0.1.8/partida_4x4_por_do_sol.jpg',1),
 ('treino','v0.1.8/treino_ceu_coberturas.jpg',1),('bosque','v0.1.8/treino_cima.jpg',0),('comboio','v0.1.8/mapa_4x4_lado.jpg',0),
 ('lobby-astrea','v0.1.5/02_lobby_novo_astrea.jpg',0),('impacto','v0.1.7/intro_impacto.jpg',0)]
def gal(g):
    n, f, fps = g; im = Image.open(CAP/f).convert('RGB')
    if fps: im = semfps(im, 1398)
    if n == 'holograma': im = im.crop((960, 0, 1920, 540))
    im.save(IMG/f'galeria/{n}.webp', quality=78, method=6)
    im.resize((640, round(640*im.height/im.width)), Image.LANCZOS).save(IMG/f'galeria/{n}-p.webp', quality=70, method=6)
def silhueta(im, cor):  # herói "em breve": corpo escuro com contorno de luz na cor dele
    a = np.asarray(im).astype(float); al = a[..., 3]/255; l = a[..., :3].mean(2)/255
    borda = np.clip(al - np.asarray(im.getchannel('A').filter(ImageFilter.GaussianBlur(7))).astype(float)/255, 0, 1)*2.3
    c = np.array(cor, float); base = np.array([26, 22, 18.])*(.45+l[..., None]*1.1)
    o = np.clip(base + c*np.clip(borda+l*.10, 0, 1)[..., None], 0, 255)
    return Image.fromarray(np.dstack([o, al*255]).astype('uint8'), 'RGBA')
def heroi(n):
    im = Image.open(R/f'renders/{n}.png').convert('RGBA'); im = im.crop(im.getbbox())
    H = 1200; W = 720; s = min(1140/im.height, 700/im.width); im = im.resize((round(im.width*s), round(im.height*s)), Image.LANCZOS)
    q = Image.new('RGBA', (W, H)); q.paste(im, ((W-im.width)//2, H-im.height-10))
    def sv(i, k): i.save(IMG/f'herois/{k}.webp', quality=82, method=6); i.resize((432, 720), Image.LANCZOS).save(IMG/f'herois/{k}-p.webp', quality=78, method=6)
    sv(q, n); cor = {'glitch': (40, 215, 255), 'raven': (120, 255, 90)}.get(n)
    if cor: s = silhueta(q, cor); sv(s, n+'-sombra')
    f = (s if cor else q); b = f.getbbox(); cx = W//2; r = Image.new('RGB', (440, 440), (24, 18, 11))
    top = b[1]-14; c = f.crop((cx-125, top, cx+125, top+250)).resize((440, 440), Image.LANCZOS); r.paste(c, (0, 0), c); r.resize((220, 220), Image.LANCZOS).save(IMG/f'herois/{n}-rosto.webp', quality=80)
def busto(n):
    im = Image.open(R/f'renders/{n}-busto.png').resize((900, 900), Image.LANCZOS); im.save(IMG/f'herois/{n}-busto.webp', quality=82, method=6)
def fundo(_):
    f = Image.open(R/'nat/lobby_fundo_zona_vermelha.png').convert('RGB')
    f.save(IMG/'zona-vermelha.avif', quality=58); f.save(IMG/'zona-vermelha.webp', quality=76, method=6)
    m = f.crop((330, 0, 330+690, 821)); m.save(IMG/'zona-vermelha-cel.avif', quality=55); m.save(IMG/'zona-vermelha-cel.webp', quality=74, method=6)
    L = Image.open(R/'branding/logo/blackzone_logo.png'); L = L.crop(L.getbbox())
    for w, k in ((900, ''), (520, '-p')): L.resize((w, round(w*L.height/L.width)), Image.LANCZOS).save(IMG/f'logo{k}.webp', quality=88, method=6)
    E = Image.open(R/'branding/logo/blackzone_emblema.png'); E.resize((108, round(108*E.height/E.width)), Image.LANCZOS).save(IMG/'emblema.webp', quality=88)
    I = Image.open(R/'branding/icon/blackzone_icon_1024.png').convert('RGB')
    for s in (192, 512): I.resize((s, s), Image.LANCZOS).save(IMG/f'icone-{s}.png', optimize=True)
    I.resize((48, 48), Image.LANCZOS).save(IMG/'favicon.png')
    og = f.resize((1470, 630), Image.LANCZOS).crop((135, 0, 1335, 630)).convert('RGBA'); d = Image.new('RGBA', og.size, (8, 5, 2, 70)); og.alpha_composite(d)
    for n, x in (('operador', 690), ('astrea', 880)):
        h = Image.open(R/f'renders/{n}.png'); h = h.crop(h.getbbox()); h = h.resize((round(h.width*760/h.height), 760), Image.LANCZOS); og.paste(h, (x, 30), h)
    l = L.resize((600, round(600*L.height/L.width)), Image.LANCZOS); og.paste(l, (60, (630-l.height)//2), l); og.convert('RGB').save(IMG/'cartao.jpg', quality=84, optimize=True)
    c = Image.open(CAP/'v0.1.9.1/mapa_fechado_perspectiva.png').convert('RGB').crop((300, 90, 1600, 720)); c.save(IMG/'deposito.webp', quality=78, method=6)
with ThreadPoolExecutor(6) as ex:
    fs = [ex.submit(gal, g) for g in GAL]+[ex.submit(heroi, n) for n in ('operador', 'astrea', 'glitch', 'raven')]+[ex.submit(busto, n) for n in ('operador', 'astrea')]+[ex.submit(fundo, 0)]
    for f in fs: f.result()
