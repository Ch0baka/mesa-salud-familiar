import React, { useState } from 'react';
import { MealMomentType } from '../core/types';
import { WEEKLY_MEAL_PLAN } from '../data/mealPlan';
import { WEEKLY_MENU_NOTE } from '../data/dietaryGuide';
import { RECIPES } from '../data/recipes';
import {
  IconArrowRight,
  IconCalendarEvent,
  IconChefHat,
  IconLeaf,
  IconShoppingCart,
} from '../icons';

interface MealPlannerViewProps {
  activeChapterId: string;
  onSelectDayChapter: (chapterId: string) => void;
  onOpenRecipe: (recipeId: string) => void;
  onOpenShoppingList: () => void;
}

export const MealPlannerView: React.FC<MealPlannerViewProps> = ({
  activeChapterId,
  onSelectDayChapter,
  onOpenRecipe,
  onOpenShoppingList,
}) => {
  const [momentFilter, setMomentFilter] = useState<'Todos' | MealMomentType>('Todos');

  const jsDay = new Date().getDay();
  const todayId = WEEKLY_MEAL_PLAN[jsDay === 0 ? 6 : jsDay - 1]?.id;

  const visibleDays =
    activeChapterId === 'semana-completa'
      ? WEEKLY_MEAL_PLAN
      : WEEKLY_MEAL_PLAN.filter((d) => d.id === activeChapterId);

  return (
    <div>
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconCalendarEvent size={14} stroke={2} aria-hidden="true" />
          <span>Planificador Semanal de Comidas · 7 Días</span>
        </span>
        <h1 className="editorial-title">
          Menú Familiar Semanal (Sin Gluten, Sin Lácteos, Sin Irritantes)
        </h1>
        <p className="editorial-lead">{WEEKLY_MENU_NOTE}</p>

        <div
          className="filter-chip-row"
          style={{ marginTop: '1.15rem', justifyContent: 'space-between' }}
        >
          <div className="filter-chip-row">
            {(['Todos', 'Desayuno', 'Almuerzo', 'Cena'] as const).map((moment) => (
              <button
                key={moment}
                type="button"
                className={`chip-btn ${momentFilter === moment ? 'active' : ''}`}
                onClick={() => setMomentFilter(moment)}
              >
                {moment === 'Todos' ? 'Los 3 tiempos de comida' : `Solo ${moment}s`}
              </button>
            ))}
          </div>

          <button type="button" className="icon-btn" onClick={onOpenShoppingList}>
            <IconShoppingCart size={16} stroke={2} aria-hidden="true" />
            <span>Abrir Lista de Compras de este Menú</span>
          </button>
        </div>

        <div className="filter-chip-row" style={{ marginTop: '0.75rem' }}>
          <button
            type="button"
            className={`chip-btn ${activeChapterId === 'semana-completa' ? 'active' : ''}`}
            onClick={() => onSelectDayChapter('semana-completa')}
          >
            Semana completa
          </button>
          {WEEKLY_MEAL_PLAN.map((day) => (
            <button
              key={day.id}
              type="button"
              className={`chip-btn ${activeChapterId === day.id ? 'active' : ''}`}
              onClick={() => onSelectDayChapter(day.id)}
            >
              {day.dayName}
            </button>
          ))}
        </div>
      </section>

      <div className="planner-days-grid">
        {visibleDays.map((day) => {
          const isToday = day.id === todayId;
          const slots =
            momentFilter === 'Todos'
              ? day.meals
              : day.meals.filter((m) => m.moment === momentFilter);

          return (
            <section
              key={day.id}
              id={`dia-${day.id}`}
              className={`planner-day-card ${isToday ? 'is-today' : ''}`}
            >
              <header className="planner-day-header">
                <div>
                  <h2 className="planner-day-title">
                    <span>{day.dayName}</span>
                    {isToday && <span className="module-badge">Hoy</span>}
                  </h2>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {day.digestiveFocus}
                  </span>
                </div>
                <span className="meta-pill">
                  <IconLeaf size={14} stroke={2} aria-hidden="true" />
                  <span>{day.infusionRecommendation}</span>
                </span>
              </header>

              <div className="planner-slots-grid">
                {slots.map((slot) => {
                  const mainRecipe = RECIPES.find((r) => r.id === slot.recipeId);
                  const sideRecipe = slot.sideRecipeId
                    ? RECIPES.find((r) => r.id === slot.sideRecipeId)
                    : undefined;

                  return (
                    <div key={slot.moment} className="planner-slot-card">
                      <div>
                        <span className="meal-moment-tag">{slot.moment}</span>
                        <p style={{ margin: '0.4rem 0 0.65rem', fontWeight: 500 }}>
                          {slot.verbatimText}
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {mainRecipe && (
                          <button
                            type="button"
                            className="planner-recipe-link"
                            onClick={() => onOpenRecipe(mainRecipe.id)}
                          >
                            <IconChefHat size={14} stroke={2} aria-hidden="true" />
                            <span>Ver receta</span>
                            <IconArrowRight size={13} stroke={2} aria-hidden="true" />
                          </button>
                        )}
                        {sideRecipe && (
                          <button
                            type="button"
                            className="planner-recipe-link"
                            onClick={() => onOpenRecipe(sideRecipe.id)}
                          >
                            <span>Postre cocido</span>
                            <IconArrowRight size={13} stroke={2} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
