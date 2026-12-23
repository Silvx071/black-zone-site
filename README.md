# BLACK ZONE: site oficial

Site estático (HTML, CSS e JS). Não precisa de servidor nem de banco de dados.

## Trocar o link do APK e as redes sociais

Abra **`site.config.js`** no GitHub, toque no lápis, cole os links entre as aspas e salve. Enquanto um link estiver vazio, o site mostra "em breve" no lugar dele.

| Campo | O que é |
|---|---|
| `apk` | Página ou arquivo do APK (ex.: sua página do itch.io) |
| `versao`, `tamanhoApk` | Versão e tamanho mostrados no site |
| `redes` | YouTube, Instagram, TikTok e Discord |
| `url` | Endereço final do site, terminando com `/` |

Os textos ficam em `conteudo/`: `herois.js` (heróis e histórias) e `textos.js` (universo, novidades, galeria, dúvidas e dicas do mapa).

## Lançar uma versão nova do jogo

1. Em **Releases → Draft a new release**, crie a tag (ex.: `v0.1.11`), anexe o arquivo com o nome **`BLACK_ZONE.apk`**, deixe **Latest** marcado e publique.
2. Troque `versao` e `tamanhoApk` em `site.config.js`. O link não muda.

## Publicar pelo celular

### Opção A: GitHub Pages (grátis, repositório público)

1. No navegador, abra este repositório e entre em **Settings**.
2. Em **General**, no fim da página: **Change repository visibility → Make public**. Os modelos 3D e as imagens do site ficam visíveis para todos.
3. Em **Pages → Source**, escolha **GitHub Actions**.
4. Em **Actions → Publicar site**, toque em **Run workflow**.
5. O site abre em `https://silvx071.github.io/black-zone-site/`. Depois disso, cada mudança salva no `main` publica sozinha.

### Opção B: Netlify, Cloudflare Pages ou Vercel (o repositório pode continuar privado)

1. Crie a conta, escolha **importar do GitHub** e selecione `black-zone-site`.
2. Comando de build: `npm run build`. Pasta publicada: `dist`.
3. Copie o endereço que o serviço criar para `url` em `site.config.js`.

## Rodar no computador

Precisa do Node 22.

```
npm ci
npm run build   # gera a pasta dist/
npm run ver     # gera e abre um servidor local
```

## Pastas

| Pasta | Conteúdo |
|---|---|
| `conteudo/` | Todos os textos |
| `src/` | Estilo, scripts e o desenho do mapa |
| `public/` | Imagens, modelos 3D, sons e fontes |
| `ferramentas/` | Preparação das imagens e testes (precisam do Playwright; as imagens também de Python com Pillow e NumPy) |
| `capturas/` | Páginas no celular e no computador |

## Créditos

- Quaternius (CC0): personagens-base, animações e armas.
- Kenney (CC0): sons da interface.
- Fontes Big Shoulders Display, Barlow e Barlow Condensed: licença SIL OFL 1.1.
- three.js: licença MIT.
