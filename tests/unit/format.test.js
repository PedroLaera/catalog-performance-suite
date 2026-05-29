import { describe, expect, it } from 'vitest';
import { formatPrice, formatDate } from '../../src/utils/format.js';

describe('formatPrice', () => {
  it('formata valor em BRL', () => {
    expect(formatPrice(99.9)).toMatch(/R\$\s?99,90/);
  });
});

describe('formatDate', () => {
  it('formata data ISO em pt-BR', () => {
    expect(formatDate('2024-06-15T12:00:00.000Z')).toBeTruthy();
  });
});
