import { describe, expect, it } from 'vitest';
import { filterProducts, paginateProducts } from '../../src/services/productsApi.js';

const sample = [
  { id: '1', title: 'A', category: 'moda', price: 50, description: 'x', tags: ['a'] },
  { id: '2', title: 'B', category: 'casa', price: 150, description: 'y', tags: ['b'] },
  { id: '3', title: 'Casa decor', category: 'casa', price: 80, description: 'z', tags: ['c'] },
];

describe('filterProducts', () => {
  it('filtra por categoria e busca', () => {
    const result = filterProducts(sample, { category: 'casa', q: 'decor' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('filtra por faixa de preço', () => {
    const result = filterProducts(sample, { minPrice: 60, maxPrice: 100 });
    expect(result.map((p) => p.id)).toEqual(['3']);
  });
});

describe('paginateProducts', () => {
  it('retorna página correta e metadados', () => {
    const { items, total, totalPages, page } = paginateProducts(sample, 2, 2);
    expect(total).toBe(3);
    expect(totalPages).toBe(2);
    expect(page).toBe(2);
    expect(items).toHaveLength(1);
  });
});
