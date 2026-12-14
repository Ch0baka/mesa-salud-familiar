import React from 'react';
import { AppModuleDefinition, ModuleId } from '../core/types';
import { RECIPES } from '../data/recipes';
import { WEEKLY_MEAL_PLAN } from '../data/mealPlan';
import { REPLACEMENT_TABLE_ROWS } from '../data/dietaryGuide';
import { SHOPPING_LISTS } from '../data/shoppingLists';
import {
  IconArrowRight,
  IconCalendarEvent,
  IconHeart,
  IconLeaf,
  IconShieldHeart,
} from '../icons';
import { getModuleIcon } from './Sidebar';

interface BookshelfHomeProps {
  modules: AppModuleDefinition[];
  onNavigate: (moduleId: ModuleId, chapterId?: string) => void;
}

export const BookshelfHome: React.FC<BookshelfHomeProps> = ({ modules, onNavigate }) => {
  // Detecta el día actual (0 = Domingo, 1 = Lunes ... 6 = Sábado)
  const jsDay = new Date().getDay();
  const planIndex = jsDay === 0 ? 6 : jsDay - 1;
  const todayPlan = WEEKLY_MEAL_PLAN[planIndex] ?? WEEKLY_MEAL_PLAN[0];

  return (
    <div className="bookshelf-home">
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconHeart size={14} stroke={2} aria-hidden="true" />
          <span>Portal Culinario Familiar · Solo Lectura</span>
        </span>
        <h1 className="editorial-title">
          Mesa &amp; Salud Familiar: Recetas Suaves, Planificación y Bienestar Digestivo
        </h1>
        <p className="editorial-lead">
          Un espacio visual inspirado en Mealie para organizar las comidas de toda la casa:
          100 % libre de gluten, sin lácteos animales, sin frituras ni irritantes biliares,
          diseñado para disfrutar juntos y cuidar la microbiota intestinal.
        </p>

        <div className="stats-strip">
          <div className="stat-card">
            <span className="stat-value">{RECIPES.length}</span>
            <span className="stat-label">Recetas familiares seguras</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">7 días</span>
            <span className="stat-label">Menú semanal equilibrado</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{SHOPPING_LISTS.length} listas</span>
            <span className="stat-label">Compras por pasillos</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{REPLACEMENT_TABLE_ROWS.length} guías</span>
            <span className="stat-label">Reemplazos alimentarios</span>
          </div>
        </div>
      </section>

      {/* Menú sugerido para el día de hoy */}
      <section className="today-menu-banner" aria-labelledby="today-menu-heading">
        <div className="table-section-toolbar">
          <div>
            <span className="meal-moment-tag">Sugerencia del Planificador Familiar</span>
            <h2 id="today-menu-heading" style={{ margin: '0.2rem 0 0' }}>
              Menú de Hoy ({todayPlan.dayName}) — {todayPlan.digestiveFocus}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onNavigate('planificador', 'semana-completa')}
          >
            <IconCalendarEvent size={16} stroke={2} aria-hidden="true" />
            <span>Ver semana completa</span>
          </button>
        </div>

        <div className="today-meals-grid">
          {todayPlan.meals.map((slot) => {
            const linkedRecipe = RECIPES.find((r) => r.id === slot.recipeId);
            return (
              <button
                key={slot.moment}
                type="button"
                className="today-meal-slot"
                onClick={() => onNavigate('recetas', slot.recipeId)}
              >
                <span className="meal-moment-tag">{slot.moment}</span>
                <strong>{linkedRecipe ? linkedRecipe.title : slot.moment}</strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {slot.verbatimText}
                </span>
                <span className="module-card-cta" style={{ marginTop: '0.35rem' }}>
                  <span>Abrir receta</span>
                  <IconArrowRight size={14} stroke={2} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Estantería de Módulos de la Aplicación */}
      <h2 style={{ marginBottom: '0.9rem' }}>Explorar secciones de la aplicación</h2>
      <div className="bookshelf-grid">
        {modules.map((mod) => (
          <button
            key={mod.id}
            type="button"
            className="module-card"
            onClick={() => onNavigate(mod.id, mod.chapters[0]?.id)}
          >
            <div>
              <div className="module-card-top">
                <span className="module-card-icon">{getModuleIcon(mod.id, 22)}</span>
                <span className="module-badge">{mod.badgeText}</span>
              </div>
              <h3 className="module-card-title">{mod.title}</h3>
              <p className="module-card-desc">{mod.description}</p>
            </div>
            <span className="module-card-cta">
              <span>Entrar a {mod.title}</span>
              <IconArrowRight size={15} stroke={2} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {/* Accesos destacados a Plan Alimentario / Restricciones y Concienciación Microbiota */}
      <div className="pillars-grid">
        <div className="pillar-card">
          <span className="editorial-kicker">
            <IconShieldHeart size={14} stroke={2} aria-hidden="true" />
            <span>Guía Clínica y Familiar</span>
          </span>
          <h3>Plan Alimentario, Tabla de Reemplazos y Restricciones</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Consulta en todo momento los objetivos a corto plazo, los alimentos no permitidos,
            el aviso ético sobre el trigo y las alternativas saludables para sustituir sin perder sabor.
          </p>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onNavigate('plan-restricciones', 'guia-completa')}
          >
            <span>Leer Plan y Restricciones</span>
            <IconArrowRight size={15} stroke={2} aria-hidden="true" />
          </button>
        </div>

        <div className="pillar-card">
          <span className="editorial-kicker">
            <IconLeaf size={14} stroke={2} aria-hidden="true" />
            <span>Gut Microbiota for Health</span>
          </span>
          <h3>Concienciación: Qué significa alimentarse bien</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Descubre cómo la fibra soluble, la cocción suave y los alimentos naturales nutren
            tu microbiota intestinal y mejoran el bienestar físico y emocional de toda la familia.
          </p>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onNavigate('concienciacion', 'comer-sano-microbiota')}
          >
            <span>Explorar Bienestar y Microbiota</span>
            <IconArrowRight size={15} stroke={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
