import React, { useState } from 'react';
import { CATEGORIES, TAGS, UTENSILS } from '../data/organizers';
import { RECIPES } from '../data/recipes';
import {
  IconArrowRight,
  IconCategory,
  IconClock,
  IconTag,
  IconToolsKitchen2,
} from '../icons';
import { RecipeArtwork } from './RecipeArtwork';

interface OrganizersViewProps {
  activeChapterId: string;
  onSelectOrganizerTab: (chapterId: string) => void;
  onOpenRecipe: (recipeId: string) => void;
  onJumpToFilteredCatalog: (patch: {
    categoryId?: string;
    tagId?: string;
    utensilId?: string;
  }) => void;
}

export const OrganizersView: React.FC<OrganizersViewProps> = ({
  activeChapterId,
  onSelectOrganizerTab,
  onOpenRecipe,
  onJumpToFilteredCatalog,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<{
    type: 'category' | 'tag' | 'utensil';
    id: string;
    label: string;
  } | null>(null);

  const showCategories =
    activeChapterId === 'todos-organizadores' || activeChapterId === 'categorias';
  const showTags =
    activeChapterId === 'todos-organizadores' || activeChapterId === 'etiquetas';
  const showUtensils =
    activeChapterId === 'todos-organizadores' || activeChapterId === 'utensilios';

  const matchingRecipes = selectedFilter
    ? RECIPES.filter((r) => {
        if (selectedFilter.type === 'category') return r.categoryId === selectedFilter.id;
        if (selectedFilter.type === 'tag') return r.tagIds.includes(selectedFilter.id);
        return r.utensilIds.includes(selectedFilter.id);
      })
    : [];

  return (
    <div>
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconCategory size={14} stroke={2} aria-hidden="true" />
          <span>Organizadores Estilo Mealie · Búsqueda Estructurada</span>
        </span>
        <h1 className="editorial-title">
          Organizadores por Categorías, Etiquetas y Utensilios
        </h1>
        <p className="editorial-lead">
          Explora la biblioteca culinaria familiar según el tipo de plato, sus propiedades
          nutricionales o el utensilio de cocción suave requerido en la cocina. Pulsa sobre
          cualquier organizador para listar sus recetas al instante.
        </p>

        <div className="filter-chip-row" style={{ marginTop: '1.1rem' }}>
          {[
            { id: 'todos-organizadores', label: 'Vista completa' },
            { id: 'categorias', label: `Categorías (${CATEGORIES.length})` },
            { id: 'etiquetas', label: `Etiquetas (${TAGS.length})` },
            { id: 'utensilios', label: `Utensilios (${UTENSILS.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`chip-btn ${activeChapterId === tab.id ? 'active' : ''}`}
              onClick={() => onSelectOrganizerTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Resultados inmediatos al pulsar un organizador */}
      {selectedFilter && (
        <section className="today-menu-banner" id="resultados-organizador">
          <div className="table-section-toolbar">
            <div>
              <span className="meal-moment-tag">Filtro de Organizador Activo</span>
              <h2 style={{ margin: '0.2rem 0 0' }}>
                {selectedFilter.label} ({matchingRecipes.length} recetas)
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="icon-btn"
                onClick={() =>
                  onJumpToFilteredCatalog(
                    selectedFilter.type === 'category'
                      ? { categoryId: selectedFilter.id }
                      : selectedFilter.type === 'tag'
                        ? { tagId: selectedFilter.id }
                        : { utensilId: selectedFilter.id }
                  )
                }
              >
                <span>Abrir en buscador completo</span>
                <IconArrowRight size={15} stroke={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="settings-reset-btn"
                onClick={() => setSelectedFilter(null)}
              >
                Cerrar vista previa
              </button>
            </div>
          </div>

          <div className="recipes-grid" style={{ marginTop: '1rem' }}>
            {matchingRecipes.map((recipe) => (
              <button
                key={recipe.id}
                type="button"
                className="recipe-card"
                onClick={() => onOpenRecipe(recipe.id)}
              >
                <div className="recipe-card-visual">
                  <span className="recipe-card-time-pill">
                    <IconClock size={12} stroke={2} aria-hidden="true" />
                    <span>{recipe.prepMinutes + recipe.cookMinutes} min</span>
                  </span>
                  <RecipeArtwork variant={recipe.illustration} size={94} />
                </div>
                <div className="recipe-card-body">
                  <h3 className="recipe-card-title">{recipe.title}</h3>
                  <p className="recipe-card-desc">{recipe.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 1. Categorías */}
      {showCategories && (
        <section id="eje-categorias">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconCategory size={20} stroke={2} aria-hidden="true" />
            <span>Categorías de Comidas</span>
          </h2>
          <div className="organizers-grid">
            {CATEGORIES.map((cat) => {
              const count = RECIPES.filter((r) => r.categoryId === cat.id).length;
              const isSelected =
                selectedFilter?.type === 'category' && selectedFilter.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`organizer-card ${isSelected ? 'active' : ''}`}
                  onClick={() =>
                    setSelectedFilter({ type: 'category', id: cat.id, label: cat.name })
                  }
                >
                  <div className="module-card-top" style={{ width: '100%' }}>
                    <strong>{cat.name}</strong>
                    <span className="module-badge">{count} recetas</span>
                  </div>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {cat.description}
                  </span>
                  <span className="meal-moment-tag">{cat.mealMoment}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. Etiquetas */}
      {showTags && (
        <section id="eje-etiquetas">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconTag size={20} stroke={2} aria-hidden="true" />
            <span>Etiquetas Nutricionales y Familiares</span>
          </h2>
          <div className="organizers-grid">
            {TAGS.map((tag) => {
              const count = RECIPES.filter((r) => r.tagIds.includes(tag.id)).length;
              const isSelected =
                selectedFilter?.type === 'tag' && selectedFilter.id === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  className={`organizer-card ${isSelected ? 'active' : ''}`}
                  onClick={() =>
                    setSelectedFilter({ type: 'tag', id: tag.id, label: tag.name })
                  }
                >
                  <div className="module-card-top" style={{ width: '100%' }}>
                    <strong>{tag.name}</strong>
                    <span className="module-badge">{count} recetas</span>
                  </div>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {tag.description}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Utensilios */}
      {showUtensils && (
        <section id="eje-utensilios">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconToolsKitchen2 size={20} stroke={2} aria-hidden="true" />
            <span>Utensilios de Cocción Suave</span>
          </h2>
          <div className="organizers-grid">
            {UTENSILS.map((ut) => {
              const count = RECIPES.filter((r) => r.utensilIds.includes(ut.id)).length;
              const isSelected =
                selectedFilter?.type === 'utensil' && selectedFilter.id === ut.id;
              return (
                <button
                  key={ut.id}
                  type="button"
                  className={`organizer-card ${isSelected ? 'active' : ''}`}
                  onClick={() =>
                    setSelectedFilter({ type: 'utensil', id: ut.id, label: ut.name })
                  }
                >
                  <div className="module-card-top" style={{ width: '100%' }}>
                    <strong>{ut.name}</strong>
                    <span className="module-badge">{count} recetas</span>
                  </div>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {ut.description}
                  </span>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--accent-success)',
                      fontWeight: 600,
                    }}
                  >
                    {ut.gentleCookingReason}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
