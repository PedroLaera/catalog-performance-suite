import { useId, useState } from 'react';
import { handleEscapeKey } from '../utils/accessibility.js';

const EMPTY_FILTERS = {
  category: '',
  minPrice: '',
  maxPrice: '',
  q: '',
};

export default function ProductFilters({ categories, onApply, onReset }) {
  const formId = useId();
  const [values, setValues] = useState(EMPTY_FILTERS);

  function updateField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onApply({
      category: values.category || undefined,
      minPrice: values.minPrice !== '' ? Number(values.minPrice) : undefined,
      maxPrice: values.maxPrice !== '' ? Number(values.maxPrice) : undefined,
      q: values.q || undefined,
    });
  }

  function handleReset() {
    setValues(EMPTY_FILTERS);
    onReset();
  }

  return (
    <aside className="filters-panel" aria-labelledby={`${formId}-heading`}>
      <h2 id={`${formId}-heading`} className="sr-only">
        Filtros do catálogo
      </h2>
      <form
        id={formId}
        onSubmit={handleSubmit}
        onKeyDown={(event) => handleEscapeKey(event, handleReset)}
        aria-describedby={`${formId}-hint`}
      >
        <p id={`${formId}-hint`} className="sr-only">
          Use Tab para navegar entre os campos. Pressione Escape para limpar os filtros.
        </p>

        <fieldset>
          <legend>Busca</legend>
          <label htmlFor={`${formId}-search`}>Buscar produtos</label>
          <input
            id={`${formId}-search`}
            name="q"
            type="search"
            value={values.q}
            onChange={(e) => updateField('q', e.target.value)}
            placeholder="Nome, descrição ou tag"
            autoComplete="off"
          />
        </fieldset>

        <fieldset>
          <legend>Categoria</legend>
          <label htmlFor={`${formId}-category`}>Filtrar por categoria</label>
          <select
            id={`${formId}-category`}
            name="category"
            value={values.category}
            onChange={(e) => updateField('category', e.target.value)}
          >
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset>
          <legend>Faixa de preço</legend>
          <div className="price-range">
            <div>
              <label htmlFor={`${formId}-min-price`}>Preço mínimo (R$)</label>
              <input
                id={`${formId}-min-price`}
                name="minPrice"
                type="number"
                min="0"
                step="0.01"
                value={values.minPrice}
                onChange={(e) => updateField('minPrice', e.target.value)}
              />
            </div>
            <div>
              <label htmlFor={`${formId}-max-price`}>Preço máximo (R$)</label>
              <input
                id={`${formId}-max-price`}
                name="maxPrice"
                type="number"
                min="0"
                step="0.01"
                value={values.maxPrice}
                onChange={(e) => updateField('maxPrice', e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <div className="filters-actions">
          <button type="submit">Aplicar filtros</button>
          <button type="button" onClick={handleReset}>
            Limpar filtros
          </button>
        </div>
      </form>
    </aside>
  );
}
