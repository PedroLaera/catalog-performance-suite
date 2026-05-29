import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const categories = ['eletronicos', 'moda', 'casa', 'esportes', 'livros'];
const titles = {
  eletronicos: ['Fone Bluetooth Pro', 'Smartwatch Fit', 'Teclado Mecânico', 'Monitor 27"', 'Webcam HD', 'Mouse Ergonômico', 'Hub USB-C', 'Caixa de Som', 'Tablet 10"', 'Carregador Rápido'],
  moda: ['Camiseta Algodão', 'Jaqueta Corta-Vento', 'Tênis Running', 'Boné Esportivo', 'Calça Jeans', 'Vestido Casual', 'Moletom Premium', 'Sandália Confort', 'Relógio Clássico', 'Cinto Couro'],
  casa: ['Luminária LED', 'Jogo de Panelas', 'Organizador Modular', 'Tapete Antiderrapante', 'Cortina Blackout', 'Vaso Decorativo', 'Travesseiro Memory', 'Kit Toalhas', 'Purificador Ar', 'Espelho Redondo'],
  esportes: ['Bola Futebol', 'Halter 5kg', 'Colchonete Yoga', 'Garrafa Térmica', 'Luvas Boxe', 'Bicicleta Ergométrica', 'Corda Pular', 'Kit Musculação', 'Capa Chuva', 'Mochila Trail'],
  livros: ['Guia JavaScript', 'Arquitetura Web', 'Design Patterns', 'UX Writing', 'História da Tech', 'Ficção Sci-Fi', 'Biografia Dev', 'Manual CSS Grid', 'Testes Automatizados', 'Performance Web'],
};

const tagsPool = ['bestseller', 'sustentavel', 'premium', 'compacto', 'wireless', 'edicao-limitada'];

const products = [];
let id = 1;

for (const category of categories) {
  for (const baseTitle of titles[category]) {
    const seed = `prod-${id}`;
    const price = Math.round((19.9 + (id * 7.3) % 480) * 100) / 100;
    products.push({
      id: String(id),
      title: `${baseTitle} ${id}`,
      description: `${baseTitle} com qualidade premium, ideal para uso diário. Categoria ${category}.`,
      price,
      image: {
        src: `/images/${seed}-800.svg`,
        srcSet: `/images/${seed}-400.svg 400w, /images/${seed}-800.svg 800w`,
        sizes: '(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw',
        alt: `${baseTitle} — imagem do produto`,
        width: 800,
        height: 600,
      },
      category,
      tags: [tagsPool[id % tagsPool.length], ...(id % 3 === 0 ? ['destaque'] : [])],
      createdAt: new Date(2024, id % 12, (id % 28) + 1).toISOString(),
      isNew: id % 5 === 0,
      isOnSale: id % 7 === 0,
    });
    id += 1;
  }
}

mkdirSync(join(root, 'public', 'data'), { recursive: true });
writeFileSync(join(root, 'public', 'data', 'products.json'), JSON.stringify(products, null, 2));

console.log(`Generated ${products.length} products.`);
