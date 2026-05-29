import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home.jsx'));

export default function App() {
  return (
    <>
      <header className="catalog-header">
        <h1>Catálogo de Produtos</h1>
        <p>Performance, acessibilidade e qualidade</p>
      </header>
      <main id="main-content" className="catalog-main">
        <Suspense
          fallback={
            <p className="catalog-status" role="status">
              Carregando catálogo…
            </p>
          }
        >
          <Home />
        </Suspense>
      </main>
      <div id="catalog-live-region" className="sr-only" aria-live="polite" aria-atomic="true" />
    </>
  );
}
