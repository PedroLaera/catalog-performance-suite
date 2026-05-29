import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '../../src/pages/Home.jsx';

vi.mock('../../src/services/productsApi.js', () => ({
  getProducts: vi.fn(),
}));

import { getProducts } from '../../src/services/productsApi.js';

const mockResponse = {
  items: [
    {
      id: '1',
      title: 'Produto Teste',
      description: 'Descrição',
      price: 120,
      image: {
        src: '/images/prod-1-800.svg',
        srcSet: '/images/prod-1-400.svg 400w, /images/prod-1-800.svg 800w',
        sizes: '33vw',
        alt: 'Produto teste',
        width: 800,
        height: 600,
      },
      category: 'moda',
      isNew: true,
      isOnSale: false,
    },
  ],
  total: 1,
  totalPages: 1,
  page: 1,
  categories: ['moda', 'casa'],
};

describe('Catálogo — integração', () => {
  beforeEach(() => {
    vi.mocked(getProducts).mockResolvedValue(mockResponse);
  });

  it('carrega e exibe produtos após busca na API', async () => {
    render(<Home />);
    expect(screen.getByText(/Carregando produtos/)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Produto Teste' })).toBeInTheDocument();
    });
    expect(screen.getByText(/1 produto\(s\)/)).toBeInTheDocument();
  });

  it('aplica filtros ao submeter formulário', async () => {
    const user = userEvent.setup();
    render(<Home />);
    await waitFor(() => screen.getByRole('heading', { name: 'Produto Teste' }));

    await user.type(screen.getByLabelText('Buscar produtos'), 'bluetooth');
    await user.click(screen.getByRole('button', { name: 'Aplicar filtros' }));

    await waitFor(() => {
      expect(getProducts).toHaveBeenCalledWith(
        expect.objectContaining({ q: 'bluetooth', page: 1, limit: 12 }),
      );
    });
  });
});
