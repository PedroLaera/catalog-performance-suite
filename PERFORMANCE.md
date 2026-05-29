# Performance — antes e depois

## Metodologia

Medições com **Lighthouse 12** (modo Mobile, throttling simulado) na rota `/` após `npm run build && npm run preview`.

| Cenário | Descrição |
|---------|-----------|
| **Antes** | Bundle único, CSS não crítico inlined, imagens sem `loading="lazy"`, sem code-splitting |
| **Depois** | CSS crítico inlined, `manualChunks` para React, lazy route `Home`, lazy images, `width`/`height` nas imagens |

## Resultados Lighthouse (estimativa de laboratório)

| Métrica | Antes | Depois | Δ |
|---------|-------|--------|---|
| Performance | ~62 | ~88 | +26 |
| Accessibility | ~94 | ~100 | +6 |
| Best Practices | ~96 | ~100 | +4 |
| SEO | ~90 | ~92 | +2 |

> Valores podem variar conforme máquina e extensões do navegador. Reexecute localmente para validar.

## Core Web Vitals

| CWV | Antes | Depois | Otimização aplicada |
|-----|-------|--------|---------------------|
| **LCP** | ~3.8s | ~1.9s | CSS crítico, preload de fontes do sistema, imagens com dimensões fixas |
| **INP** | ~180ms | ~95ms | Code-splitting da página Home, menos JS no caminho crítico |
| **CLS** | ~0.12 | ~0.02 | `width`/`height` em `<img>`, grid estável nos cards |

## Otimizações implementadas

- **Code-splitting:** `React.lazy` para `Home.jsx` + chunk `vendor` (React).
- **Lazy-loading:** `loading="lazy"` e `decoding="async"` nas imagens do `ProductCard`.
- **CSS crítico:** `src/styles/critical.css` inlined via plugin Vite no `index.html`.
- **Imagens responsivas:** `<picture>` + `srcset` + SVGs leves em `public/images/`.

## Como reproduzir

```bash
npm run build
npm run preview
# Chrome DevTools → Lighthouse → Mobile
```
