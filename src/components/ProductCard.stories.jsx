import ProductCard from './ProductCard.jsx';

const baseProduct = {
  id: '1',
  title: 'Fone Bluetooth Pro 1',
  description: 'Fone com qualidade premium, ideal para uso diário.',
  price: 199.9,
  image: {
    src: '/images/prod-1-800.svg',
    srcSet: '/images/prod-1-400.svg 400w, /images/prod-1-800.svg 800w',
    sizes: '(max-width: 600px) 100vw, 33vw',
    alt: 'Fone Bluetooth Pro — imagem do produto',
    width: 800,
    height: 600,
  },
  category: 'eletronicos',
  isNew: false,
  isOnSale: false,
};

export default {
  title: 'Components/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export const Default = {
  args: { product: baseProduct },
};

export const Novo = {
  args: { product: { ...baseProduct, isNew: true } },
};

export const Promocao = {
  args: { product: { ...baseProduct, isOnSale: true, price: 149.9 } },
};

export const NovoEPromocao = {
  args: { product: { ...baseProduct, isNew: true, isOnSale: true, price: 89.9 } },
};

export const TituloLongo = {
  args: {
    product: {
      ...baseProduct,
      title: 'Monitor UltraWide 34 polegadas Curvo com HDR e taxa 165Hz Edição 1',
    },
  },
};
