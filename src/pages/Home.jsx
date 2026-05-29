import { useCallback, useEffect, useState } from 'react';
import ProductFilters from '../components/ProductFilters.jsx';
import ProductList from '../components/ProductList.jsx';
import Pagination from '../components/Pagination.jsx';
import { getProducts } from '../services/productsApi.js';
import { announceLiveRegion } from '../utils/accessibility.js';

const PAGE_SIZE = 12;

export default function Home() {
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1, categories: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getProducts({ ...filters, page, limit: PAGE_SIZE });
      setData(result);
      announceLiveRegion(
        `${result.total} produto(s) encontrado(s). Página ${result.page} de ${result.totalPages}.`,
      );
    } catch (err) {
      setError(err.message);
      announceLiveRegion('Erro ao carregar o catálogo.');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  function handleApply(newFilters) {
    setFilters(newFilters);
    setPage(1);
  }

  function handleReset() {
    setFilters({});
    setPage(1);
  }

  function handlePageChange(nextPage) {
    setPage(nextPage);
    document.getElementById('catalog-content')?.focus();
  }

  return (
    <div className="catalog-layout">
      <ProductFilters
        categories={data.categories}
        onApply={handleApply}
        onReset={handleReset}
      />
      <section aria-labelledby="catalog-results-heading">
        <h2 id="catalog-results-heading" className="sr-only">
          Resultados do catálogo
        </h2>
        <p className="results-summary" aria-live="polite">
          {loading
            ? 'Buscando produtos…'
            : `${data.total} produto(s) — página ${data.page} de ${data.totalPages}`}
        </p>
        {error ? (
          <p className="catalog-status catalog-status--error" role="alert">
            {error}
          </p>
        ) : (
          <>
            <div id="catalog-content" tabIndex={-1}>
              <ProductList products={data.items} loading={loading} />
            </div>
            <Pagination page={data.page} totalPages={data.totalPages} onPageChange={handlePageChange} />
          </>
        )}
      </section>
    </div>
  );
}
