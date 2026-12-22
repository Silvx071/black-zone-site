# Relatório do site BLACK ZONE

## 1. RASCUNHO PARA APROVAÇÃO DO DIRETOR

| Texto | Onde editar |
|---|---|
| História do OPERADOR, da ASTRÉA, do GLITCH e da RAVEN (4 parágrafos cada) | `conteudo/herois.js` → `historia` |
| Frases do OPERADOR ("Atrás de mim, ninguém cai."), da ASTRÉA ("Eu vi quem atirou.") e do GLITCH ("O chão é opcional.") | `conteudo/herois.js` → `frase` |
| O universo (o sol parado há seis anos, a Base 7, o Apagão) e a linha do tempo | `conteudo/textos.js` → `universo` |
| Frase da capa: "O sol parou. A guerra, não." | `construir.mjs` → `grito` |
| Mensagem secreta | `src/js/site.js` → `MSG` |

A frase da RAVEN é a oficial. Habilidades e números vieram da ficha e do código do jogo.

## 2. Links a trocar (todos em `site.config.js`)

- **APK:** está vazio. O botão da capa leva à página Baixar, que mostra "APK em breve". Preferi isso a inventar um endereço que poderia ser de outra pessoa.
- **YouTube, Instagram, TikTok e Discord:** vazios, aparecem como "em breve".
- **Endereço do site:** preparado para o GitHub Pages. Troque se usar outro serviço.

## 3. O que foi verificado

Tudo no Chromium deste servidor. **Nenhum celular de verdade foi usado.**

- Build: 14 páginas e a página 404.
- As 15 páginas abertas em tela de celular e de computador: sem erros, sem links internos quebrados e sem rolagem lateral.
- Interações: menu, seletor de herói (toque e teclado), som, 3D dos dois heróis, cartões de habilidade, roleta com garantia, mapa, galeria e segredo.
- Lighthouse mobile, em servidor local:

| Página | Desempenho | Acessibilidade |
|---|---|---|
| Início | 99 | 100 |
| Heróis | 100 | 100 |
| ASTRÉA (antes de abrir o 3D) | 100 | 100 |
| Mapas | 100 | 100 |
| Modos | 100 | 100 |
| Eventos | 100 | 100 |
| Universo | 100 | 100 |
| Novidades | 100 | 100 |
| Galeria | 100 | 100 |
| Baixar | 100 | 100 |

**Depende da publicação:** nota do Lighthouse no endereço real, cartão no WhatsApp, download do APK e fluidez do 3D em celulares. O som foi disparado no teste, mas não foi ouvido.

## 4. Decisões que o Diretor precisa conhecer

- As habilidades do OPERADOR ainda não funcionam no jogo. O site marca "chega em breve ao jogo".
- O 4x4 é contra bots e offline, e o site diz isso.
- O jogo é exportado só para Android de 64 bits. A versão mínima do Android não está definida no projeto, por isso não aparece no site.
- O contador de FPS foi apagado das capturas: ele media o servidor, não um celular.
- GLITCH e RAVEN aparecem em silhueta. Passar o dedo revela a arte de referência do Diretor.
- Os sons do ElevenLabs ficaram de fora, porque o plano grátis não permite uso comercial. Só há sons da Kenney.
- O fundo Zona Vermelha e as artes de GLITCH e RAVEN foram gerados por IA. Confirme os termos de uso das ferramentas antes do lançamento comercial.
- O texto do aviso da Xiaomi segue o pedido do Diretor; não foi conferido num aparelho.

## 5. Segredo

Toque 5 vezes no emblema do rodapé, ou digite `zona` no teclado.

## 6. Próximos passos

1. Aprovar ou corrigir as histórias.
2. Colocar o link do APK e das redes.
3. Publicar (passo a passo no `README.md`).
4. Abrir no celular e testar o 3D e o cartão do WhatsApp.
