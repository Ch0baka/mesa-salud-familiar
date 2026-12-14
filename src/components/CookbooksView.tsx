import React from 'react';
import { COOKBOOKS } from '../data/cookbooks';
import { RECIPES } from '../data/recipes';
import { CATEGORIES } from '../data/organizers';
import { IconArrowRight, IconClock, IconNotebook } from '../icons';
import { RecipeArtwork } from './RecipeArtwork';

interface CookbooksViewProps {
  activeChapterId: string;
  onSelectCookbook: (cookbookId: string) => void;
  onOpenRecipe: (recipeId: string) => void;
}

export const CookbooksView: React.FC<CookbooksViewProps> = ({
  activeChapterId,
  onSelectCookbook,
  onOpenRecipe,
}) => {
  const visibleCookbooks =
    activeChapterId === 'todos-recetarios'
      ? COOKBOOKS
      : COOKBOOKS.filter((c) => c.id === activeChapterId);

  return (
    <div>
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconNotebook size={14} stroke={2} aria-hidden="true" />
          <span>Colecciones Curadas · Estilo Mealie Cookbooks</span>
        </span>
        <h1 className="editorial-title">Recetarios Familiares por Momento y Ocasión</h1>
        <p className="editorial-lead">
          Agrupaciones temáticas pensadas para elegir rápidamente qué cocinar según el momento
          del día, manteniendo la tranquilidad de que cada plato respeta las pautas de casa.
        </p>

        <div className="filter-chip-row" style={{ marginTop: '1.15rem' }}>
          <button
            type="button"
            className={`chip-btn ${activeChapterId === 'todos-recetarios' ? 'active' : ''}`}
            onClick={() => onSelectCookbook('todos-recetarios')}
          >
            Todos los recetarios ({COOKBOOKS.length})
          </button>
          {COOKBOOKS.map((cb) => (
            <button
              key={cb.id}
              type="button"
              className={`chip-btn ${activeChapterId === cb.id ? 'active' : ''}`}
              onClick={() => onSelectCookbook(cb.id)}
            >
              {cb.title}
            </button>
          ))}
        </div>
      </section>

      {visibleCookbooks.map((cookbook) => {
        const cookbookRecipes = cookbook.recipeIds
          .map((id) => RECIPES.find((r) => r.id === id))
          .filter((r): r is NonNullable<typeof r> => Boolean(r));

        return (
          <section
            key={cookbook.id}
            id={`recetario-${cookbook.id}`}
            className="guide-section-block"
          >
            <div className="table-section-toolbar">
              <div>
                <span className="meal-moment-tag">{cookbook.occasion}</span>
                <h2 style={{ margin: '0.2rem 0 0.25rem' }}>{cookbook.title}</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {cookbook.description}
                </p>
              </div>
              <span className="module-badge">{cookbookRecipes.length} recetas</span>
            </div>

            <div className="recipes-grid" style={{ marginTop: '1.1rem' }}>
              {cookbookRecipes.map((recipe) => {
                const cat = CATEGORIES.find((c) => c.id === recipe.categoryId);
                return (
                  <button
                    key={recipe.id}
                    type="button"
                    className="recipe-card"
                    onClick={() => onOpenRecipe(recipe.id)}
                  >
                    <div className="recipe-card-visual">
                      <span className="recipe-card-category-pill">
                        {cat?.name.split(' ')[0] ?? 'Receta'}
                      </span>
                      <span className="recipe-card-time-pill">
                        <IconClock size={12} stroke={2} aria-hidden="true" />
                        <span>{recipe.prepMinutes + recipe.cookMinutes} min</span>
                      </span>
                      <RecipeArtwork variant={recipe.illustration} size={98} />
                    </div>
                    <div className="recipe-card-body">
                      <h3 className="recipe-card-title">{recipe.title}</h3>
                      <p className="recipe-card-desc">{recipe.subtitle}</p>
                      <span className="module-card-cta" style={{ marginTop: 'auto' }}>
                        <span>Ver ingredientes y pasos</span>
                        <IconArrowRight size={14} stroke={2} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
