import React, { useMemo, useState } from 'react';
import { Recipe, RecipeFilterState } from '../core/types';
import { CATEGORIES, TAGS, UTENSILS } from '../data/organizers';
import { COOKBOOKS } from '../data/cookbooks';
import { RECIPES } from '../data/recipes';
import { formatScaledAmount } from '../core/settings';
import {
  IconArrowLeft,
  IconCategory,
  IconCheck,
  IconChefHat,
  IconClock,
  IconFilter,
  IconHeart,
  IconMinus,
  IconNotebook,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconSparkles,
  IconTag,
  IconToolsKitchen2,
  IconUsers,
  IconX,
} from '../icons';
import { RecipeArtwork } from './RecipeArtwork';

interface RecipesViewProps {
  activeChapterId: string;
  filters: RecipeFilterState;
  onChangeFilters: React.Dispatch<React.SetStateAction<RecipeFilterState>>;
  onSelectRecipe: (recipeId: string) => void;
  onBackToCatalog: () => void;
  onOpenCookbook: (cookbookId: string) => void;
  showDigestiveNotes: boolean;
  checkedMap: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onClearChecksWithPrefix: (prefix: string) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  activeChapterId,
  filters,
  onChangeFilters,
  onSelectRecipe,
  onBackToCatalog,
  onOpenCookbook,
  showDigestiveNotes,
  checkedMap,
  onToggleCheck,
  onClearChecksWithPrefix,
}) => {
  const selectedRecipe = useMemo(
    () =>
      activeChapterId === 'explorar'
        ? null
        : RECIPES.find((r) => r.id === activeChapterId) ?? null,
    [activeChapterId]
  );

  // Estado local del escalador de porciones por receta
  const [servingsOverrides, setServingsOverrides] = useState<Record<string, number>>({});

  const filteredRecipes = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return RECIPES.filter((recipe) => {
      if (filters.categoryId && recipe.categoryId !== filters.categoryId) return false;
      if (filters.tagId && !recipe.tagIds.includes(filters.tagId)) return false;
      if (filters.utensilId && !recipe.utensilIds.includes(filters.utensilId)) return false;
      if (filters.cookbookId && !recipe.cookbookIds.includes(filters.cookbookId)) return false;
      if (
        filters.maxMinutes !== null &&
        recipe.prepMinutes + recipe.cookMinutes > filters.maxMinutes
      ) {
        return false;
      }
      if (!q) return true;
      const inTitle = recipe.title.toLowerCase().includes(q);
      const inDesc = recipe.description.toLowerCase().includes(q);
      const inIngredients = recipe.ingredients.some((ing) =>
        ing.name.toLowerCase().includes(q)
      );
      return inTitle || inDesc || inIngredients;
    });
  }, [filters]);

  const hasActiveFilters = Boolean(
    filters.query.trim() ||
      filters.categoryId ||
      filters.tagId ||
      filters.utensilId ||
      filters.cookbookId ||
      filters.maxMinutes !== null
  );

  const resetFilters = () =>
    onChangeFilters({
      query: '',
      categoryId: null,
      tagId: null,
      utensilId: null,
      cookbookId: null,
      maxMinutes: null,
    });

  if (selectedRecipe) {
    return (
      <RecipeDetail
        recipe={selectedRecipe}
        currentServings={servingsOverrides[selectedRecipe.id] ?? selectedRecipe.servings}
        onChangeServings={(next) =>
          setServingsOverrides((prev) => ({
            ...prev,
            [selectedRecipe.id]: Math.max(1, Math.min(12, next)),
          }))
        }
        onBackToCatalog={onBackToCatalog}
        onFilterByOrganizer={(patch) => {
          onChangeFilters({
            query: '',
            categoryId: patch.categoryId ?? null,
            tagId: patch.tagId ?? null,
            utensilId: patch.utensilId ?? null,
            cookbookId: null,
            maxMinutes: null,
          });
          onBackToCatalog();
        }}
        onOpenCookbook={onOpenCookbook}
        showDigestiveNotes={showDigestiveNotes}
        checkedMap={checkedMap}
        onToggleCheck={onToggleCheck}
        onClearChecksWithPrefix={onClearChecksWithPrefix}
      />
    );
  }

  return (
    <div id="explorar-recetas">
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconChefHat size={14} stroke={2} aria-hidden="true" />
          <span>Gestor Visual de Recetas Familiares</span>
        </span>
        <h1 className="editorial-title">Recetario Familiar Sin Gluten ni Irritantes</h1>
        <p className="editorial-lead">
          Todas las preparaciones están diseñadas para cuidar la digestión de la familia:
          libres de lácteos animales, frituras, cítricos, chocolate, maní, picantes y
          legumbres con piel. Filtra por categoría, etiqueta o utensilio de cocina.
        </p>
      </section>

      {/* Panel de Búsqueda y Organizadores (Estilo Mealie) */}
      <section className="filter-panel" aria-label="Buscador y filtros de recetas">
        <div className="filter-search-row">
          <div className="filter-search-wrap">
            <IconSearch
              size={17}
              stroke={2}
              style={{ position: 'absolute', left: '0.8rem', color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              className="filter-search-input"
              placeholder="Buscar por plato o ingrediente (ej. zapallo, quínoa, pavo, lentejas Martini)..."
              aria-label="Buscar recetas por nombre o ingrediente"
              value={filters.query}
              onChange={(e) =>
                onChangeFilters((prev) => ({ ...prev, query: e.target.value }))
              }
            />
            {filters.query && (
              <button
                type="button"
                className="sidebar-search-clear"
                onClick={() => onChangeFilters((prev) => ({ ...prev, query: '' }))}
                aria-label="Borrar búsqueda"
              >
                <IconX size={16} stroke={2} aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`chip-btn ${filters.maxMinutes === 25 ? 'active' : ''}`}
            onClick={() =>
              onChangeFilters((prev) => ({
                ...prev,
                maxMinutes: prev.maxMinutes === 25 ? null : 25,
              }))
            }
          >
            <IconClock size={14} stroke={2} aria-hidden="true" />
            <span>Rápidas (&le; 25 min)</span>
          </button>

          {hasActiveFilters && (
            <button type="button" className="icon-btn" onClick={resetFilters}>
              <IconRefresh size={15} stroke={2} aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        <div className="filter-groups">
          {/* Categorías */}
          <div className="filter-chip-row">
            <span className="filter-row-label">
              <IconCategory size={13} stroke={2} aria-hidden="true" />
              <span>Categoría:</span>
            </span>
            {CATEGORIES.map((cat) => {
              const active = filters.categoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip-btn ${active ? 'active' : ''}`}
                  onClick={() =>
                    onChangeFilters((prev) => ({
                      ...prev,
                      categoryId: active ? null : cat.id,
                    }))
                  }
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Etiquetas */}
          <div className="filter-chip-row">
            <span className="filter-row-label">
              <IconTag size={13} stroke={2} aria-hidden="true" />
              <span>Etiquetas:</span>
            </span>
            {TAGS.map((tag) => {
              const active = filters.tagId === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  className={`chip-btn ${active ? 'active' : ''}`}
                  onClick={() =>
                    onChangeFilters((prev) => ({
                      ...prev,
                      tagId: active ? null : tag.id,
                    }))
                  }
                >
                  {tag.name}
                </button>
              );
            })}
          </div>

          {/* Utensilios */}
          <div className="filter-chip-row">
            <span className="filter-row-label">
              <IconToolsKitchen2 size={13} stroke={2} aria-hidden="true" />
              <span>Utensilios:</span>
            </span>
            {UTENSILS.map((ut) => {
              const active = filters.utensilId === ut.id;
              return (
                <button
                  key={ut.id}
                  type="button"
                  className={`chip-btn ${active ? 'active' : ''}`}
                  onClick={() =>
                    onChangeFilters((prev) => ({
                      ...prev,
                      utensilId: active ? null : ut.id,
                    }))
                  }
                >
                  {ut.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="table-section-toolbar" id="resultados-recetas">
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <IconFilter
            size={15}
            stroke={2}
            style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }}
            aria-hidden="true"
          />
          Mostrando <strong>{filteredRecipes.length}</strong> de {RECIPES.length} recetas
        </span>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="guide-section-block" style={{ textAlign: 'center' }}>
          <p>No se encontraron recetas con la combinación actual de filtros.</p>
          <button type="button" className="icon-btn" onClick={resetFilters}>
            <IconRefresh size={16} stroke={2} aria-hidden="true" />
            <span>Mostrar todas las recetas</span>
          </button>
        </div>
      ) : (
        <div className="recipes-grid">
          {filteredRecipes.map((recipe) => {
            const category = CATEGORIES.find((c) => c.id === recipe.categoryId);
            const totalMin = recipe.prepMinutes + recipe.cookMinutes;
            return (
              <button
                key={recipe.id}
                type="button"
                className="recipe-card"
                onClick={() => onSelectRecipe(recipe.id)}
              >
                <div className="recipe-card-visual">
                  <span className="recipe-card-category-pill">
                    {category?.name.split(' ')[0] ?? 'Receta'}
                  </span>
                  <span className="recipe-card-time-pill">
                    <IconClock size={12} stroke={2} aria-hidden="true" />
                    <span>{totalMin} min</span>
                  </span>
                  <RecipeArtwork variant={recipe.illustration} size={108} />
                </div>
                <div className="recipe-card-body">
                  <h2 className="recipe-card-title">{recipe.title}</h2>
                  <p className="recipe-card-desc">{recipe.subtitle}</p>
                  <div className="recipe-card-tags">
                    {recipe.tagIds.slice(0, 3).map((tid) => {
                      const t = TAGS.find((item) => item.id === tid);
                      return t ? (
                        <span key={tid} className="mini-tag">
                          {t.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface RecipeDetailProps {
  recipe: Recipe;
  currentServings: number;
  onChangeServings: (servings: number) => void;
  onBackToCatalog: () => void;
  onFilterByOrganizer: (patch: {
    categoryId?: string;
    tagId?: string;
    utensilId?: string;
  }) => void;
  onOpenCookbook: (cookbookId: string) => void;
  showDigestiveNotes: boolean;
  checkedMap: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onClearChecksWithPrefix: (prefix: string) => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({
  recipe,
  currentServings,
  onChangeServings,
  onBackToCatalog,
  onFilterByOrganizer,
  onOpenCookbook,
  showDigestiveNotes,
  checkedMap,
  onToggleCheck,
  onClearChecksWithPrefix,
}) => {
  const category = CATEGORIES.find((c) => c.id === recipe.categoryId);
  const scaleFactor = currentServings / recipe.servings;
  const checkPrefix = `rec:${recipe.id}:`;
  const hasAnyChecks = Object.keys(checkedMap).some(
    (k) => k.startsWith(checkPrefix) && checkedMap[k]
  );

  return (
    <article className="recipe-detail-view">
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <button type="button" className="icon-btn" onClick={onBackToCatalog}>
          <IconArrowLeft size={16} stroke={2} aria-hidden="true" />
          <span>Volver al catálogo de recetas</span>
        </button>
        {hasAnyChecks && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => onClearChecksWithPrefix(checkPrefix)}
          >
            <IconRefresh size={15} stroke={2} aria-hidden="true" />
            <span>Desmarcar pasos e ingredientes</span>
          </button>
        )}
      </div>

      <header className="recipe-detail-header" id="resumen-receta">
        <div>
          {category && (
            <button
              type="button"
              className="editorial-kicker"
              style={{ cursor: 'pointer' }}
              onClick={() => onFilterByOrganizer({ categoryId: category.id })}
              title={`Filtrar recetas de ${category.name}`}
            >
              <IconCategory size={13} stroke={2} aria-hidden="true" />
              <span>{category.name}</span>
            </button>
          )}
          <h1 className="editorial-title">{recipe.title}</h1>
          <p className="editorial-lead">{recipe.description}</p>

          <div className="recipe-meta-bar">
            <span className="meta-pill">
              <IconClock size={15} stroke={2} aria-hidden="true" />
              <span>
                Prep: {recipe.prepMinutes}m · Cocción: {recipe.cookMinutes}m (Total:{' '}
                {recipe.prepMinutes + recipe.cookMinutes} min)
              </span>
            </span>
            <span className="meta-pill">Dificultad: {recipe.difficulty}</span>

            {/* Escalador interactivo de porciones estilo Mealie */}
            <div className="servings-scaler" role="group" aria-label="Escalador de porciones">
              <IconUsers size={15} stroke={2} aria-hidden="true" />
              <button
                type="button"
                className="scaler-step-btn"
                onClick={() => onChangeServings(currentServings - 1)}
                aria-label="Reducir porciones"
              >
                <IconMinus size={13} stroke={2.2} aria-hidden="true" />
              </button>
              <span>{currentServings} porciones</span>
              <button
                type="button"
                className="scaler-step-btn"
                onClick={() => onChangeServings(currentServings + 1)}
                aria-label="Aumentar porciones"
              >
                <IconPlus size={13} stroke={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="recipe-artwork-frame">
          <RecipeArtwork variant={recipe.illustration} size={136} />
        </div>
      </header>

      {/* Organizadores asociados a esta receta (Etiquetas, Utensilios, Recetarios) */}
      <section className="filter-panel" id="organizadores-receta" aria-label="Organizadores de la receta">
        <div className="filter-groups">
          <div className="filter-chip-row">
            <span className="filter-row-label">
              <IconToolsKitchen2 size={14} stroke={2} aria-hidden="true" />
              <span>Utensilios:</span>
            </span>
            {recipe.utensilIds.map((uid) => {
              const ut = UTENSILS.find((u) => u.id === uid);
              return ut ? (
                <button
                  key={uid}
                  type="button"
                  className="chip-btn"
                  onClick={() => onFilterByOrganizer({ utensilId: uid })}
                >
                  {ut.name}
                </button>
              ) : null;
            })}
          </div>

          <div className="filter-chip-row">
            <span className="filter-row-label">
              <IconTag size={14} stroke={2} aria-hidden="true" />
              <span>Etiquetas:</span>
            </span>
            {recipe.tagIds.map((tid) => {
              const tag = TAGS.find((t) => t.id === tid);
              return tag ? (
                <button
                  key={tid}
                  type="button"
                  className="chip-btn"
                  onClick={() => onFilterByOrganizer({ tagId: tid })}
                >
                  {tag.name}
                </button>
              ) : null;
            })}
          </div>

          {recipe.cookbookIds.length > 0 && (
            <div className="filter-chip-row">
              <span className="filter-row-label">
                <IconNotebook size={14} stroke={2} aria-hidden="true" />
                <span>Recetarios:</span>
              </span>
              {recipe.cookbookIds.map((cid) => {
                const cb = COOKBOOKS.find((c) => c.id === cid);
                return cb ? (
                  <button
                    key={cid}
                    type="button"
                    className="chip-btn"
                    onClick={() => onOpenCookbook(cid)}
                  >
                    {cb.title}
                  </button>
                ) : null;
              })}
            </div>
          )}
        </div>
      </section>

      {/* Ingredientes + Preparación Paso a Paso */}
      <div className="recipe-columns">
        <section className="recipe-panel" id="ingredientes-receta">
          <div className="recipe-panel-header">
            <h2 className="recipe-panel-title">Ingredientes</h2>
            {currentServings !== recipe.servings && (
              <button
                type="button"
                className="settings-reset-btn"
                onClick={() => onChangeServings(recipe.servings)}
              >
                Base ({recipe.servings} porc.)
              </button>
            )}
          </div>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ing, idx) => {
              const key = `${checkPrefix}ing:${idx}`;
              const isChecked = Boolean(checkedMap[key]);
              const scaledText = formatScaledAmount(ing.amount, scaleFactor);
              return (
                <li key={key}>
                  <div
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    className={`checkable-row ${isChecked ? 'is-checked' : ''}`}
                    onClick={() => onToggleCheck(key)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        onToggleCheck(key);
                      }
                    }}
                  >
                    <span className="custom-check-box" aria-hidden="true">
                      {isChecked && <IconCheck size={13} stroke={2.5} />}
                    </span>
                    <span className="checkable-text">
                      {scaledText && (
                        <span className="ingredient-qty">
                          {scaledText} {ing.unit ?? ''}
                        </span>
                      )}
                      <span>{ing.name}</span>
                      {ing.note && <span className="ingredient-note">{ing.note}</span>}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="recipe-panel" id="pasos-preparacion">
          <div className="recipe-panel-header">
            <h2 className="recipe-panel-title">Preparación paso a paso</h2>
            <span className="module-badge">{recipe.steps.length} pasos</span>
          </div>
          <ol className="steps-list">
            {recipe.steps.map((step, idx) => {
              const key = `${checkPrefix}step:${idx}`;
              const isChecked = Boolean(checkedMap[key]);
              return (
                <li key={key} className={`step-card ${isChecked ? 'is-checked' : ''}`}>
                  <button
                    type="button"
                    className="step-number-btn"
                    onClick={() => onToggleCheck(key)}
                    aria-label={`Marcar paso ${idx + 1} como completado`}
                    aria-pressed={isChecked}
                  >
                    {isChecked ? <IconCheck size={15} stroke={2.5} /> : idx + 1}
                  </button>
                  <div>
                    <h3 className="step-card-title">{step.title}</h3>
                    <p className="step-card-text">{step.instruction}</p>
                    {step.tip && <div className="step-card-tip">{step.tip}</div>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {/* Notas digestivas y consejo familiar (Controlables desde el menú Apariencia) */}
      {showDigestiveNotes && (
        <section id="notas-salud-familiar">
          <div className="digestive-callout">
            <h3>
              <IconSparkles size={18} stroke={2} aria-hidden="true" />
              <span>Por qué cuida la digestión y la microbiota</span>
            </h3>
            <p style={{ margin: 0 }}>{recipe.digestiveBenefit}</p>
          </div>

          <div className="family-callout">
            <h3>
              <IconHeart size={18} stroke={2} aria-hidden="true" />
              <span>Consejo para la mesa familiar</span>
            </h3>
            <p style={{ margin: 0 }}>{recipe.familyTip}</p>
          </div>
        </section>
      )}
    </article>
  );
};
