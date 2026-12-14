import React, { useState } from 'react';
import { AppModuleDefinition, ModuleId, TocHeading } from '../core/types';
import {
  IconCalendarEvent,
  IconCategory,
  IconChefHat,
  IconLeaf,
  IconNotebook,
  IconSearch,
  IconShieldHeart,
  IconShoppingCart,
  IconX,
} from '../icons';

interface SidebarProps {
  modules: AppModuleDefinition[];
  activeModuleId: ModuleId;
  activeChapterId: string;
  isBookshelf: boolean;
  modulesExpanded: boolean;
  onToggleModulesExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  onSelectModule: (moduleId: ModuleId) => void;
  onSelectChapter: (moduleId: ModuleId, chapterId: string) => void;
  onOpenBookshelf: () => void;
  tocHeadings: TocHeading[];
  chapterTocExpanded: boolean;
  onUpdateChapterTocExpanded: (expanded: boolean) => void;
  onJumpToSection: (anchor: string) => void;
  onGlobalRecipeSearch: (query: string) => void;
}

export function getModuleIcon(moduleId: ModuleId, size = 16) {
  switch (moduleId) {
    case 'recetas':
      return <IconChefHat size={size} stroke={1.9} aria-hidden="true" />;
    case 'planificador':
      return <IconCalendarEvent size={size} stroke={1.9} aria-hidden="true" />;
    case 'compras':
      return <IconShoppingCart size={size} stroke={1.9} aria-hidden="true" />;
    case 'recetarios':
      return <IconNotebook size={size} stroke={1.9} aria-hidden="true" />;
    case 'organizadores':
      return <IconCategory size={size} stroke={1.9} aria-hidden="true" />;
    case 'plan-restricciones':
      return <IconShieldHeart size={size} stroke={1.9} aria-hidden="true" />;
    case 'concienciacion':
      return <IconLeaf size={size} stroke={1.9} aria-hidden="true" />;
  }
}

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  activeModuleId,
  activeChapterId,
  isBookshelf,
  modulesExpanded,
  onToggleModulesExpanded,
  onSelectModule,
  onSelectChapter,
  onOpenBookshelf,
  tocHeadings,
  chapterTocExpanded,
  onUpdateChapterTocExpanded,
  onJumpToSection,
  onGlobalRecipeSearch,
}) => {
  const [sidebarFilter, setSidebarFilter] = useState('');

  const activeModule = modules.find((m) => m.id === activeModuleId) ?? modules[0];

  const filteredChapters = sidebarFilter.trim()
    ? activeModule.chapters.filter((ch) => {
        const needle = sidebarFilter.toLowerCase();
        return (
          ch.title.toLowerCase().includes(needle) ||
          (ch.subtitle && ch.subtitle.toLowerCase().includes(needle))
        );
      })
    : activeModule.chapters;

  return (
    <aside className="sidebar" aria-label="Navegación familiar y recetario">
      <div className="sidebar-brand">
        <button
          type="button"
          className="sidebar-brand-button"
          onClick={onOpenBookshelf}
          title="Volver a la portada familiar"
        >
          <span className="sidebar-brand-icon">
            <IconChefHat size={20} stroke={1.95} aria-hidden="true" />
          </span>
          <span className="sidebar-brand-text">
            <span className="sidebar-brand-title">Mesa &amp; Salud Familiar</span>
            <span className="sidebar-brand-subtitle">Sin gluten · Sin lácteos · Suave</span>
          </span>
        </button>
      </div>

      {/* Buscador rápido en el módulo actual o salto a recetas */}
      <div className="sidebar-search-box">
        <div className="sidebar-search-inner">
          <IconSearch
            size={15}
            stroke={2}
            className="sidebar-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            className="sidebar-search-input"
            placeholder="Filtrar sección o buscar receta..."
            aria-label="Filtrar elementos del menú lateral o buscar recetas"
            value={sidebarFilter}
            onChange={(e) => setSidebarFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && sidebarFilter.trim()) {
                onGlobalRecipeSearch(sidebarFilter.trim());
              }
            }}
          />
          {sidebarFilter && (
            <button
              type="button"
              className="sidebar-search-clear"
              onClick={() => setSidebarFilter('')}
              aria-label="Limpiar filtro lateral"
            >
              <IconX size={14} stroke={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Selector inteligente de módulos en lista única (.module-switcher) */}
      <div
        className={`module-switcher ${modulesExpanded ? 'is-expanded' : ''}`}
        role="region"
        aria-label="Selector de módulos"
      >
        {modules.map((mod) => {
          const isActive = mod.id === activeModuleId;
          const isCollapsedInactive = !isActive && !modulesExpanded;
          return (
            <button
              key={mod.id}
              type="button"
              disabled={!mod.isAvailable}
              aria-expanded={isActive ? modulesExpanded : undefined}
              aria-hidden={isCollapsedInactive ? true : undefined}
              tabIndex={isCollapsedInactive ? -1 : undefined}
              aria-label={
                isActive
                  ? modulesExpanded
                    ? `${mod.title}. Pulsa para plegar la lista de módulos`
                    : `${mod.title}. Pulsa para cambiar de módulo`
                  : mod.title
              }
              className={`module-pill ${isActive ? 'active' : ''}`}
              onClick={() => {
                if (isActive && !isBookshelf) {
                  onToggleModulesExpanded((v) => !v);
                } else {
                  onSelectModule(mod.id);
                  onToggleModulesExpanded(false);
                }
              }}
            >
              {isActive && <span className="module-pill-chevron" aria-hidden="true" />}
              <span className="module-pill-main">
                <span className="module-pill-icon">{getModuleIcon(mod.id, 16)}</span>
                <span className="module-pill-title">{mod.title}</span>
              </span>
              <span className="module-badge">{mod.badgeText}</span>
            </button>
          );
        })}
      </div>

      {/* Índice de capítulos / vistas del módulo activo + Sub-índice anidado */}
      <nav className="chapter-list-container" aria-label={`Secciones de ${activeModule.title}`}>
        <div className="chapter-list-heading">
          <span>{activeModule.title}</span>
          <span>{filteredChapters.length}</span>
        </div>

        <ul className="chapter-list">
          {filteredChapters.map((ch) => {
            const isActive = !isBookshelf && ch.id === activeChapterId;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  className={`chapter-item-btn ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectChapter(activeModule.id, ch.id)}
                >
                  <span className="chapter-item-texts">
                    <span className="chapter-item-title">{ch.title}</span>
                    {ch.subtitle && (
                      <span className="chapter-item-subtitle">{ch.subtitle}</span>
                    )}
                  </span>
                  {ch.badge && <span className="chapter-item-badge">{ch.badge}</span>}
                </button>

                {isActive && tocHeadings.length > 0 && (
                  <details className="chapter-subtoc" open={chapterTocExpanded}>
                    <summary
                      className="chapter-subtoc-summary"
                      aria-expanded={chapterTocExpanded}
                      onClick={(e) => {
                        e.preventDefault();
                        onUpdateChapterTocExpanded(!chapterTocExpanded);
                      }}
                    >
                      <span className="chapter-subtoc-label">En esta página</span>
                      <span className="chapter-subtoc-count">{tocHeadings.length}</span>
                    </summary>
                    <ul className="chapter-subtoc-list">
                      {tocHeadings.map((heading) => (
                        <li
                          key={heading.anchor}
                          className={heading.level === 3 ? 'is-sublevel' : undefined}
                        >
                          <button
                            type="button"
                            className="chapter-subtoc-link"
                            onClick={() => onJumpToSection(heading.anchor)}
                          >
                            {heading.text}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <span>Edición pública familiar</span>
        <span>Solo lectura</span>
      </div>
    </aside>
  );
};
