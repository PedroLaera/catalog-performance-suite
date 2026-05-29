<div align="center">

# Catalog Performance Suite

**Catálogo de produtos** pensado para **performance**, **acessibilidade** e **qualidade de software** — módulo *Qualidade e Observabilidade*.

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)](https://storybook.js.org/)

[Começar](#-início-rápido) · [Arquitetura](./ARCHITECTURE.md) · [Performance](./PERFORMANCE.md) · [Checklist](#-checklist-de-entrega)

</div>

---

## Sobre o projeto

Aplicação **SPA** (Vite + React) que simula um e-commerce com:

- **50 produtos** em `public/data/products.json` (imagens SVG otimizadas em `public/images/`)
- **API fake** com `fetch` e delay de rede (~350 ms)
- **Filtros acessíveis**: busca, categoria e faixa de preço
- **Paginação** (12 itens por página)
- **Otimizações**: CSS crítico inlined, code-splitting, lazy-loading de imagens, `srcset` / `<picture>`

> Documentação técnica da decisão arquitetural: [ARCHITECTURE.md](./ARCHITECTURE.md)  
> Métricas Lighthouse e Core Web Vitals: [PERFORMANCE.md](./PERFORMANCE.md)

---

## Início rápido

### Pré-requisitos

| Ferramenta | Versão mínima |
|------------|---------------|
| [Node.js](https://nodejs.org/) | 18+ |
| npm | 9+ |

### Instalação

```bash
git clone https://github.com/PedroLaera/catalog-performance-suite.git
cd catalog-performance-suite
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abra **http://localhost:5173** — o catálogo carrega produtos, exibe skeleton de loading e libera filtros após a resposta simulada da API.

### Build de produção

```bash
npm run build
npm run preview
```

Preview em **http://localhost:4173** (usado também pelos testes E2E).

---

## Fluxo da aplicação

```mermaid
flowchart TB
  subgraph UI
    A[App.jsx] --> B[Home.jsx]
    B --> C[ProductFilters]
    B --> D[ProductList]
    D --> E[ProductCard]
    B --> F[Pagination]
  end
  subgraph Dados
    G[(products.json)] --> H[productsApi.js]
    H --> B
  end
  C -->|filtros + página| H
```

1. **`Home`** dispara `getProducts({ page, limit, ...filters })`.
2. **`productsApi`** aplica delay, lê o JSON, filtra e pagina no cliente.
3. **`ProductFilters`** envia categoria, preço e busca; **Escape** limpa os campos.
4. **`ProductList`** renderiza cards; **`Pagination`** altera a página e move o foco para `#catalog-content`.

---

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (HMR) |
| `npm run build` | Build estático em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm test` | Testes unitários + integração (Vitest) |
| `npm run test:watch` | Vitest em modo watch |
| `npm run test:coverage` | Cobertura de código |
| `npm run test:e2e` | E2E com Playwright + **axe-core** |
| `npm run storybook` | Storybook na porta 6006 |
| `npm run build-storybook` | Build estático do Storybook |
| `npm run generate:data` | Regenera JSON e imagens dos produtos |

### Regenerar catálogo

Se precisar recriar os 50 produtos e placeholders:

```bash
npm run generate:data
```

---

## Estrutura do repositório

```
catalog-performance-suite/
├── public/
│   ├── data/products.json      # 50 produtos simulados
│   ├── images/                 # SVGs responsivos (400w / 800w)
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx     # Card acessível + picture/srcset
│   │   ├── ProductCard.stories.jsx
│   │   ├── ProductFilters.jsx
│   │   ├── ProductList.jsx
│   │   └── Pagination.jsx
│   ├── pages/Home.jsx
│   ├── services/productsApi.js
│   ├── styles/critical.css     # Inlined no index.html
│   ├── styles/main.css
│   └── utils/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/                    # Playwright + axe
├── .storybook/
├── ARCHITECTURE.md
├── PERFORMANCE.md
└── README.md
```

---

## Testes

### Unitários e integração

```bash
npm test
```

| Arquivo | O que valida |
|---------|----------------|
| `tests/unit/format.test.js` | Formatação de preço e data |
| `tests/unit/productsApi.test.js` | Filtros e paginação |
| `tests/unit/ProductCard.test.jsx` | Acessibilidade do card (roles, labels, badges) |
| `tests/integration/catalog.test.jsx` | Fluxo Home + filtros (mock da API) |

### End-to-end (primeira execução)

```bash
npx playwright install chromium
npm run test:e2e
```

Cenários: listagem, filtro por categoria, paginação e **auditoria axe** sem violações.

---

## Storybook

Visualize variações do `ProductCard` (default, novo, promoção, título longo):

```bash
npm run storybook
```

Acesse **http://localhost:6006** — addon **a11y** habilitado.

---

## Acessibilidade

- Skip link para `#main-content`
- Labels em todos os filtros; `fieldset` / `legend`
- Região `aria-live` para anunciar resultados
- Paginação com `aria-current="page"`
- Imagens com `alt`, `loading="lazy"` e dimensões fixas (reduz CLS)
- Navegação por teclado e `:focus-visible` nos controles

---

## Performance

| Técnica | Onde |
|---------|------|
| CSS crítico inlined | `vite.config.js` + `src/styles/critical.css` |
| Code-splitting | `React.lazy(Home)` + chunk `vendor` |
| Lazy images | `ProductCard.jsx` |
| Imagens responsivas | `<picture>` + `srcset` |

Detalhes e scores antes/depois: [PERFORMANCE.md](./PERFORMANCE.md).

---

## Checklist de entrega

- [x] `ARCHITECTURE.md` com escolha SPA, 3 motivos, trade-offs e migração
- [x] Catálogo paginado com **50+** produtos simulados
- [x] `ProductCard` acessível + testes unitários + Storybook
- [x] Filtros (categoria, preço, busca) com labels e teclado
- [x] Layout mobile-first (CSS Grid/Flex) + `srcset` / `picture`
- [x] Code-splitting, lazy-loading, CSS crítico
- [x] Vitest + RTL + Playwright + axe-core
- [x] `PERFORMANCE.md` com métricas documentadas
- [x] README com instruções de execução

---

## Status da verificação local

Última execução bem-sucedida:

| Etapa | Resultado |
|-------|-----------|
| `npm run build` | OK |
| `npm test` (11 testes) | OK |
| `npm run test:e2e` (4 testes + axe) | OK |

---

## Autor

**Pedro Laera** — repositório: [github.com/PedroLaera/catalog-performance-suite](https://github.com/PedroLaera/catalog-performance-suite)

---

<div align="center">
  <sub>Faculdade · Módulo 9 · Qualidade e Observabilidade</sub>
</div>
