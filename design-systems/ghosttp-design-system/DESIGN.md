# Ghosttp — design system e identidade visual

> Engenharia reversa de https://www.ghosttp.com.br em 10/12/2026. Medido no navegador (Playwright, 1440×900 e 390×844,
> rolagem até o rodapé, hover em 10 de 10 componentes) e lido no código (CSS do Tailwind, HTML pré-renderizado e
> chunks do Next.js). Interpretação está marcada como **(interpretação)**.
> Captura local: `captures/ghosttp.com.br/` (`./abrir.sh`). Medição bruta: `captures/ghosttp.com.br/design/`.
> Arquivos gerados: `tokens.json` (fonte), `tokens.css`, `tailwind-theme.css`, `motion.ts`, `preview.html`.

![hero](assets/desktop_00.jpg)

---

## 0. Ficha

| item | valor |
|---|---|
| Stack | Next.js 16.2.2 (App Router, Turbopack) · React 19.3 · Tailwind CSS v4 · next/font · next/image. Sem biblioteca de animação, sem WebGL |
| Fontes | Space Grotesk 400–700 (tudo) · Silkscreen 400 (palavras-chave e títulos de seção, fonte de pixel) |
| Paleta-chave | escuro `#0B0B12` · claro `#EFEFF2` · ciano `#00C8F0` (ação) · roxo `#7B2FF2` (identidade) |
| Raios | 8px (botão pequeno) · 10px (CTA) · 16px (cartões) · 18px (cartão das sócias) · 9999px (botão escuro) |
| Motion em uma linha | fantasma flutuando (6s) + halo respirando (5s) + marquee (26s); tudo que entra sobe 28px em 700ms `cubic-bezier(.22,1,.36,1)`; hovers sobem 2–6px com sombra colorida |
| Rolagem | nativa, `scroll-behavior: smooth` para as âncoras do nav. Sem pin, sem smooth scroll de JS |
| Temas | um só; o ritmo vem da alternância de seções escuras e claras |
| Breakpoints | 820px (a única virada real, 57 regras) · 360px (`max-width`) |
| Altura | 4.423px no desktop (4,9 telas), 5.252px no mobile |

---

## 1. Marca

### Essência **(interpretação)**
Software house de duas sócias em Palmas (TO) que promete "deixe a tecnologia complicada com a gente". O mascote junta as
duas metades da ideia: um fantasma (o *ghost* de Ghosttp, algo invisível que trabalha por você) entre os sinais `< >` do
código. A página começa escura e tecnológica (fantasma de vidro, fonte de pixel) e termina em gente (fotos das sócias,
rodapé claro com telefone de Palmas).

### Personalidade (adjetivo ← evidência)
- **Tech-lúdico** ← fantasma 3D de vidro flutuando entre colchetes angulares; títulos em Silkscreen, fonte de 8 bits.
- **Próximo** ← "A gente inventa o caminho até lá"; todo CTA abre o WhatsApp com mensagem pronta.
- **Regional** ← "Somos um time de Palmas (TO)"; telefone com DDD 63 no rodapé.
- **Organizado** ← serviços numa grade de 6 colunas, cartões que abrem um de cada vez.

### Logo
![logo](assets/logo.png) ![favicon](assets/favicon.png)

- **Construção:** símbolo (fantasma com gradiente azul→roxo entre `‹ ›` ciano e roxo) + "Ghosttp" em grotesca geométrica
  branca. No topo: `logo-topo.png`, altura `clamp(30px, 2.1vw, 40px)` (24px abaixo de 360px). No rodapé:
  `logo-rodape.png` em versão escura, 300px de largura.
- **Versões:** clara sobre o escuro (nav), escura sobre o claro (rodapé), símbolo sozinho (favicon), fantasma 3D de
  vidro (hero) e silhueta gigante (fundo do rodapé).
- **Respiro / usos proibidos:** o site não define. **(interpretação)** respiro = altura do fantasma; não aplicar o
  logo claro sobre a faixa ciano→roxo.

### Voz e texto
| regra | exemplo real |
|---|---|
| "A gente", informal, primeira pessoa do plural | "A gente entende como o seu negócio opera e constrói a tecnologia em volta disso." |
| Promessa de simplicidade | "softwares que simplesmente funcionam" · "cada processo funciona do jeito que devia" |
| Slogans curtos no marquee | "Ideias viram software" · "Invenções digitais sob medida" |
| Botão na voz do cliente | "Quero minha solução GHOSTTP" · "Agende sua conversa com o time" |
| Marca em caixa alta e negrito no texto | "Com a **GHOSTTP** cuidando de sistemas…" |

### O que a marca NÃO é **(interpretação)**
- Roxo como botão: o roxo é a cor dos títulos e de metade dos cartões; ação é sempre ciano.
- Silkscreen em texto corrido: ela só aparece em palavras soltas e títulos curtos.
- Hero com muitas coisas se mexendo: só o fantasma e o halo animam.

---

## 2. Cor

| token | valor | nome no site | onde |
|---|---|---|---|
| `bg` | `#0B0B12` | `--color-dark` | fundo da página, hero, projetos, cartões de serviço "preto" |
| `text` | `#EFEFF2` | `--color-light` | texto sobre escuro **e** fundo das seções claras |
| `white` | `#FFFFFF` | `--color-white` | cartões das sócias |
| `surface-card` | `#12121A` | — | cartão de projeto (o `--color-surface` declarado é `#14141C`, mas o computado é este) |
| `surface-2` | `#1E1E28` | `--color-surface-2` | declarada |
| `footer-bar` | `#26262E` | — | faixa do copyright |
| `accent` | `#00C8F0` | `--color-cyan` | botões, foco, "+" em cartão escuro, hover do nav |
| `purple` | `#7B2FF2` | `--color-purple` | títulos de seção no claro, cartões de serviço, `::selection`, borda do nav (45%) |
| `purple-deep` / `teal-glow` | `#5B21B6` / `#0D9488` | — | os dois brilhos radiais do hero |
| `text-soft` | `rgba(239,239,242,.75)` ≈ `#B6B6BA` | — | parágrafos sobre escuro |
| `text-muted-light` | `rgba(11,11,18,.65)` ≈ `#5B5B60` | — | parágrafos sobre claro |
| `tag-*` | `#F6B21A` `#C9A27E` `#C9A035` `#7E5C31` `#3FA96A` | — | categoria de cada projeto, uma cor por cliente |

**Gradientes:** hero `radial(1200×700 at 18% 0%, #5B21B6) + radial(900×600 at 85% 100%, rgba(13,148,136,.4)) + #0B0B12` ·
faixa `linear-gradient(90deg, #00C8F0, #7B2FF2)` · rodapé `linear-gradient(120deg, #DDE8FA, #B7CBF5 60%, #9DB9F2)` com a
silhueta do fantasma por cima · malha de projetos de 1px `rgba(239,239,242,.035)` a cada 44px.

**Proporção (área medida):** escuro 2,5 Mpx² · claro 2,2 Mpx² · cartão escuro 0,86 Mpx² · branco 0,37 Mpx² · roxo 0,14 ·
ciano 0,06. O ciano ocupa só 1% da área e por isso o olho vai direto aos botões.

**Contraste (calculado):**

| par | razão | veredito |
|---|---|---|
| claro sobre escuro | 17,1:1 | AAA |
| escuro sobre ciano (texto dos botões) | 9,8:1 | AAA |
| `text-soft` sobre escuro | 9,7:1 | AAA |
| roxo sobre claro (títulos Silkscreen 34px) | 5,2:1 | AA |
| branco sobre roxo (cartões de serviço 19px/600) | 5,95:1 | AA |
| `text-muted-light` sobre claro | 5,9:1 | AA |
| escuro sobre o fim roxo do marquee (17px/700) | **3,3:1** | falha AA (17px bold não conta como texto grande) |
| "Salão" `#7E5C31` sobre o cartão (10px) | **3,07:1** | falha AA |

---

## 3. Tipografia

| família | papel | pesos | origem |
|---|---|---|---|
| **Space Grotesk** | tudo: texto, botões, títulos em frase | 400, 500, 600, 700 (o `<strong>` do botão pede 900: falso negrito) | next/font, woff2 auto-hospedado, `swap`, fallback métrico "Space Grotesk Fallback" |
| **Silkscreen** | palavras-chave do hero, títulos de seção, `❯` do marquee | 400 | next/font |

Silkscreen é uma fonte de pixel só com versais visuais: "medida" está em minúsculas no HTML e aparece como MEDIDA.

**Escala** (valores do autor; px medidos em 1440 / 390):

| token | CSS do autor | 1440 | 390 | entrelinha | tracking | peso | onde |
|---|---|---|---|---|---|---|---|
| `pixel-hero` | `clamp(26px, 3.6vw, 58px)` | 51.8 | 26 | 1.5 | 1px | 400 | INVENÇÕES / DIGITAIS, com `text-shadow 0 0 34px` ciano 35% ou roxo 45% |
| `h2-cta` | `clamp(36px, 3.4vw, 54px)` | 49 | 36 | 1.12 | 0 | 700 | "Deixe a tecnologia complicada com a gente" |
| `pixel-xl` | `44px` | 44 | 44 | 1.5 | 0 | 400 | "medida" |
| `h2` | `34px` | 34 | 34 (28 em PROJETOS) | 1.5 | 2px | 400 | títulos de seção em Silkscreen |
| `footer-claim` | `32px` (mobile `26px`) | 32 | 26 | 1.35 | 0 | 400 / itálico 700 | "Soluções digitais *inteligentes*" |
| `h3` | `24px` | 24 | — | 1.5 | 0 | 700 | nome das sócias |
| `lead` | `19px` | 19 | 19 | 1.625 | 0 | 400 | subtítulo do hero |
| `card-title` / `button-lg` | `19px` (mobile 15/16) | 19 | 15 | 1.3 / 1.5 | 0 | 600 / 700 | serviço / CTA |
| `body` | `16px` | 16 | 16 | 1.5 | 0 | 400 | corpo |
| `body-relaxed` | `15.5px` | 15.5 | 15.5 | 1.65 | 0 | 400 | texto do acordeão |
| `button` | `15px` | 15 | 15 | 1.5 | 0 | 700 | botão do nav |
| `eyebrow` | `14px` | 14 | — | 1.5 | 1.5px | 700, caixa alta | "CO-FUNDADORA" em roxo |
| `tag` | `10px` | 10 | 10 | 1.5 | 0.16em | 700, caixa alta | categoria do projeto |

Os tamanhos são quase todos fixos em px; só o hero e o título do CTA usam `clamp()`. Abaixo de 820px alguns valores
são trocados com `!important` (19→15px nos serviços, 32→26px no rodapé).

---

## 4. Layout

- **Contêiner:** 1180px (padrão) · 1280px (grade do hero) · 1060px (serviços) · textos de 480–620px.
- **Hero:** grade `minmax(0,1fr) auto minmax(0,1fr)`: palavra · fantasma `clamp(280px, 30vw, 460px)` · palavra, com
  "DIGITAIS" descida em `clamp(80px, 12vw, 190px)` para formar uma diagonal com "INVENÇÕES".
- **Serviços:** grade de 6 colunas, gap 16px; o primeiro cartão ocupa 4 colunas e os outros 2 (layout 4+2 / 2+2+2 / 2+2+2).
  No mobile: 3+3 e 6, e o cartão aberto passa a 6.
- **Projetos:** carrossel horizontal nativo (`overflow-x: auto`, `scroll-snap-type: x mandatory`, barra escondida),
  cartões de 217px com captura em 3:5.
- **Espaçamento:** 4 · 10 · 12 · 14 · 16 · 24 · **28** · 40 · 48 · 64 · 100 · 110px (28px é o mais usado: 40 vezes;
  é o `gap-7` do Tailwind).
- **Ritmo vertical:** seções claras `110px 64px 120px`, escuras `100px 64px`, mobile `76px 24px`.
- **Breakpoint 820px:** nav vira logo + botão, grade do hero vira coluna, sócias em 1 coluna (sem foto), serviços 3+3.

**Mapa da página (desktop):**

| bloco | topo | altura | fundo | momento-herói |
|---|---|---|---|---|
| `nav` (sticky) | 0 | 80 | vidro escuro 82% + blur 14px | — |
| `#hero` | 80 | 892 | escuro + 2 brilhos | fantasma flutuando |
| faixa | 972 | 57 | gradiente ciano→roxo | marquee |
| `#quem-somos` | 1029 | 792 | claro | cartões das sócias |
| `#projetos` | 1821 | 752 | escuro + malha 44px | carrossel de capturas |
| `#servicos` | 2573 | 748 | claro | acordeão em grade |
| CTA | 3321 | 621 | escuro + foto das sócias | — |
| `#contato` (footer) | 3943 | 454 | azul-claro + silhueta | — |

![quem somos](assets/desktop_01.jpg)

**Mobile (390px):** "INVENÇÕES" acima do fantasma e "DIGITAIS" abaixo; nav só com logo e botão.

![mobile hero](assets/mobile_00.jpg) ![mobile meio](assets/mobile_03.jpg)

---

## 5. Forma e profundidade

- **Raios:** 8px (botão do nav, skip link) · 10px (CTA ciano) · 12px (foto) · 16px (cartões de projeto e serviço) · 18px
  (cartão das sócias) · 9999px (botão escuro) · 50% (círculos da seta e do "+").
- **Sombras em repouso:** discretas. Cartão escuro `0 0 0 1px rgba(255,255,255,.1), 0 10px 28px rgba(0,0,0,.35)`;
  cartão claro `0 2px 20px rgba(11,11,18,.06)`.
- **Sombras no hover:** coloridas, é aí que a marca aparece: ciano `0 10px 36px rgba(0,200,240,.45)` nos CTAs, roxo
  `0 12px 30px rgba(123,47,242,.28)` nos serviços e `0 16px 44px rgba(123,47,242,.16)` nas sócias.
- **Bordas:** nav `1px rgba(123,47,242,.45)` embaixo; círculos de 2px (escuro no botão ciano, ciano no cartão escuro,
  branco 70% no cartão roxo).
- **Efeitos:** `mix-blend-mode: screen` no fantasma (o fundo preto da imagem some); `backdrop-filter: blur(14px)` no nav;
  `mask-image: linear-gradient(180deg, transparent, black 14%)` na foto do CTA (funde com o escuro); `text-shadow` de
  brilho nas palavras em pixel.

---

## 6. Imagem e ícones

- **Mascote:** render 3D de vidro azulado (`ghost-3d.webp`), servido por next/image em AVIF; sem WebGL.
- **Pessoas:** fotos de estúdio das sócias (200×260, raio 12px, `object-position: top`) e foto dupla no CTA
  (`mari-e-jee.webp`) com máscara em gradiente.
- **Projetos:** captura da página inteira do site de cada cliente, 3:5, `object-fit: cover` + `object-position: top`; o
  link leva ao site real e o `aria-label` descreve o projeto.
- **Fundo:** malha de 44px na seção de projetos; silhueta do fantasma no rodapé (`rodape.webp`, 2,9 KB).
- **Ícones:** 4 SVG inline de 19px (LinkedIn, GitHub) e PNGs de 24px no rodapé (telefone, e-mail, Instagram). As setas
  `↗` e o `+` são caracteres de texto dentro de círculos com borda.

![projetos](assets/desktop_02.jpg)

---

## 7. Componentes

### CTA ciano
![repouso](assets/btn-0.png) ![hover nav](assets/btn-0_hover.png) ![hover grande](assets/btn-1_hover.png)

- Grande: `#00C8F0`, texto `#0B0B12` 19px/700, padding `16px 40px`, raio 10px, seta `↗` num círculo de 28px com borda 2px
  escura (o círculo some abaixo de 820px).
- Pequeno (nav): padding `10px 22px`, raio 8px, 15px/700.
- **Hover (medido):** sobe 3px (grande) ou 2px (nav) em 200ms e ganha brilho ciano 45% / 40%. Cor não muda.
- **Foco:** `outline: 2px solid #00C8F0; outline-offset: 3px` em tudo (`:focus-visible` global).

### Botão escuro
![hover](assets/btn-6_hover.png)
`#0B0B12`, texto branco 18px/700, padding `17px 42px`, raio 9999px, seta em círculo ciano. Hover: sobe 3px com sombra
escura 35%. Só aparece sobre o claro.

### Nav
![nav](assets/nav_topo.png) ![link hover](assets/link-2_hover.png)
Sticky, 80px, `rgba(11,11,18,.82)` + `blur(14px)`, borda inferior roxa 45%. Links 16px/500 `#EFEFF2`, ciano no hover
(150ms). Não muda de estilo ao rolar. Abaixo de 820px só logo e botão (sem menu).

### Cartão de projeto
![repouso](assets/card-4.png) ![hover](assets/card-4_hover.png)
217×429, `#12121A`, raio 16px, anel branco 10%. Rótulo de categoria 10px/700 com tracking .16em na cor do cliente,
nome 14px/600. Hover: sobe 6px, anel 20%, sombra mais escura e a captura cresce 4% (300ms `ease-out`).

### Cartão de serviço (acordeão)
![roxo hover](assets/card-7_hover.png) ![escuro](assets/card-8.png)
Duas variantes: roxo `#7B2FF2` com "+" branco 70%, escuro `#0B0B12` com "+" ciano. Padding `24px 28px`, raio 16px,
título 19px/600. Hover: sobe 4px com sombra roxa. Aberto (lido no código): o "+" gira 45° em 350ms, o painel vai de
`max-height: 0` a `220px` com fade em 450ms, um aberto por vez, `aria-expanded`/`aria-controls`/`role="region"` corretos.

![serviços](assets/desktop_03.jpg)

### Cartão das sócias
![hover](assets/card-3_hover.png)
Branco, raio 18px, padding 28px, grade `200px 1fr` com gap 28px; nome 24px/700, cargo 14px/700 roxo em caixa alta,
botões LinkedIn/GitHub em quadrados lilás. Hover: sobe 6px com sombra roxa 16%.

### Palavra em caixa ("SOB")
Silkscreen 30px sobre fundo branco, padding `2px 10px`, colada ao "MEDIDA" 44px. É o único "selo" tipográfico do site.

---

## 8. Motion

### Princípios **(interpretação)**
1. **Um só volume para entradas:** tudo entra igual (700ms, 28px, easeOutQuint). Não há escada nem coreografia por seção.
2. **O mascote é o único elemento vivo:** flutuação de 6s + halo de 5s, com períodos diferentes para nunca sincronizar.
3. **Hover = levantar + luz da marca:** 2–6px para cima e uma sombra ciano (ação) ou roxa (identidade).
4. **Sem biblioteca:** CSS do Tailwind + um componente React de 10 linhas.

### Tokens

| token | valor | origem |
|---|---|---|
| `dur-fast` | 150ms | `--default-transition-duration` do Tailwind |
| `dur-hover` | 200ms | `duration-200` |
| `dur-card` | 300ms | `duration-300` |
| `dur-toggle` | 350ms | "+" do acordeão |
| `dur-expand` | 450ms | painel do acordeão |
| `dur-reveal` | 700ms | `[data-reveal]` |
| `ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | padrão do Tailwind |
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | `--ease-out` do Tailwind |
| `ease-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | a curva do autor (easeOutQuint): reveal e acordeão |

### Catálogo (código completo em `tokens.json › animation`)

**1. Fantasma flutuando** · ambiente — `translateY(0 → -18px → 0)`, 6s `ease-in-out`, infinito.
```css
@keyframes ghostFloat{0%,to{transform:translateY(0)}50%{transform:translateY(-18px)}}
.ghost{mix-blend-mode:screen;animation:ghostFloat 6s ease-in-out infinite}
```

**2. Halo respirando** · ambiente — círculo `radial-gradient(rgba(0,200,240,.28), transparent 70%)` em `inset: 13%`,
opacidade .55 → .9 → .55, 5s `ease-in-out`.
```css
@keyframes pulseGlow{0%,to{opacity:.55}50%{opacity:.9}}
```

**3. Marquee** · ambiente — conteúdo duplicado, `translateX(0 → -50%)` em 26s linear; o trilho é `aria-hidden` e um
`<p class="sr-only">` lê as frases uma vez.
```css
@keyframes marquee{from{transform:translate(0)}to{transform:translate(-50%)}}
.track{display:flex;width:max-content;animation:marquee 26s linear infinite}
```

**4. Reveal** · rolagem · IntersectionObserver em React — 14 elementos; threshold .15; atributo `data-reveal="in"`;
`unobserve` depois. Um observador por elemento (15 no total, contando o do next/image).
```css
[data-reveal]{opacity:0;transform:translateY(28px);transition:opacity .7s,transform .7s cubic-bezier(.22,1,.36,1)}
[data-reveal=in]{opacity:1;transform:none}
```
```jsx
function Reveal({ as: Tag = 'div', ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) {
      e.target.setAttribute('data-reveal', 'in'); io.unobserve(e.target); } }, { threshold: .15 });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} data-reveal="" {...p} />;
}
```

**5. Acordeão de serviços** · clique · React state — "+" `rotate(0 → 45deg)` 350ms; painel `max-height 0 → 220px` +
opacidade 450ms, ambos `ease-expo`; `useState(null)` garante um aberto por vez.

**6. CTA levantando** · hover — 200ms `ease-standard`, `translate: 0 -3px` + `0 10px 36px rgba(0,200,240,.45)`.
Só dentro de `@media (hover: hover)` (o Tailwind v4 faz isso sozinho).

**7. Cartão de projeto** · hover — 300ms `ease-out`, sobe 6px, anel 10% → 20%, imagem `scale: 1.04`.

**8. Cartões claros e de serviço** · hover — 200ms, sobem 4–6px com sombra roxa.

**9. Link do nav** · hover — cor `#EFEFF2 → #00C8F0`, 150ms.

**10. Skip link** · foco — `translateY(-150%) → 12px`, 150ms.

### Coreografia da página
- **Carga:** nada trava; o fantasma e o halo já começam animando, o marquee já está correndo. Os elementos com
  `data-reveal` do hero não existem: o hero chega pronto.
- **Rolagem:** cada seção revela título → texto → cartões, todos com o mesmo reveal, disparados pela posição (sem atraso
  programado).
- **Em repouso:** 0 chamadas de `requestAnimationFrame` medidas; só as três animações CSS rodam (no compositor).

### Reduced motion
Uma regra: `@media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; transition: none } }`.
**Falta** desligar `ghostFloat`, `pulseGlow` e o `marquee`, que continuam rodando para quem pediu menos movimento.

---

## 9. Stack e ferramentas

| ferramenta | versão | papel | evidência |
|---|---|---|---|
| Next.js (App Router, Turbopack) | 16.2.2 | página estática com RSC | string de versão no chunk, `turbopack-*.js`, `__next_f` |
| React | 19.3.0-canary (embutido) | `Reveal` e `ServicesSection` no cliente | chunks |
| Tailwind CSS | v4 | utilitários + `@theme` (`--color-dark/light/cyan/purple/surface`) | `--spacing`, `oklab`, `color-mix`, variantes `max-[820px]:!` |
| next/font | — | Space Grotesk e Silkscreen auto-hospedadas com fallback métrico | `*-module__*__variable`, `_next/static/media` |
| next/image | — | AVIF/WebP com srcset, `loading="lazy"` em 12 de 14 imagens | `/_next/image?url=…&q=75` |
| GSAP, Lenis, Framer Motion, Three.js | não usados | — | nenhuma assinatura; 0 canvas |
| Ferramenta do render 3D | não determinável | — | sem metadado |

**Peso:** a carga real tem ~26 requisições (o replay offline serviu 26); a captura guardou 119 arquivos / 5,4 MB porque
baixou à parte todas as variantes de srcset (92 extras). CSS: um arquivo de 37 KB. Duas fontes woff2 (22 KB + 3,5 KB).
JS: ~520 KB em 8 chunks (a maior parte é o runtime do Next/React para uma página quase estática).

**Organização:** estilo quase todo em classes utilitárias e `style` inline (cores e gradientes escritos direto no JSX,
não nos tokens do `@theme`: `bg-[#0B0B12]` aparece no lugar de `bg-dark`).

---

## 10. Acessibilidade e performance

**Pontos fortes:** `lang="pt-BR"`; skip link funcional; marcos header/nav/main/footer; h1 em `sr-only` com o título SEO
(o visual é a composição em pixel); `:focus-visible` global ciano com offset 3px; acordeão com `aria-expanded`,
`aria-controls` e `role="region"`; marquee com `aria-hidden` + texto `sr-only`; `aria-label` descritivo em cada projeto;
10 imagens com alt, 4 decorativas com `alt=""`; contraste geral alto.

**Lacunas:**
- reduced motion não desliga o fantasma, o halo nem o marquee;
- texto escuro no trecho roxo do marquee (3,3:1) e rótulo "Salão" (3,07:1 a 10px);
- o painel do acordeão usa `max-height: 220px` fixo: texto maior (zoom 200%) pode ser cortado;
- 900 em `<strong>` sem arquivo (falso negrito).

**Performance:** sem laços contínuos de JS (0 rAF em repouso); animações só em `transform`/`opacity`; imagens otimizadas
pelo next/image. O custo está no JS do framework, desproporcional para uma página com 2 interações.

---

## 11. Como reconstruir

1. **Tokens:** as 4 cores do `@theme` + os 2 brilhos do hero; Space Grotesk e Silkscreen via `next/font` (ou Google Fonts).
2. **Página parada:** faixas alternadas escuro/claro, títulos em Silkscreen com 2px de tracking, cartões com raio 16px.
3. **Hero:** grade de 3 colunas com o fantasma no centro em `mix-blend-mode: screen` (o render precisa ter fundo preto) e
   as duas palavras em diagonal.
4. **Motion:** as 3 `@keyframes` + um componente `Reveal` + o acordeão. É tudo.
5. **Hovers:** `translate` negativo + sombra colorida, dentro de `@media (hover: hover)`.

**Armadilhas:** o `mix-blend-mode: screen` só funciona sobre fundo escuro; o acordeão com `max-height` fixo precisa de um
valor maior que o texto mais longo (prefira `grid-template-rows: 0fr → 1fr`); Silkscreen não tem minúsculas, então
o texto digitado e o lido por leitores de tela podem divergir na caixa.

---

## 12. Como adaptar para outro projeto

| manter (ofício) | trocar (identidade) |
|---|---|
| alternância de faixas escuras e claras como ritmo | as duas cores |
| par fonte "temática" (pixel) + grotesca neutra, a temática só em palavras soltas | Silkscreen → outra fonte de personagem do nicho |
| mascote 3D renderizado como imagem + uma animação ambiente | o mascote |
| um único reveal para tudo (700ms, 28px, easeOutQuint) | — (é um bom padrão) |
| hover = levantar + sombra na cor da marca | as cores da sombra |
| grade 6 colunas com cartões 4/2 para serviços | o conteúdo |

Corrija ao adaptar: reduced motion também para as animações ambientes, acordeão sem altura fixa, contraste do texto
sobre gradientes, cores do `@theme` usadas no lugar de hex soltos.

---

## 13. Medido × lido × interpretado

- **Medido:** cores e áreas, tamanhos em 1440/390, hover de 10 componentes, 21 animações CSS, 15 IntersectionObservers,
  0 rAF em repouso, alturas das seções, telas.
- **Lido:** `@theme` do Tailwind, `clamp()` e gradientes inline, componente `Reveal`, lógica do acordeão (abre um,
  gira 45°, 220px, span 6 no mobile), versões do Next/React.
- **Medido vence lido:** `--color-surface` é `#14141C`, mas o fundo computado dos cartões é `#12121A` (hex escrito direto
  na classe); "medida" está em minúsculas no HTML e aparece em versais (Silkscreen).
- **Interpretado:** essência, personalidade, princípios de motion, usos proibidos.
- **Fora da medição:** o acordeão aberto (não foi clicado; descrito pelo código), os destinos externos (WhatsApp, sites
  dos clientes). A medição avisou "parou em 3497px", mas esse é o fim real da rolagem (4423 − 900 de tela ≈ 3523): o
  rodapé foi visto.

![cta](assets/desktop_04.jpg)
![rodapé](assets/desktop_05_fim.jpg)

---

## Por trás do código

- **`mix-blend-mode: screen`** é o truque do fantasma: uma imagem com fundo preto vira "transparente" sobre um fundo
  escuro, sem precisar de PNG com alfa. Estude os modos `screen` e `multiply` (um apaga o preto, o outro o branco).
- **Marquee sem emenda:** duplicar o conteúdo e animar `-50%`. O par `aria-hidden` + `sr-only` é o jeito certo de fazer isso acessível.
- **Reveal com atributo** (`data-reveal="in"`) em vez de classe deixa o CSS legível e evita conflito com o Tailwind.
  Compare com a versão de um IntersectionObserver só para todos os elementos (o OhhMyDesign faz assim): menos objetos, mesmo efeito.
- **`cubic-bezier(.22,1,.36,1)`** (easeOutQuint) é uma das curvas mais usadas para entradas: rápida no começo, pouso longo.
  Compare com o `ease` padrão no [cubic-bezier.com](https://cubic-bezier.com).
- **Tailwind v4 `hover:`** já vem dentro de `@media (hover: hover)`: no celular, o toque não deixa o cartão "preso" levantado.
- **Para estudar:** Next.js `next/font` (fallback métrico, sem pulo de layout) e `next/image` (AVIF automático);
  `grid-template-rows` para acordeões sem altura fixa.

*Estudo de um site de terceiros: logo, fotos e textos em `assets/` são referência visual e não entram em projeto próprio.*
