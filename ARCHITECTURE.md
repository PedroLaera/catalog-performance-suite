# Arquitetura — Catalog Performance Suite

## Resumo da escolha

Escolhemos **SPA com Vite + React** para o catálogo de produtos. O conteúdo é servido via JSON local com API simulada (`fetch` + delay). Filtros, busca e paginação executam no cliente com componentes acessíveis e testáveis.

## Motivos técnicos

### 1. Interatividade do catálogo

O exercício exige filtros por categoria, faixa de preço e busca em tempo quase real. Em SPA, o estado da UI e a filtragem ficam no cliente sem rebuild a cada interação, reduzindo latência percebida após o carregamento inicial.

### 2. Simplicidade operacional e DX

Vite oferece HMR rápido, build estático e integração nativa com Vitest e Storybook. O deploy pode ser feito em qualquer host de arquivos estáticos, sem servidor Node em produção.

### 3. Ecossistema de qualidade

Vitest, React Testing Library, Playwright e axe-core cobrem testes unitários, integração e E2E com checagem de acessibilidade — requisitos centrais do módulo de Qualidade e Observabilidade.

## Trade-offs

| Ganho | Perda |
|-------|-------|
| UX fluida nos filtros | SEO inicial inferior a SSG |
| Deploy estático simples | First paint depende do bundle JS |
| Testes e Storybook maduros | Conteúdo não indexável sem SSR/SSG |
| Menor complexidade de build | Catálogos muito grandes podem exigir API paginada no servidor |

## Plano de migração

1. Extrair `productsApi`, tipos de produto e utilitários para pacote compartilhado (`packages/catalog-core`).
2. Migrar a rota `/` para SSG (Astro/Next) gerando HTML da primeira página e hidratar filtros como ilha React.
3. Medir Core Web Vitals em produção, introduzir ISR ou CDN para dados dinâmicos e ajustar caching.
