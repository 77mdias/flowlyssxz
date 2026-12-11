# OhhMyDesign — design system e identidade visual

> Engenharia reversa de https://www.ohhmydesign.com em 10/12/2026. Medido no navegador (Playwright, 1440×900 e 390×844,
> rolagem completa, hover em 25 de 25 componentes) e lido no código (o site é um único `index.html` de 367 KB com
> CSS e JS escritos à mão). Interpretação está marcada como **(interpretação)**.
> Captura local: `captures/ohhmydesign.com/` (`./abrir.sh`). Medição bruta: `captures/ohhmydesign.com/design/`.
> Arquivos gerados: `tokens.json` (fonte), `tokens.css`, `tailwind-theme.css`, `motion.ts`, `preview.html`.

![hero](assets/desktop_00.jpg)

---

## 0. Ficha

| item | valor |
|---|---|
| Stack | HTML + CSS + JS sem framework, sem build, sem biblioteca de animação. Canvas 2D, IntersectionObserver, `position: sticky`, Web Audio. Matter.js 0.19.0 carregado e **nunca iniciado** |
| Fontes | Host Grotesk (títulos) · Instrument Sans (texto) · Space Mono (rótulos) · Anton (só o título do hero) — Google Fonts |
| Paleta-chave | céu `#3E97E2 → #ACD8F4` · papel `#FFFFFF` · tinta `#14202B` · laranja `#F0531C` · azul de ferramenta `#0D99FF` |
| Raios | 10px (botão) · 14–20px (cartões) · 999px (pílulas) · 2px (alças) |
| Motion em uma linha | Figma como coreografia: contornos que se desenham (`clip-path` 500–600ms), alças que pipocam com mola (`cubic-bezier(.3,1.7,.5,1)`), cursores com nome; tudo reage ao ponteiro (partículas, letras, botões magnéticos, pontos com gravidade) |
| Rolagem | nativa (`scroll-behavior: smooth` só para âncoras). Duas cenas presas com `position: sticky`: serviços (300vh, horizontal) e teste grátis (320vh, baralho) |
| Temas | um só (claro sobre céu). O código traz 5 fundos alternativos para a seção de teste (`data-tqbg`), desligados em produção |
| Breakpoints | 1080 · 900 · 860 · **760** (o maior salto, 47 regras) · 680 · 560 · 440 px (todos `max-width`) |
| Altura | 16.372 px no desktop (18,2 telas), 16.966 px no mobile |

---

## 1. Marca

### Essência **(interpretação)**
Um estúdio de duas pessoas que vende "impossível de ignorar" para startups (o selo diz "Worked with 15+ Y Combinator
companies"). O site não afirma a tese: ele a demonstra. A página se comporta como o arquivo de trabalho do estúdio aberto
no Figma, com régua, seleção, cursores multiplayer e notas adesivas, e cada seção esconde uma interação que pede para ser
mexida.

### Personalidade (adjetivo ← evidência)
- **Brincalhão** ← "This button does absolutely nothing" solta emojis andando pela tela; o título da aba vira
  "hey, where are you going?" quando você sai; "do not drag" pode ser arrastado.
- **Artesanal de ferramenta** ← régua com números a cada 100 px no topo, alças 10×10 px `#0D99FF`, rótulos
  `the-difference.fig`, `footer.frame`, `STATEMENT.TXT`, medidas "360 × 240".
- **Ensolarado** ← céu em gradiente fixo com 9 nuvens SVG atravessando a tela; o CTA muda com a hora na Índia
  (sol nascendo, dia, entardecer, lua).
- **Direto** ← títulos curtos com ponto final e a última palavra em laranja.
- **Íntimo** ← o processo é um canal de chat ("ohhmydesign × your-brand"), os cursores têm nomes reais (Mahima, Vishal).

### Logo
![logo](assets/logo.png) ![favicon](assets/favicon.png)

- **Construção:** símbolo (rosto gritando, preto e branco, em quadrado de raio ~5px) + palavra `OHHMYDESIGN` em
  Space Mono, caixa alta, espaçamento largo. Medido: `div.r-logo`, 148×29 px, dentro da régua do topo.
- **Wordmark de rodapé:** "OhhMyDesign" em Host Grotesk 700, `clamp(38px, 16.5vw, 330px)`, tracking `-0.05em`,
  com o "O" em laranja. As letras sobem na direção do cursor.
- **Versões vistas:** símbolo sozinho (favicon, avatar do estúdio no chat, rótulo `footer.frame`), símbolo + palavra mono
  (régua), wordmark gigante (rodapé), wordmark com o "O" laranja (loader).
- **Área de respiro / usos proibidos:** o site não define. **(interpretação)** respiro mínimo = altura do símbolo; não
  aplicar o símbolo sobre laranja (o rosto é preto e branco e perde contraste).

### Voz e texto
| regra | exemplo real |
|---|---|
| Título em duas batidas, a segunda em laranja | "Same brief. / **Different** studio." · "First coffee, / then **you.**" |
| Ponto final em título | "No forms. No hoops. Just this." · "Pick your plan." |
| Sobretítulo manuscrito, minúsculo, coloquial | "a little about us" · "the good stuff" · "we were told to add this" |
| Rótulo de sistema em mono caixa alta | "WORKING WORLDWIDE / NO OFFICE, ON PURPOSE" · "OPEN FOR 2026 / YOUR TIMEZONE, HANDLED" |
| Conversa em minúsculas, com emoji | "subscribed. let's build 🚀" · "shipped ✨ go turn heads" |
| Autoironia sobre o ofício | chips "final_FINAL", "make it pop", "logo bigger", "looks AI-generated" |

### O que a marca NÃO é **(interpretação, com evidência)**
- Laranja como fundo de seção: o autor construiu um círculo laranja que toma a tela na seção de teste e **desligou**
  (`<html data-tqbg="none">` esconde `.tq-sheet`).
- Títulos em caixa alta: `.sec-head h2` declara `uppercase` e uma regra posterior anula com `text-transform: none`.
- Azul como cor de marca: `#0D99FF` é sempre "a ferramenta" (seleção, cursor, foco), nunca botão.
- Página de fundo branco: o branco é papel sobre o céu.

---

## 2. Cor

| token | valor | nome no site | onde |
|---|---|---|---|
| `bg` | `#5EAEEA` | `theme-color` | tom médio do céu (o fundo real é o gradiente abaixo) |
| `sky-top` → `sky-bottom` | `#3E97E2` → `#ACD8F4` | gradiente do `body` | chão da página inteira, `background-attachment: fixed` |
| `canvas` | `#AFD8F0` | `--canvas` | variável do autor |
| `frame` | `#FFFFFF` | `--frame` | cartões, nav, pílulas, alças |
| `soft` | `#F1F6FA` | `--soft` | hover do link do nav, chips |
| `surface-ice` | `#EEF3F7` | — | faixas internas (1,16 Mpx² medidos) |
| `surface-paper` | `#FBFCFE` | — | fundo do canal de chat |
| `ink` | `#14202B` | `--ink` | títulos, texto forte, botão Contact |
| `ink-soft` | `#4A6173` | `--ink-soft` | texto corrido (a cor de texto mais usada: 2.775 caracteres) |
| `ink-faint` | `#8AA6B8` | `--ink-faint` | rótulos mono |
| `brand` | `#F0531C` | `--brand` | botão principal, palavra de destaque, preço |
| `brand-deep` | `#D2410E` | `--brand-deep` | hover do `.btn` |
| `brand-tint` | `#FFF4EF` | — | hover da pílula de e-mail, faixa "Not sure yet?" |
| `tool` | `#0D99FF` | `--tool`, `--blue` | seleção, cursor "You", anel de foco |
| `night` | `#0E1620` | — | molduras de trabalho, cartões de vídeo |
| `footer` | `#0E1822` | — | rodapé |
| `note-yellow` | `#FBE9CF` | `.tape.y` | nota adesiva |
| `success` | `#27C06B` | `--grn` | ponto "available", régua em 100% ("SHIPPED") |
| `line.1` / `line.2` | `#14202b12` / `#14202b22` | `--line` / `--line-2` | divisórias / borda de pílula e nota |

**Proporção de uso (área medida):** fundos escuros `#0E1620`+`#0E1822` ≈ 11,4 Mpx² (mockups, vídeos, rodapé) · branco
sólido 9,5 Mpx² · vidro branco (42–55%) 6,1 Mpx² · o céu ocupa o resto. Laranja aparece em 340 caracteres e nos botões: é
pouco, e por isso funciona como sinal.

**Contraste (calculado):**

| par | razão | veredito |
|---|---|---|
| `ink` sobre branco | 16,5:1 | AAA |
| `ink-soft` sobre branco | 6,5:1 | AA |
| `ink` sobre céu `#5EAEEA` | 6,9:1 | AA |
| `ink-soft` sobre céu `#5EAEEA` (subtítulo do hero) | **2,7:1** | falha AA |
| `brand` sobre céu (palavra laranja dos títulos) | **1,46:1** | falha até para texto grande (3:1) |
| branco sobre `brand` (texto do botão, 14px/700) | 3,5:1 | só passa como texto grande; o botão tem 14px |
| `ink-faint` sobre branco | 2,55:1 | só decorativo |
| `brand` sobre `footer` | 5,1:1 | AA |

**Regras de uso:** laranja = ação ou a última palavra do título, nunca os dois no mesmo bloco além do botão; azul = só a
camada de editor; texto longo sempre sobre papel (branco ou vidro), nunca direto no céu.

---

## 3. Tipografia

| família | papel | pesos carregados | pesos usados | origem |
|---|---|---|---|---|
| **Host Grotesk** | títulos, números, preço | 300–800 | 500, 600, 700, 800 | Google Fonts, woff2, `swap` |
| **Instrument Sans** | texto, botões, links | 400–700 (+ itálico 400/500) | 400–800 | Google Fonts |
| **Space Mono** | rótulos, régua, etiquetas de cursor | 400, 700 | 400, 700, 900 | Google Fonts |
| **Anton** | só "IMPOSSIBLE TO IGNORE ." | 400 | desenhado no canvas | Google Fonts |

Defeitos medidos: Instrument Sans é pedida em 800 e Space Mono em 900 sem arquivo (o navegador falsifica o negrito). E
**7 famílias são declaradas e nunca usadas**: Fraunces, Hanken Grotesk, Shantell Sans (a variável `--hand`), Urbanist,
Clash Display (Fontshare), Outfit, Archivo. São 83 `@font-face` para 4 famílias de fato.

O "manuscrito" laranja dos sobretítulos **não é fonte**: é um traço SVG único (`path.hw-ink`, `pathLength="1"`).

**Escala** (valores do autor; px medidos em 1440 / 390):

| token | CSS do autor | 1440 | 390 | entrelinha | tracking | peso | onde |
|---|---|---|---|---|---|---|---|
| `poster` | `clamp(50px, 19vw, 98px)` | canvas | 74px | 0.9 | 0.01em | 400, uppercase | título do hero (Anton) |
| `price` | `clamp(60px, 7.6vw, 98px)` | 98 | 60 | 0.78 | -0.04em | 800 | "1,499" |
| `footer-mail` | `clamp(32px, 5.2vw, 66px)` | 66 | 24 | 1 | -0.03em | 700 | e-mail no rodapé |
| `h2` | `clamp(31.7949px, 4.93vw, 62px)` | 62 | 32 | 1 | -0.02em | 700 | títulos de seção |
| `h3` | `clamp(32px, 3.7vw, 52px)` | 52 | 32 | 0.92 | -0.04em | 700 | serviços |
| `quote` | `clamp(17px, 2.3vw, 21px)` | 21 | 17 | 1.45 | -0.005em | 600 | perguntas do FAQ |
| `lead` | `clamp(15px, 1.55vw, 20px)` | 20 | 15 | 1.45 | -0.012em | 500 | texto de abertura |
| `body` | `16px` | 16 | 16 | 1.45 | 0 | 400 | corpo |
| `body-long` | `15.5px` | 15.5 | 15.5 | 1.6 | 0 | 400 | descrições |
| `button` | `14px` | 14 | 14 | 1 | 0 | 700 | `.ph-btn` |
| `label` | `12px` | 12 | 12 | 1.3 | 0.15em | 700, uppercase | Space Mono |
| `tag` | `11px` | 11 | 11 | 1 | 0.08em | 700, uppercase | chips, cursor |

**Regras por papel:** títulos sempre Host Grotesk 700–800 com tracking negativo (−0.02 a −0.05em) e entrelinha ≤ 1;
texto em Instrument Sans `#4A6173` com entrelinha 1.45–1.6 e largura máxima de 572–640px; tudo que é "sistema"
(nome de arquivo, medida, hora) em Space Mono caixa alta com 0.15em.

---

## 4. Layout

- **Contêiner:** `.wrap` 1280px, padding lateral 34px. Cartão de serviço 1180px. Texto 572–640px. Chat 780px.
- **Grids:** bento "What's up" em 12 colunas com gap 18px · vídeos e comentários em 3 colunas, gap 20px · serviços 2
  colunas, gap 34px / 44px · recursos de preço 3 colunas, gap 30px/16px.
- **Espaçamento:** a escala real é miúda e ímpar: 4, 6, 8, **9**, 12, 14, 16, 22, 34, 44, 60, 90px (9px é o valor mais
  usado: 162 vezes). Gaps de flex: 12px (49×), 6px, 9px, 8px.
- **Ritmo vertical:** seções com `60px 0 90px` (padrão); serviços `90px 0 0`; "dropfun" `130px 0 150px`.
- **Breakpoints:** 760px é a virada (47 regras): os pins viram fluxo normal, o baralho de reviews perde transformação,
  o nav mobile mostra 3 links. Em 680px o título de partículas vira texto. Em 860px a barra inferior de teste desaparece.

**Mapa da página (desktop):**

| bloco | topo | altura | conteúdo | momento-herói |
|---|---|---|---|---|
| `header#phero` | 0 | 900 | selo YC, título, subtítulo arrastável, 2 botões | título de partículas |
| `#work` | 900 | 890 | slider de 6 trabalhos | arrastar com o cursor "DRAG" |
| `#about` | 1790 | 963 | bento de 6 cartões-camada | cartão que se desenha sozinho |
| `#process` | 2753 | 1332 | canal de chat em 4 etapas | mensagens em escada |
| `#services` | 4085 | 3009 | 3 serviços, rolagem horizontal presa | trilho horizontal |
| `#trial` | 7095 | 2880 | "Try us free for 3 days" + baralho | baralho de telas girando |
| `#why` | 9975 | 876 | comparação "most studios × OhhMyDesign" | riscar ↔ acender |
| `#reviews` | 10851 | 1124 | 3 vídeos + 3 comentários | vídeo toca no hover |
| `.cta` | 11975 | 730 | CTA pela hora na Índia | sol/lua conforme o horário |
| `#pricing` | 12705 | 1331 | alavanca Design × Design + Dev | alavanca que desbloqueia |
| `#faq` | 14035 | 1020 | 5 frames | frame selecionado ao abrir |
| `#dropfun` | 15056 | 578 | "This button does absolutely nothing" | bichos andando |
| `footer.foot` | 15698 | 674 | e-mail, links, wordmark gigante | grade de pontos com gravidade |

![about](assets/desktop_01.jpg)
![processo](assets/desktop_02.jpg)

**Mobile (390px):** nav reduzido a "Home · Free trial · Contact", título em Anton de verdade (sem canvas), botões lado a
lado, cenas presas viram fluxo normal.

![mobile hero](assets/mobile_00.jpg) ![mobile meio](assets/mobile_02.jpg)

---

## 5. Forma e profundidade

- **Raios:** 2px (alça) · 3px (contorno de seleção) · 4px (nota) · 7px (selo YC) · 10px (botão) · 12–14px (moldura de
  trabalho, setas) · 16px (serviço, FAQ) · 18px (cartões do bento, vídeo, comentário) · 20px (moldura de vidro) · 999px
  (nav, pílulas) · 50% (avatares).
- **Sombras** — todas longas e com *spread* negativo, a luz vem de cima e a sombra "cai" longe do objeto:
  - `--sh`: `0 20px 50px -32px rgba(20,19,16,.32)` (cartão) → hover `0 26px 54px -30px rgba(20,19,16,.42)`
  - brilho laranja do botão: `0 12px 26px -12px #F0531C` → no hover vira sombra de tinta `0 20px 40px -16px rgba(20,32,43,.42)`
  - serviço: `0 40px 90px -55px rgba(20,32,43,.5)` · vídeo: `0 34px 62px -44px rgba(20,32,43,.55)`
- **Bordas:** cabelo `1px solid #14202b12`; pílula `1px solid #14202b22`; seleção `1.5px solid #0D99FF`; vidro
  `1px solid rgba(255,255,255,.62)`.
- **Vidro:** `backdrop-filter` em 24 regras. Comentário `rgba(255,255,255,.5)` + `blur(14px)`; FAQ
  `linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,.74))` + `blur(16px) saturate(1.1)`; PLAY sobre vídeo
  `rgba(255,255,255,.14)` + `blur(12px)`.
- **Efeitos:** `clip-path` (15 regras) para contornos que se desenham e títulos que entram por baixo; `mask-image` (22)
  nas bordas do slider; `mix-blend-mode` (4).

---

## 6. Imagem e ícones

- **Trabalho:** mockups de notebook em cena 3D escura (renders, proporção 1.44, webp, `object-fit: cover`), dentro de
  moldura branca `padding: 1.38%` + raio 14px, por sua vez dentro de uma moldura de vidro com rótulo do arquivo
  (`kaelio`, `harmonic-discovery`) e alças nos cantos.
- **Serviços:** vídeos curtos em loop, mudos (`svc-uiux.mp4` 519 KB, `svc-webdev.mp4` 474 KB, `svc-brand.mp4` 100 KB),
  carregados só a 200px da tela (IntersectionObserver), dentro de uma janela de navegador desenhada (3 bolinhas).
- **Depoimentos:** vídeo vertical 391×501, raio 18px, pôster webp, gradiente escuro na base com métricas
  ("58%+ MORE SIGNUPS") em Host Grotesk 29px/800.
- **Ícones:** 112 SVG inline, 101 de traço, tamanhos 12–16px, `stroke: currentColor`. Vários se desenham sozinhos
  (`icoDraw`, `stroke-dashoffset`, 3,1–4 s).
- **Ilustração:** nuvens SVG com gradiente radial e `drop-shadow(0 12px 18px rgba(90,140,190,.18))`; sol/lua desenhados
  em SVG gerado por JS; mascote preto e branco. Nenhuma foto de banco.

![trabalho](assets/desktop_04.jpg)

---

## 7. Componentes

### Botão principal (`.ph-btn.primary`)
![repouso](assets/btn-3.png) ![hover](assets/btn-3_hover.png)

- **Anatomia:** rótulo + seta SVG; `::before` = círculo de tinta 36px escondido à direita.
- **Valores:** fundo `#F0531C`, texto branco 14px/700, padding `12px 22px`, raio 10px, sombra `0 12px 26px -12px #F0531C`.
- **Hover (medido):** `scale(1.035) translateY(-3px)`; o círculo cresce `scale(0 → 28)` em 600ms
  `cubic-bezier(.65,0,.35,1)` e o botão fica tinta; a seta anda 5px; a sombra laranja vira sombra de tinta.
- **Magnético (JS):** segue o ponteiro até 14px (x) / 10px (y); `scale(.96)` ao pressionar.
- **Foco:** anel padrão do navegador (o site não desenhou). **Sugerido:** `outline: 2px solid #0D99FF; outline-offset: 3px`,
  como o site faz nos botões da seção de teste.
- **Faça:** um por bloco. **Não faça:** botão laranja sobre o céu sem a sombra (o contraste laranja/azul é baixo).

### Botão fantasma (`.ph-btn.ghost`)
![hover](assets/btn-4_hover.png) — borda 1px tinta, transparente; mesmo círculo de tinta no hover, texto vira branco.

### Pílulas do topo (`.status-pill`, `.mail-pill`)
![status](assets/btn-0.png) ![mail hover](assets/btn-2_hover.png)
Branco, borda `#14202b22`, raio 999px, padding `9px 16px`, 13px/600 (mail: Space Mono 12px/700). Hover da pílula de
e-mail: fundo `#FFF4EF`, borda laranja 45%, sobe 1,5px, ícone gira 7°. Ponto verde pulsando (2,4s).

### Navegação (`nav.nav-pill`)
![nav](assets/nav_topo.png) ![contact](assets/btn-1_hover.png)
560×52px, branca, links 14px/500 com padding `8px 13px`. Hover: fundo `#F1F6FA` e o texto **rola** (sai por cima,
entra uma cópia por baixo, 340ms). "Contact" é tinta e vira laranja. Esconde ao rolar para baixo depois de 260px.
Link da seção atual fica laranja (scrollspy).

### Cartão-camada (`.cell.sel`, bento)
![repouso](assets/card-12.png) ![hover](assets/card-12_hover.png)
Branco, borda `#14202b22`, raio 18px, padding `clamp(36px, 2.9vw, 50px)`, sombra `--sh`. Aba azul com o nome da camada
(`studio`). Hover: contorno azul 1,5px a 7px de distância + 4 alças, sobe 4px, sombra cresce.

### Cartão de serviço (`.sv-card`)
![hover](assets/card-17_hover.png)
1180×635, raio 16px, padding `34px 44px`, borda `#E4E9EF`. Hover: `outline: 1.5px solid #F0531C` e alças nos cantos
(opacidade 0 → .9). Botão "SEE PROCESS + DELIVERABLES" em Space Mono abre a lista.

### Cartão de vídeo (`.tv`) e comentário de vidro (`.cmt`)
![vídeo hover](assets/card-32_hover.png) ![comentário](assets/card-34.png)
Vídeo: sobe 5px (350ms), PLAY de vidro clareia. Comentário: `rgba(255,255,255,.5)` + blur 14px, raio 18px; hover
`.72`, sobe 4px.

### Selo de seleção (`.ph-yc`) — a assinatura do sistema
![hover](assets/card-6_hover.png)
Vidro 50%, raio 7px, padding `12px 22px`. Contorno azul que se desenha (550ms) e 4 alças que pipocam em escada.
Hover: alças ganham halo `0 0 0 3px rgba(13,153,255,.16)`, contorno fica 92% opaco.

### FAQ como frame (`.fx-qa`)
![faq](assets/card-42.png)
Aba com nome do frame (`the-whole-thing.frame`), cartão de vidro com raio `0 16px 16px 16px` (o canto da aba é reto).
Aberto: aba azul, contorno se desenha, alças, medida "L × A", resposta abre por `grid-template-rows: 0fr → 1fr`.
`aria-expanded` é atualizado.

### Nota adesiva (`.sec-head .note`)
Fundo `#FBE9CF` ou branco, 15px, padding `8px 16px`, raio `4px 4px 1px 4px`, levemente girada, canto inferior direito
"dobrado" por gradiente.

### Botão inferior de teste (`.tbar`) e etiqueta de cursor
![barra](assets/desktop_10.jpg)
Barra tinta flutuante com selo laranja "3 days". Etiqueta do cursor: Space Mono 11px/700, branco sobre `#0D99FF`, raio
`0 5px 5px 5px` (o canto que encosta na seta é reto).

---

## 8. Motion

### Princípios **(interpretação)**
1. **A ferramenta é a coreografia.** Quase toda entrada imita um gesto do Figma: selecionar (contorno que se desenha +
   alças), medir (L × A contando), arrastar, clicar (onda azul).
2. **Mola só no que é "pequeno e clicável".** Alças, etiquetas e letras usam curvas que passam do ponto
   (`cubic-bezier(.3,1.7,.5,1)`); blocos grandes entram com saída suave sem *overshoot* (`cubic-bezier(.2,.7,.2,1)`).
3. **O cursor manda.** Seis efeitos reagem à posição do ponteiro; todos são desligados em `pointer: coarse` e em
   `prefers-reduced-motion`.
4. **Sem biblioteca.** Não há GSAP nem Lenis: CSS para estados, `requestAnimationFrame` com *lerp* para o que segue o
   ponteiro ou a rolagem.

### Tokens (o autor não nomeou motion; o agrupamento é meu)

| token | valor | onde |
|---|---|---|
| `dur-instant` | 150ms | cor de link, fundo do nav |
| `dur-select` | 180ms | contorno/alças aparecem no hover |
| `dur-fast` | 240ms | botões, pílulas |
| `dur-roll` | 340ms | texto do nav |
| `dur-base` | 550ms | escada, cartões |
| `dur-reveal` | 700ms | `.reveal` |
| `dur-slide` | 720ms | slider |
| `dur-exit` | 850ms | loader |
| `ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | reveal (padrão) |
| `ease-snap` | `cubic-bezier(0.2, 0.85, 0.25, 1)` | botões |
| `ease-spring` | `cubic-bezier(0.3, 1.7, 0.5, 1)` | alças |
| `ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | letras voltando |
| `ease-draw` | `cubic-bezier(0.6, 0.1, 0.2, 1)` | contorno se desenhando |
| `ease-roll` | `cubic-bezier(0.5, 0, 0.12, 1)` | nav |
| `ease-morph` | `cubic-bezier(0.65, 0, 0.35, 1)` | círculo de tinta |
| `ease-exit` | `cubic-bezier(0.7, 0, 0.2, 1)` | loader |
| `stagger-reveal` | 85ms | `calc(var(--i) * 85ms)` |
| `stagger-handles` | 70ms | alças tl/tr/bl/br |
| *lerps* | cursor .3 · letras do rodapé .18 · baralho .19 · pontos .2 | rAF |

### Catálogo (tudo o que foi observado; código completo em `tokens.json › animation`)

**1. Loader "selecionando a marca"** · carga · CSS
"OhhMyDesign" aparece (500ms, atraso 150ms); um contorno azul se desenha (`clip-path: inset(0 100% 0 0) → inset(0)`,
600ms, `ease-draw`, atraso 500ms); alças pipocam em 1050/1120/1190/1260ms; medida em 1320ms; barra enche em 1600ms.
Em `load + 1600ms` (teto 2500ms) a tela sobe `translateY(-101%)` em 850ms `ease-exit` e o `body` ganha `.loaded`.
```css
.ld-sel::before{content:'';position:absolute;inset:0;border:1.5px solid #0D99FF;clip-path:inset(0 100% 0 0);
  animation:ldbox .6s cubic-bezier(.6,.1,.2,1) .5s forwards}
@keyframes ldbox{to{clip-path:inset(0)}}
.loader{transition:transform .85s cubic-bezier(.7,0,.2,1)}.loader.done{transform:translateY(-101%)}
```

**2. Alças que pipocam** · carga/estado · CSS — `scale(.3) → 1` + opacidade, 300ms `ease-spring`, escada de 70ms.
```css
.h{width:10px;height:10px;background:#fff;border:1.5px solid #0D99FF;border-radius:2px;opacity:0;
  animation:hpop .3s cubic-bezier(.3,1.7,.5,1) 1s forwards}
@keyframes hpop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}
```

**3. Título de partículas** · carga + cursor · Canvas 2D (o momento-herói)
"IMPOSSIBLE / TO IGNORE ." é escrito em Anton num canvas fora da tela, amostrado a cada 2–3px e redesenhado como
quadradinhos de 2,2–2,55px nas cores laranja/laranja/laranja/tinta/azul. Cada ponto nasce em posição aleatória e vai ao
alvo por mola (`a = (alvo − pos)·0.02`, `v = (v + a)·0.86`); num raio de 92px o mouse empurra (`(R − d)/R · 4.5`).
Só acima de 680px; abaixo, `h1.ph-fallback` em Anton.
```js
o.font = `700 ${fs}px Anton`; o.fillText('IMPOSSIBLE', W/2, H/2 - lh/2); o.fillText('TO IGNORE .', W/2, H/2 + lh/2);
const d = o.getImageData(0,0,W,H).data, P = [];
for (let y=0;y<H;y+=3) for (let x=0;x<W;x+=3) if (d[(y*W+x)*4+3] > 128)
  P.push({x:Math.random()*W, y:Math.random()*H, vx:0, vy:0, tx:x, ty:y});
// por quadro: mola até (tx,ty) + repulsão do mouse em R=92; v *= .86; fillRect(x, y, 2.5, 2.5)
```

**4. Nuvens à deriva** · ambiente · CSS — 9 nuvens, `translateX(-42vw → 132vw)`, 60–124s linear, atrasos negativos
(-8 a -74s) para o céu já abrir em movimento.
```css
@keyframes drift{from{transform:translateX(-42vw)}to{transform:translateX(132vw)}}
.cloud.c1{top:9%;width:440px;height:210px;opacity:.95;animation:drift 70s linear -8s infinite}
```

**5. Cursor multiplayer "You"** · cursor · rAF — `cursor: none` na página; seta azul com etiqueta segue o mouse com
*lerp* .3. Etiqueta por contexto: `click`, `the flex` (selo YC), `watch`, `read`, `view` (laranja), pílula `DRAG` no
slider. Um segundo cursor ("Mahima") aparece em pontos de interesse com balanço `sin(t)·2.5px`.
```js
document.body.style.cursor='none';
(function loop(){cx+=(tx-cx)*.3;cy+=(ty-cy)*.3;you.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
```

**6. Régua de progresso** · rolagem · Canvas + JS — régua de 29px desenhada em canvas (traço a cada 10px, número a cada
100px, Space Mono 9px). Preenchimento laranja 9–19% acompanha a rolagem (largura com transição de 80ms linear); a
etiqueta mostra a porcentagem e em 99,8% vira "SHIPPED" verde com pulo `rpop` 500ms.
```js
const p = scrollY/(document.documentElement.scrollHeight-innerHeight);
fill.style.width = p*100+'%'; pct.textContent = p>=.998 ? 'SHIPPED' : Math.round(p*100)+'%';
```

**7. "do not drag"** · interação · Pointer Events — arrastar o subtítulo mostra linha de medida tracejada
(`phdash` 600ms) e "dx, dy"; ao soltar, um cursor laranja "Vishal" chega (400ms) com uma bronca e devolve o texto
(620ms `cubic-bezier(.4,0,.2,1)`, 900ms depois).

**8. Nav: texto que rola** · hover · CSS — 340ms `ease-roll`; `.navtxt` vai a `-128%`, `::after{content:attr(data-t)}` entra de baixo.
```css
.nav-pill a .navtxt,.nav-pill a::after{transition:transform .34s cubic-bezier(.5,0,.12,1)}
.nav-pill a::after{content:attr(data-t);position:absolute;inset:0;display:grid;place-items:center;transform:translateY(100%)}
.nav-pill a:hover .navtxt{transform:translateY(-128%)}.nav-pill a:hover::after{transform:none}
```

**9. Nav some/volta + scrollspy** · rolagem — `translateY(-185%)` em 450ms `cubic-bezier(.4,0,.2,1)` quando
`y > último && y > 260`; link ativo por IntersectionObserver `rootMargin: -45% 0 -50% 0`.

**10. Slider de trabalho infinito** · arrastar/clicar · JS + CSS — 3 cópias dos 6 slides; depois de 760ms salta para a
cópia do meio sem animação. Ativo `scale(1)`, laterais `scale(.86)` + `saturate(.85)`; trilho 720ms
`cubic-bezier(.22,.9,.24,1)`; arrastar mais que 10% da largura troca o slide. Pontos viram traço laranja (320ms).

**11. Reveal** · rolagem · CSS + IO (threshold .1, uma vez) — `opacity`, `transform` e `filter` em 700ms `ease-out`.
```css
.reveal{opacity:0;transform:translateY(26px);filter:blur(8px);
  transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1),filter .7s}
.reveal.in{opacity:1;transform:none;filter:none}
```

**12. Escada** · rolagem · CSS — `.stagger > *` parte de `translateY(20px) blur(6px)`, 550ms `ease-out`, atraso `calc(var(--i) * 85ms)`.

**13. Manuscrito que se escreve** · rolagem · SVG — IO threshold .2 → `.writing`; `stroke-dashoffset 1 → 0` em 4,6s
`cubic-bezier(.5,0,.5,1)`; o emoji ao lado brilha (`ebglow` 2,6s, atraso 1,6s).
```css
.hw-ink{stroke-dasharray:1;stroke-dashoffset:1}
.scribble.writing .hw-ink{animation:hwdraw 4.6s cubic-bezier(.5,0,.5,1) forwards}
@keyframes hwdraw{to{stroke-dashoffset:0}}
```

**14. Letras que sobem para o cursor** · cursor · JS — todo `h2` é quebrado em `.ltr`; cada letra sobe até
`min(22px, 0.3·corpo)` e gira até 2°, queda quadrática num raio `corpo·2.6 + 70px`; ao sair, volta em 550ms `ease-pop`.

**15. Cartão-camada** · hover · CSS — contorno e alças 180ms; cartão sobe 4px em 250ms; alças `ease-spring` 320ms.

**16. Contador** · rolagem · rAF — IO threshold .4; 1100ms, `1 − (1 − p)³`; termina com "+" ou "★".

**17. Cartão que se desenha sozinho** · loop de 7,3s · JS + CSS — cursor falso arrasta um frame de 0 a 84%×72% em 1s
(`cubic-bezier(.45,0,.12,1)`), a medida conta 40×30 → 360×240 em 980ms, "Build / bold." entra linha a linha por
`clip-path` (600ms `cubic-bezier(.62,0,.14,1)`), aparece a guia de espaçamento, o cursor clica em "Start" (onda
`fdrip` 550ms, `scale(.4 → 3.6)`) e recomeça. A linha do tempo usa `setTimeout` com *token* para cancelar ciclos antigos.
```js
function after(ms, fn){ const my = token; timers.push(setTimeout(() => { if (my === token) fn(); }, ms)); }
```

**18. Serviços na horizontal** · rolagem · sticky + rAF — `.sv-story{height:300vh}`, `.sv-pin{position:sticky;top:0;height:100vh}`;
progresso `−top/(altura − 100vh)` vira `translateX(−p·(scrollWidth − innerWidth))`, sem suavização.
Mockups flutuam (`sv-floaty` 8s, ±6px).

![serviços](assets/desktop_03.jpg)

**19. Baralho do teste grátis** · rolagem · sticky + JS — 320vh preso. Palavras do título acendem; 6 cartas giram: a da
frente sobe num arco (`sin(πt)`, até −66% em y), encolhe 6% e entra atrás; as de trás ficam em
`translate(d·2.4%, d·3.6%) scale(1 − d·.05)` com rotações [−3, 2.5, −1.5, 3, −2.5, 1.5, −2]°. Cada carta segura um
instante (`smoothstep((fr − .35)/.65)`).

![teste](assets/desktop_06.jpg)

**20. Problema ↔ solução** · hover · JS — passar num item risca o da esquerda (`.struck`) e acende o da direita (`.hot`).

![diferença](assets/desktop_08.jpg)

**21. Cartão de vídeo** · hover — sobe 5px (350ms `cubic-bezier(.2,.8,.2,1)`); o vídeo só carrega e toca depois de
140ms de intenção.

![reviews](assets/desktop_09.jpg)

**22. CTA pela hora da Índia** · conteúdo · JS — `UTC+5:30`; amanhecer (5–8h), dia, entardecer (17–20h), noite; troca
título, nota, ícone SVG e texto; relógio a cada 1s. Os ícones flutuam (`float`).

**23. Alavanca de preço** · arrastar · Pointer Events — trilha 52% → 100%; acima de 76% desbloqueia os 6 recursos de dev;
preço some e volta em 130ms; alça com mola 550ms `cubic-bezier(.3,1.4,.5,1)`.

![preço](assets/desktop_11.jpg)

**24. FAQ como frame** · clique · CSS — contorno `fxdraw` 500ms `ease-draw`; alças `fxpop` 260ms
`cubic-bezier(.3,1.6,.5,1)` em 460/520/580/640ms; medida aparece em 580ms; resposta por `grid-template-rows`.

![faq](assets/desktop_12.jpg)

**25. "This button does absolutely nothing"** · clique · JS + Web Audio — cada clique solta um emoji andando
(52–92px, 62–134px/s, balanço ±6°, vida 14s, máx. 18). Clicar no bicho: bip (oscilador 300–820Hz, 200ms), *squash*
(`capyBump` 340ms) e balão ("hey!", "rude!"). O botão muda de texto com a insistência, até "Make it stop" (30 cliques).

**26. Botão magnético + tinta** · cursor/hover · JS + CSS — ver componente; `translate` limitado a 14/10px; círculo
`scale(0 → 28)` 600ms `ease-morph`.

**27. Rodapé com gravidade** · cursor · Canvas — grade de pontos a cada 26px (r 1.1, alpha .07); num raio de 180px os
pontos são puxados para o cursor (`f = (1 − d/R)²`, deslocamento `·0.6`), crescem até 2,8px e clareiam até .41. O laço
só roda enquanto há movimento. O wordmark gigante tem letras que sobem até 70px (smoothstep, *lerp* .18) e giram 4,5°.

![rodapé](assets/desktop_13_fim.jpg)

**28. Barra de teste grátis** · rolagem — aparece depois de 50% da página (600ms `ease-snap`), se esconde enquanto a seção
de teste está na tela, Esc fecha, dispensada fica 14 dias quieta (`localStorage`). Só acima de 860px.

**29. Ambiente** · CSS — ponto de status `pulse` 2,4s; anel do rodapé `footdot` 2,4s; ícones que se desenham
(`icoDraw` 3,1–4s); equalizador `eq` 1s com escada de 100ms; "digitando…" `blink` 1,2s com escada de 200ms;
chevrons do slider `lpk-ndl/ndr` 1,6s; botão flutuante (WhatsApp) entra em 25% da página com `cubic-bezier(.34,1.56,.64,1)` 400ms.

**30. Aba ausente** · evento — `visibilitychange`: o título vira um recado a cada 2,8s e volta ao normal no retorno.

### Coreografia da página
- **Carga (0–2,5s):** loader → `body.loaded` → selo YC (`ycfade` 450ms, atraso 120ms; contorno 550ms em 500ms;
  alças 1000–1210ms) → partículas convergem para o título.
- **Rolagem:** cada seção tem um momento-herói (tabela da seção 4). Dois trechos presos somam ~6,2 telas
  (serviços 300vh + teste 320vh), cerca de 34% da página.
- **Cursor:** cursor "You" sempre; partículas no hero; letras em todos os `h2`; magnetismo nos botões laranja; gravidade no rodapé.

### Reduced motion
74 regras em `@media (prefers-reduced-motion: reduce)` e checagens por `matchMedia` em quase todo script: loader sem
animação (fade de 400ms), partículas desligadas, baralho e pins viram layout estático (`.tq-static`), cartão de desenho
mostra o estado final (`statc()`), letras e cursor desligados, bichos não aparecem. É o ponto mais cuidadoso do código.

---

## 9. Stack e ferramentas

| ferramenta | versão | papel | evidência |
|---|---|---|---|
| HTML + CSS + JS à mão | — | página única, 30 `<script>` e 36 `<style>` inline, sem bundler | `index.html` 367 KB; nenhum arquivo com hash |
| Canvas 2D | nativo | partículas, régua, pontos do rodapé | `canvas#phPc`, `#rulerTop`, `#footDots` |
| IntersectionObserver | nativo | 7 observadores (reveal, manuscrito, contador, scrollspy, loop, vídeo) | sonda + código |
| `position: sticky` | nativo | as duas cenas presas | `.sv-pin`, `.tq-pin` |
| Web Audio API | nativo | bip dos bichos | `AudioContext` |
| Matter.js | 0.19.0 | **carregado e não usado** (`start()` nunca é chamado) | cdnjs, 81 KB |
| Google Fonts / Fontshare | — | 11 famílias declaradas, 4 usadas | 83 `@font-face` |
| PostHog | 1.458.7 | analytics por proxy `/ingest` (eventos do teste grátis) | `array.js`, `posthog.capture` |
| Cal.com embed | — | agendamento | `app.cal.com/embed/embed.js` |
| sponsoranysite.com | — | widget de terceiro | `embed.js` |
| GSAP, Lenis, Three.js | — | **não usados** | sem globais, nada nos arquivos |
| Ferramenta de autoria | não determinável | o rodapé diz "ohhmydesign, not framer"; nenhum metadado | — |

**Peso:** 56 arquivos, 4,7 MB na captura (vídeos de serviço ≈ 1,1 MB, imagens webp, 12 arquivos de fonte).
**Organização:** um arquivo só, com scripts em IIFE isolados e comentados (`/* hero | ... */`, `/* footer | ... */`).
Há muito código morto: scripts e CSS de seções que não existem mais (`.hero`, `#revStack`, `#fc`, `.witem`, `.plans`,
`.marquee`, `.capy` antigo, `#typeWord`): a paralaxe do céu, por exemplo, procura `.hero` e nunca roda. Dos 91
`@keyframes`, boa parte pertence a essas seções.

---

## 10. Acessibilidade e performance

**Acessibilidade (fatos):**
- **No desktop não há h1 legível**: o título é um `<canvas>` sem `aria-label` e o `h1.ph-fallback` tem `display: none`
  acima de 680px (sai também da árvore de acessibilidade).
- `cursor: none` na página inteira, trocado pelo cursor desenhado: quem depende do cursor do sistema (zoom, alto contraste) perde a referência.
- Foco: só 3 regras `:focus-visible` (botões da seção de teste e da barra); o resto usa o anel padrão. Sem skip link.
- Contraste: laranja sobre o céu 1,46:1 e `#4A6173` sobre o céu 2,7:1 (ver seção 2).
- Pontos fortes: `lang="en"`, marcos `header/nav/footer`, 24 imagens decorativas com `alt=""`, 34 `aria-label`,
  `aria-expanded` no FAQ, `inert` na barra escondida, reduced motion muito completo.

**Performance:**
- Em repouso, ~150 chamadas de `requestAnimationFrame` por segundo (≈ 3 laços a 60 fps): cursor, cursor-guia e
  partículas rodam sempre; o laço dos serviços roda mesmo com a seção fora da tela. Custo de bateria em notebook.
- Matter.js (81 KB) e 7 famílias de fonte baixados sem uso.
- Bons hábitos: vídeos com `preload` por IntersectionObserver (200px) e por intenção de hover (140ms); `loading="lazy"`
  em 25 imagens; rodapé e régua só redesenham quando há movimento.

---

## 11. Como reconstruir

1. **Tokens primeiro:** `tokens.css` (cores, escala, sombras, curvas). Fundo do `body` = `{gradient.sky}` fixo.
2. **Página parada bonita:** céu + papel + tinta, Host Grotesk com tracking negativo, cartões com sombra longa. Sem nenhuma animação, ela já tem identidade.
3. **A camada de editor:** um componente `.sel` (contorno a −7px + 4 alças) reutilizado em selo, cartões, FAQ e loader.
   É ele que faz o site parecer o Figma; construa uma vez.
4. **Entradas:** `.reveal` e `.stagger` com um único IntersectionObserver; manuscrito com SVG `pathLength="1"`.
5. **Cenas presas:** `position: sticky` + progresso calculado em `scroll` com rAF (não precisa de GSAP para isso).
6. **Cursor:** só depois de tudo funcionar com o cursor normal; sempre atrás de `(pointer: fine)` e reduced motion.
7. **Hero de partículas:** por último, com fallback de texto real **visível** para leitores de tela (`aria-label` no canvas ou h1 com `clip`).

**Armadilhas:** o `clamp()` dos títulos tem mínimos em px fracionário (`31.7949px`), resultado de conversão de ferramenta;
arredonde. O baralho troca `z-index` por carta a cada quadro; sem isso a carta que volta passa por cima das outras.
O laço das partículas roda para sempre: pause com IntersectionObserver quando o hero sair da tela.

---

## 12. Como adaptar para outro projeto

| manter (ofício) | trocar (identidade) |
|---|---|
| metáfora "o site é a ferramenta do ofício" | a ferramenta: Figma → planilha, prancheta, mesa de som, conforme o nicho |
| sistema de seleção (contorno + alças com mola) como gramática | azul `#0D99FF` e as alças → o "marcador" do novo ofício |
| três vozes tipográficas (display / texto / mono de sistema) | as famílias |
| um momento-herói por seção + uma brincadeira por página | as piadas e o texto |
| curvas: `ease-out` para blocos, `ease-spring` para peças pequenas | céu, nuvens, laranja |
| cenas presas com sticky + rAF, reveal com um IO só | conteúdo, mockups, vídeos |

Corrija ao adaptar: h1 acessível, foco desenhado, contraste do destaque (use o laranja sobre papel, não sobre o céu),
pausar laços fora da tela, remover bibliotecas e fontes sem uso.

---

## 13. Medido × lido × interpretado

- **Medido (navegador):** cores computadas e áreas, tamanhos em 1440/390, hover de 25 componentes, 152 animações CSS
  observadas, 43 trocas de classe, 53 elementos animados por JS, 7 IntersectionObservers, alturas e posições das seções,
  rAF em repouso, telas.
- **Lido (código):** variáveis do autor, `clamp()`, keyframes, todos os scripts vivos (partículas, cursor, baralho,
  alavanca, gravidade, bichos), configuração `data-tqbg="none"`, código morto, Matter.js sem uso.
- **Medido vence lido:** `.sec-head h2` declara uppercase e aparece em caixa normal (regra posterior); `--hand`
  (Shantell Sans) está declarada e nenhum texto a usa (os manuscritos são SVG); Anton "não tem texto" na medição desktop
  porque só existe dentro do canvas; o círculo laranja da seção de teste existe no CSS e está desligado.
- **Interpretado:** essência, personalidade, princípios de motion, agrupamento dos tokens de motion, usos proibidos.
- **Fora da medição:** menu mobile aberto, FAQ aberto (lido no CSS), lightbox de vídeo (`#tstLb`), páginas internas
  (`/work`, `/blog`, estudos de caso), modal do Cal.com, estados de erro, o vídeo `kate.webm` (carregado só no
  hover; não entrou na cópia offline), os 5 fundos alternativos da seção de teste.

---

## Por trás do código

- **Partículas a partir de texto** é a técnica mais reaproveitável daqui: desenhar num canvas fora da tela,
  `getImageData`, amostrar os pixels opacos e animar pontos até esses alvos com mola. Estude *spring physics* simples
  (aceleração proporcional à distância + atrito multiplicativo) — é a mesma conta do cursor com atraso e das letras.
- **Lerp em rAF** (`atual += (alvo − atual) · k`) aparece 6 vezes com `k` entre .12 e .3. Brinque com o `k` para sentir
  peso: .3 é ágil, .12 é pesado.
- **`position: sticky` + progresso** substitui o ScrollTrigger em cenas simples: altura do bloco = duração; `−top / (altura − 100vh)` = progresso de 0 a 1.
- **`clip-path: inset()` animado** desenha contornos e revela linhas sem tocar no layout. **`pathLength="1"`** em SVG
  torna qualquer traço animável com `stroke-dashoffset` de 1 a 0, sem medir o comprimento.
- **`cubic-bezier` com y > 1** (`.3, 1.7, .5, 1`) é *overshoot* sem biblioteca. Compare com `.2, .7, .2, 1` no
  [cubic-bezier.com](https://cubic-bezier.com) para ver por que um serve para alças e o outro para blocos.
- **O que evitar copiando:** laços infinitos fora da tela, bibliotecas carregadas sem uso, título só em canvas. A técnica é ótima; a manutenção, não.
- Para estudar: MDN *Canvas pixel manipulation*, *IntersectionObserver*, *Web Audio API (OscillatorNode)*; o modo
  `LEARN` da skill tem exemplos mínimos de lerp e sticky.

*Estudo de um site de terceiros: logo, textos, vídeos e imagens em `assets/` são referência visual e não entram em projeto próprio.*
