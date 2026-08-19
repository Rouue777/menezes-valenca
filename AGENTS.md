<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Menezes & Valença — Advocacia Empresarial

## Projeto

Este projeto é uma landing page institucional fictícia para um escritório boutique, concebida como peça de portfólio com aparência profissional e realista.

Todos os dados profissionais ainda não fornecidos devem permanecer como `null` ou placeholders claramente identificados. Nunca apresentar como verdadeiros dados inventados, incluindo:

- número da OAB;
- formação ou especialização;
- endereço, telefone ou e-mail;
- prêmios, clientes ou resultados;
- tempo de experiência;
- casos atendidos.

## Objetivo

A página deve apresentar o escritório e seus profissionais, explicar as áreas de atuação e a metodologia, transmitir confiança e responsabilidade técnica, oferecer conteúdo informativo e disponibilizar canais de contato. Não utilizar linguagem agressiva de vendas.

Hierarquia de ações:

1. `Conheça nossa atuação`
2. `Informações de contato`

## Público

O público principal é composto por empresários, gestores, profissionais liberais e pequenas e médias empresas. Suas necessidades incluem orientação jurídica preventiva, apoio em relações empresariais, elaboração e revisão de contratos, prevenção de riscos e suporte em demandas empresariais e cíveis.

## Posicionamento e linguagem

Referência de posicionamento:

> Escritório boutique com atuação consultiva e contenciosa, orientado por análise técnica, comunicação clara e atenção às particularidades de cada demanda.

Personalidade: corporativa, premium, sofisticada, minimalista, confiável, humana e criteriosa.

Tom: técnico, claro, próximo, sóbrio, informativo e seguro. A criatividade deve aparecer na composição visual, não em promessas comerciais.

## Ética na comunicação jurídica

Toda comunicação deve ser objetiva, verdadeira, informativa, discreta, sóbria e compatível com a advocacia.

É proibido criar:

- promessa de resultado ou garantia de êxito;
- comparação com concorrentes ou linguagem de autoengrandecimento;
- urgência artificial ou estímulo ao litígio;
- preços ou descontos;
- casos de sucesso, resultados judiciais ou depoimentos fictícios;
- rankings ou premiações falsas;
- estatísticas sem fonte;
- quantidade fictícia de clientes ou taxa de sucesso.

Evitar chamadas como “Contrate agora”, “Ganhe sua causa”, “Garanta seus direitos”, “Os melhores advogados”, “Resultados garantidos” e “Resolva seu problema hoje”. Não utilizar símbolos oficiais da OAB como parte da identidade visual.

Antes de qualquer publicação real, todos os dados e textos jurídicos devem ser revisados pelo profissional responsável.

## Stack e limites técnicos

Utilizar:

- Next.js com App Router;
- TypeScript;
- Tailwind CSS;
- Framer Motion;
- Lucide React;
- `next/image`;
- `next/font`;
- `clsx`;
- `tailwind-merge`.

O projeto não terá backend, banco de dados, API própria, autenticação, Server Actions, painel administrativo, CMS, formulário processado, estado global, React Query, Redux ou Zustand.

Apesar de componentes do App Router poderem ser processados durante o build, a saída final deve ser estática. Planejar a configuração:

```ts
output: "export",
images: {
  unoptimized: true,
},
```

Como o export estático não usa o otimizador padrão de imagens, preparar previamente as imagens nos formatos e dimensões adequados.

## Regras de desenvolvimento

- Antes de alterar código Next.js, consultar o guia pertinente em `node_modules/next/dist/docs/`, conforme o bloco automático no início deste arquivo.
- Utilizar TypeScript estrito e nunca utilizar `any`.
- Preservar Server Components como padrão, entendendo que serão processados durante o build estático.
- Usar `"use client"` somente nos menores componentes que realmente precisarem de interação; nunca transformar a página inteira em Client Component.
- Não instalar dependências sem justificativa.
- Não modificar arquivos não relacionados à tarefa nem apagar alterações existentes do usuário.
- Não criar abstrações sem reutilização real nem duplicar conteúdo ou configurações.
- Utilizar o alias `@/`.
- Utilizar HTML semântico.
- Separar conteúdo e interface quando isso facilitar a manutenção.
- Criar componentes pequenos, com responsabilidade clara, evitando arquivos excessivamente extensos.
- Evitar valores arbitrários repetidos e reutilizar design tokens.
- Não utilizar bibliotecas completas de UI ou componentes prontos que descaracterizem a direção visual.
- Não utilizar imagens externas sem autorização, inventar assets ou criar links vazios ou falsos.

## Direção visual

Conceito: **Ordem e Clareza**.

A página deve comunicar autoridade sem arrogância, sofisticação sem ostentação, tradição sem aparência antiquada, proximidade sem informalidade e criatividade sem perder seriedade.

Estilo: minimalismo institucional, editorial contemporâneo, arquitetura jurídica, luxo discreto e classicismo contemporâneo. Evitar aparência genérica de site jurídico.

Não abusar de martelo de juiz, balança, aperto de mãos, tribunal americano, estátuas óbvias, azul saturado, dourado brilhante, glow, gradientes excessivos ou cards arredondados em todas as seções.

Preferir recortes arquitetônicos, colunas, arcos, escadarias, documentos, livros, texturas discretas, linhas editoriais, molduras, simetria, espaço negativo e fotografia institucional.

## Paleta

| Token | Cor |
| --- | --- |
| Navy 950 | `#07111F` |
| Navy 900 | `#0B192A` |
| Navy 800 | `#11243A` |
| Navy 700 | `#1A314A` |
| Gold 600 | `#A98A52` |
| Gold 500 | `#C1A064` |
| Gold 400 | `#D2B77F` |
| Gold 300 | `#E1CFA5` |
| Ivory 50 | `#F8F6F1` |
| Ivory 100 | `#F1EDE5` |
| Ivory 200 | `#E7E0D4` |

Texto em fundo escuro:

- principal: `#F7F4ED`;
- secundário: `#B7C0CC`;
- discreto: `#8491A1`.

Texto em fundo claro:

- principal: `#101C2A`;
- secundário: `#4D5967`;
- discreto: `#727B86`.

Cores funcionais:

- sucesso: `#47735B`;
- alerta: `#A36D35`;
- erro: `#9C4A4A`;
- foco: `#D2B77F`.

Proporção aproximada: navy e marfim 80%, neutros e textos 15%, dourado 5%. O dourado deve ser raro e estratégico.

## Tipografia

- Títulos: Cormorant Garamond.
- Textos e interface: Manrope.
- Carregar ambas por `next/font/google`.
- Pesos permitidos: 400 e 500.

Escala:

```text
Display: clamp(3.25rem, 6vw, 6.5rem)
H2:      clamp(2.5rem, 4.5vw, 4.75rem)
H3:      clamp(1.5rem, 2.4vw, 2.25rem)
Lead:    clamp(1.125rem, 1.5vw, 1.375rem)
Body:    1rem
Small:   0.875rem
Label:   0.75rem
```

Usar um único `h1`; controlar a largura dos títulos; manter o corpo com cerca de 60 a 70 caracteres por linha; usar eyebrows em caixa alta; alinhar parágrafos à esquerda; evitar dourado em textos longos, excesso de itálico e blocos longos centralizados.

## Grid e responsividade

Container máximo: `1280px`.

Padding:

- mobile: `20px`;
- mobile amplo: `24px`;
- tablet: `40px`;
- desktop: `64px`;
- desktop amplo: `72px`.

Grid:

- desktop: 12 colunas, gap de `24px`;
- tablet: 8 colunas, gap de `20px`;
- mobile: 4 colunas, gap de `16px`.

Breakpoints: `xs 360px`, `sm 640px`, `md 768px`, `lg 1024px`, `xl 1280px`, `2xl 1536px`. Implementar mobile-first.

## Espaçamentos

Usar escala baseada em 4px: `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48`, `64`, `80`, `96`, `112`, `128` e `160px`.

Espaçamento de seções:

- desktop padrão: `128px`;
- desktop editorial: `160px`;
- tablet: `96px`;
- mobile: `72px`.

Evitar valores isolados sem justificativa.

## Bordas, raios e sombras

Raios: `xs 2px`, `sm 4px`, `md 8px`, `lg 12px`, `pill 999px`. Botões devem usar raio pequeno, geralmente `4px`. Não arredondar todos os elementos.

Bordas devem ser normalmente de `1px` e discretas, sem cercar todas as seções em cards. Sombras devem ser suaves e reservadas a fotografia, menu, Header e elementos elevados, sem brilho dourado ou neon.

## Botões

Alturas: pequeno `40px`, padrão `48px`, grande `52px`.

Variantes: dourado em fundo escuro, navy em fundo claro, outline claro e outline escuro.

Não usar formato pill exagerado, gradiente ou glow. Garantir foco visível, área confortável e texto em Manrope semibold. Usar largura total no mobile somente quando necessário.

## Imagens

Proporções:

- Hero: `4:5` ou composição editorial;
- Sobre: `3:4`;
- Profissionais: `4:5`;
- Conteúdos: `16:10`;
- Arquitetura: `3:2`;
- Open Graph: `1200×630`.

Usar `next/image`, imagens locais, `object-cover` e `sizes`; preservar proporção e evitar layout shift. Aplicar prioridade somente à imagem principal do Hero e lazy loading às demais. Imagens relevantes devem ter `alt` informativo; imagens decorativas devem ser ignoradas por tecnologias assistivas.

## Movimento

Usar Framer Motion somente na etapa de animações.

Tempos: rápido `150ms`, padrão `250ms`, entrada `500ms`, longo `650ms`. Easing: `cubic-bezier(0.22, 1, 0.36, 1)`.

As animações devem ser discretas, com deslocamento máximo de `24px`, escala entre `0.98` e `1` e prioridade para `opacity` e `transform`. Não usar parallax intenso, bounce ou loops. Respeitar `prefers-reduced-motion`; o conteúdo deve existir e permanecer legível sem animação.

## Estrutura obrigatória da página

1. Header
2. Hero
3. Princípios institucionais
4. Escritório
5. Áreas de atuação
6. Metodologia
7. Frase editorial
8. Profissionais
9. Conteúdo jurídico
10. Perguntas frequentes
11. Contato
12. Footer

## Conteúdo provisório

### Hero

Eyebrow: `ADVOCACIA EMPRESARIAL E CÍVEL`

Título: `Clareza jurídica para decisões que exigem segurança.`

Descrição:

> Atuação consultiva e contenciosa conduzida com análise técnica, comunicação transparente e atenção às particularidades de cada demanda.

CTA principal: `Conheça nossa atuação`

CTA secundário: `Sobre o escritório`

### Princípios

- Análise criteriosa;
- Comunicação clara;
- Atuação responsável.

### Áreas

- Direito Empresarial;
- Contratos;
- Direito Civil.

### Metodologia

- Compreensão;
- Análise;
- Orientação;
- Acompanhamento.

### Frase editorial

> Decisões jurídicas responsáveis começam com informação clara.

### Conteúdos

- Cuidados essenciais na revisão de contratos empresariais;
- O papel da assessoria preventiva na gestão de riscos;
- Responsabilidade civil nas relações empresariais.

Não produzir aconselhamento jurídico detalhado sem revisão profissional.

## Dados provisórios

Manter como `null` ou placeholders claros: contatos, OAB, nomes dos profissionais, formação, especializações, endereço, domínio, URLs externas, fotografias e links de artigos. Itens sem destino real não devem ser links.

## Arquitetura sugerida

```text
src/
├── app/
│   ├── globals.css
│   ├── icon.tsx
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   ├── page.tsx
│   └── robots.ts
├── components/
│   ├── layout/
│   ├── motion/
│   ├── sections/
│   ├── ui/
│   └── visuals/
├── config/
│   └── site.ts
├── data/
│   ├── contact.ts
│   ├── faq.ts
│   ├── insights.ts
│   ├── method-steps.ts
│   ├── navigation.ts
│   ├── practice-areas.ts
│   └── professionals.ts
├── lib/
│   └── utils.ts
└── types/
    └── content.ts
```

## Componentes planejados

- Layout: `Header`, `MobileMenu`, `Footer`, `SkipLink`.
- UI: `Container`, `ButtonLink`, `SectionHeading`, `Eyebrow`, `TextLink`, `Divider`, `Accordion`, `ContactLink`.
- Visuais: `BrandMark`, `HeroVisual`, `ArchitectureFrame`, `ProfessionalPortrait`, `EditorialImage`.
- Seções: `HeroSection`, `PrinciplesSection`, `OfficeSection`, `PracticeAreasSection`, `MethodSection`, `EditorialStatement`, `ProfessionalsSection`, `InsightsSection`, `FaqSection`, `ContactSection`.
- Movimento: `Reveal`, `StaggerGroup`.

Não criar componentes sem utilização real.

## Interatividade

Client Components são permitidos somente para menu mobile, comportamento de rolagem do Header, animações e accordion customizado, se realmente necessário. O FAQ deve preferir `<details>` e `<summary>` para evitar JavaScript. Não utilizar formulário nesta versão.

## Acessibilidade

- HTML semântico;
- um único `h1` e um único `main`;
- Header e Footer fora do `main`;
- skip link;
- headings coerentes;
- foco visível e navegação por teclado;
- menu mobile acessível;
- contraste adequado e áreas clicáveis confortáveis;
- suporte a movimento reduzido;
- textos alternativos adequados;
- ícones decorativos com `aria-hidden`;
- não depender apenas de cor;
- links compreensíveis fora do contexto;
- IDs correspondentes aos links de navegação.

## SEO

Preparar `lang="pt-BR"`, metadata, title, description, Open Graph, Twitter Card, favicon, robots e imagem social. Usar dados estruturados somente com informações verificáveis.

Não inventar domínio. Enquanto não houver domínio, manter `siteUrl: null` e não configurar canonical ou sitemap com URL falsa.

## Validação obrigatória

Após cada etapa relevante, executar:

```bash
npm run lint
npx tsc --noEmit
git diff --check
npm run build
```

Antes de afirmar aprovação visual, testar no navegador ou informar claramente que a inspeção visual não foi possível. Revisar nos tamanhos `320px`, `375px`, `768px`, `1024px`, `1440px` e `1920px`.

## Git

- Não executar `git reset --hard`.
- Não descartar alterações existentes.
- Não fazer commit ou push sem solicitação.
- Não alterar o remote.
- Manter mudanças limitadas à tarefa.
- Informar todos os arquivos criados e modificados.
