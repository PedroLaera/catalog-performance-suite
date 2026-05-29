const NETWORK_DELAY_MS = 350;
let cache = null;

async function simulateNetwork() {
  await new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS));
}

async function loadProducts() {
  if (cache) return cache;
  const response = await fetch('/data/products.json');
  if (!response.ok) {
    throw new Error('Falha ao carregar catálogo de produtos.');
  }
  cache = await response.json();
  return cache;
}

function matchesSearch(product, query) {
  if (!query) return true;
  const normalized = query.trim().toLowerCase();
  return (
    product.title.toLowerCase().includes(normalized) ||
    product.description.toLowerCase().includes(normalized) ||
    product.tags.some((tag) => tag.toLowerCase().includes(normalized))
  );
}

function matchesCategory(product, category) {
  return !category || product.category === category;
}

function matchesPrice(product, minPrice, maxPrice) {
  if (minPrice != null && product.price < minPrice) return false;
  if (maxPrice != null && product.price > maxPrice) return false;
  return true;
}

export function filterProducts(products, { category, minPrice, maxPrice, q } = {}) {
  return products.filter(
    (product) =>
      matchesCategory(product, category) &&
      matchesPrice(product, minPrice, maxPrice) &&
      matchesSearch(product, q),
  );
}

export function paginateProducts(products, page, limit) {
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;
  const items = products.slice(start, start + limit);

  return { items, total, totalPages, page: safePage };
}

export async function getProducts({ page = 1, limit = 12, category, minPrice, maxPrice, q } = {}) {
  await simulateNetwork();
  const all = await loadProducts();
  const filtered = filterProducts(all, { category, minPrice, maxPrice, q });
  const pagination = paginateProducts(filtered, page, limit);

  return {
    ...pagination,
    categories: [...new Set(all.map((p) => p.category))].sort(),
  };
}

export async function getProductById(id) {
  await simulateNetwork();
  const all = await loadProducts();
  return all.find((product) => product.id === id) ?? null;
}

export function clearProductsCache() {
  cache = null;
}
