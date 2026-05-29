import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, loading }) {
  if (loading) {
    return (
      <p className="catalog-status" role="status" aria-live="polite">
        Carregando produtos…
      </p>
    );
  }

  if (!products.length) {
    return (
      <p className="catalog-status" role="status">
        Nenhum produto encontrado com os filtros selecionados.
      </p>
    );
  }

  return (
    <ul className="product-grid" aria-label="Lista de produtos">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
