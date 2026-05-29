import { formatPrice } from '../utils/format.js';

export default function ProductCard({ product }) {
  const { title, description, price, image, category, isNew, isOnSale } = product;
  const priceLabel = isOnSale
    ? `Preço promocional: ${formatPrice(price)}`
    : `Preço: ${formatPrice(price)}`;

  return (
    <article className="product-card" aria-labelledby={`product-title-${product.id}`}>
      <div className="product-card__media">
        <picture>
          <source media="(max-width: 600px)" srcSet={image.srcSet.split(',')[0].trim()} />
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.sizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="badge badge--category">{category}</span>
          {isNew && (
            <span className="badge badge--new" aria-label="Produto novo">
              Novo
            </span>
          )}
          {isOnSale && (
            <span className="badge badge--sale" aria-label="Produto em promoção">
              Promoção
            </span>
          )}
        </div>
        <h2 id={`product-title-${product.id}`} className="product-card__title">
          {title}
        </h2>
        <p className="product-card__description">{description}</p>
        <p
          className={`product-card__price${isOnSale ? ' product-card__price--sale' : ''}`}
          aria-label={priceLabel}
        >
          {formatPrice(price)}
        </p>
        <a
          className="product-card__link"
          href={`#produto-${product.id}`}
          aria-label={`Ver detalhes de ${title}`}
        >
          Ver detalhes
        </a>
      </div>
    </article>
  );
}
