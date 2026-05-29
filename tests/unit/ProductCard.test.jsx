import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductCard from '../../src/components/ProductCard.jsx';

const baseProduct = {
  id: '1',
  title: 'Fone Bluetooth Pro 1',
  description: 'Fone com qualidade premium.',
  price: 99.9,
  image: {
    src: '/images/prod-1-800.svg',
    srcSet: '/images/prod-1-400.svg 400w, /images/prod-1-800.svg 800w',
    sizes: '(max-width: 600px) 100vw, 33vw',
    alt: 'Fone Bluetooth Pro — imagem do produto',
    width: 800,
    height: 600,
  },
  category: 'eletronicos',
  isNew: true,
  isOnSale: false,
};

describe('ProductCard', () => {
  it('renderiza título, preço e link acessível', () => {
    render(<ProductCard product={baseProduct} />);
    expect(screen.getByRole('heading', { name: baseProduct.title })).toBeInTheDocument();
    expect(screen.getByLabelText(/Preço:/)).toHaveTextContent('R$');
    expect(screen.getByRole('link', { name: /Ver detalhes de/ })).toBeInTheDocument();
  });

  it('exibe badge de produto novo', () => {
    render(<ProductCard product={baseProduct} />);
    expect(screen.getByLabelText('Produto novo')).toBeInTheDocument();
  });

  it('exibe badge e preço promocional quando em promoção', () => {
    render(<ProductCard product={{ ...baseProduct, isNew: false, isOnSale: true }} />);
    expect(screen.getByLabelText('Produto em promoção')).toBeInTheDocument();
    expect(screen.getByLabelText(/Preço promocional/)).toBeInTheDocument();
  });

  it('inclui alt descritivo na imagem', () => {
    render(<ProductCard product={baseProduct} />);
    expect(screen.getByRole('img', { name: baseProduct.image.alt })).toHaveAttribute('loading', 'lazy');
  });
});
