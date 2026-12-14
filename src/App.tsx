import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppModuleDefinition,
  ModuleId,
  ReaderSettings,
  RecipeFilterState,
  TocHeading,
} from './core/types';
import {
  SETTINGS_STORAGE_KEY,
  loadChapterTocExpanded,
  loadCheckedMap,
  loadReaderSettings,
  saveChapterTocExpanded,
  saveCheckedMap,
} from './core/settings';
import { RECIPES } from './data/recipes';
import { COOKBOOKS } from './data/cookbooks';
import { WEEKLY_MEAL_PLAN } from './data/mealPlan';
import { SHOPPING_LISTS } from './data/shoppingLists';
import { CATEGORIES, TAGS, UTENSILS } from './data/organizers';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { BookshelfHome } from './components/BookshelfHome';
import { RecipesView } from './components/RecipesView';
import { CookbooksView } from './components/CookbooksView';
import { MealPlannerView } from './components/MealPlannerView';
import { ShoppingListsView } from './components/ShoppingListsView';
import { OrganizersView } from './components/OrganizersView';
import { DietaryPlanPage } from './components/DietaryPlanPage';
import { WellnessAwarenessPage } from './components/WellnessAwarenessPage';
import { IconArrowLeft, IconArrowRight } from './icons';

export const App: React.FC = () => {
  const [settings, setSettings] = useState<ReaderSettings>(() => loadReaderSettings());
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth > 860;
  });

  // Inicia expandido en la primera vista para que todas las opciones del sidebar
  // (incluyendo Plan Alimentario / Restricciones y Microbiota) sean visibles de inmediato,
  // y se auto-pliega al elegir un módulo tal como define el skill Apariencia.
  const [modulesExpanded, setModulesExpanded] = useState<boolean>(true);
  const [isBookshelf, setIsBookshelf] = useState<boolean>(false);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('recetas');
  const [activeChapterId, setActiveChapterId] = useState<string>('explorar');

  const [chapterTocExpanded, setChapterTocExpanded] = useState<boolean>(() =>
    loadChapterTocExpanded()
  );

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() =>
    loadCheckedMap()
  );

  const [recipeFilters, setRecipeFilters] = useState<RecipeFilterState>({
    query: '',
    categoryId: null,
    tagId: null,
    utensilId: null,
    cookbookId: null,
    maxMinutes: null,
  });

  // Estado de Modo Libro Doble Página (Kindle-style)
  const [isWideDesktop, setIsWideDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [totalSpreads, setTotalSpreads] = useState(1);
  const [bookMetrics, setBookMetrics] = useState({ viewportWidth: 0, columnGap: 48 });

  const bookViewportRef = useRef<HTMLDivElement | null>(null);
  const bookArticleRef = useRef<HTMLDivElement | null>(null);

  // Sincroniza tokens Apariencia en <html> y <body> + persistencia en localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-accent', settings.accentColor);
    root.setAttribute('data-font', settings.fontFamily);
    root.setAttribute('data-size', settings.fontSize);
    root.setAttribute('data-spacing', settings.lineSpacing);
    root.setAttribute('data-margin', settings.contentMargin);
    root.setAttribute('data-page-layout', settings.pageLayout);
    document.body.setAttribute('data-ui-scale', settings.fontSize);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignorar errores de cuota/privacidad
    }
  }, [settings]);

  // Definición de los 7 módulos del Sidebar
  const modules: AppModuleDefinition[] = useMemo(
    () => [
      {
        id: 'recetas',
        title: 'Recetario Familiar',
        badgeText: `${RECIPES.length} recetas`,
        description:
          'Catálogo visual con buscador, filtros por organizadores, escalador de porciones y pasos para toda la familia.',
        isAvailable: true,
        chapters: [
          {
            id: 'explorar',
            title: 'Explorar catálogo completo',
            subtitle: 'Buscador y filtros combinables',
            badge: String(RECIPES.length),
          },
          ...RECIPES.map((r) => ({
            id: r.id,
            title: r.title,
            subtitle: r.subtitle,
            badge: `${r.prepMinutes + r.cookMinutes}m`,
          })),
        ],
      },
      {
        id: 'planificador',
        title: 'Planificador de Comidas',
        badgeText: '7 días',
        description:
          'Menú semanal de Lunes a Domingo con Desayuno, Almuerzo, Cena e infusiones enlazados a sus recetas.',
        isAvailable: true,
        chapters: [
          {
            id: 'semana-completa',
            title: 'Semana completa (Lunes a Domingo)',
            subtitle: 'Los 7 días de un vistazo',
            badge: '21 comidas',
          },
          ...WEEKLY_MEAL_PLAN.map((d) => ({
            id: d.id,
            title: d.dayName,
            subtitle: d.digestiveFocus,
            badge: d.shortLabel,
          })),
        ],
      },
      {
        id: 'compras',
        title: 'Listas de Compras',
        badgeText: `${SHOPPING_LISTS.length} listas`,
        description:
          'Compras familiares agrupadas por pasillos de supermercado con alertas de etiquetado sin gluten ni lácteos.',
        isAvailable: true,
        chapters: SHOPPING_LISTS.map((l) => ({
          id: l.id,
          title: l.title,
          subtitle: l.householdScale,
          badge: `${l.items.length}`,
        })),
      },
      {
        id: 'recetarios',
        title: 'Recetarios Temáticos',
        badgeText: `${COOKBOOKS.length} libros`,
        description:
          'Colecciones familiares curadas para desayunos, almuerzos principales, cenas ligeras y postres de fruta cocida.',
        isAvailable: true,
        chapters: [
          {
            id: 'todos-recetarios',
            title: 'Todos los recetarios',
            subtitle: 'Colecciones familiares completas',
            badge: String(COOKBOOKS.length),
          },
          ...COOKBOOKS.map((cb) => ({
            id: cb.id,
            title: cb.title,
            subtitle: cb.occasion,
            badge: `${cb.recipeIds.length}`,
          })),
        ],
      },
      {
        id: 'organizadores',
        title: 'Organizadores',
        badgeText: `${CATEGORIES.length + TAGS.length + UTENSILS.length}`,
        description:
          'Clasificación estructurada estilo Mealie para explorar por Categorías, Etiquetas nutricionales y Utensilios.',
        isAvailable: true,
        chapters: [
          {
            id: 'todos-organizadores',
            title: 'Todos los organizadores',
            subtitle: 'Categorías, etiquetas y utensilios',
          },
          {
            id: 'categorias',
            title: 'Por Categorías',
            subtitle: 'Momentos y tipos de plato',
            badge: String(CATEGORIES.length),
          },
          {
            id: 'etiquetas',
            title: 'Por Etiquetas',
            subtitle: 'Propiedades digestivas y familiares',
            badge: String(TAGS.length),
          },
          {
            id: 'utensilios',
            title: 'Por Utensilios',
            subtitle: 'Equipamiento de cocción suave',
            badge: String(UTENSILS.length),
          },
        ],
      },
      {
        id: 'plan-restricciones',
        title: 'Plan Alimentario y Restricciones',
        badgeText: 'Guía oficial',
        description:
          'Objetivos a corto plazo, Tabla de Reemplazos Alimentarios, Menú Semanal de referencia, lista No Comer y Aviso Ético.',
        isAvailable: true,
        chapters: [
          {
            id: 'guia-completa',
            title: 'Plan Alimentario y Restricciones',
            subtitle: 'Objetivos, Reemplazos, Menú y Aviso Ético',
            badge: 'Íntegro',
          },
        ],
      },
      {
        id: 'concienciacion',
        title: 'Alimentarse Bien y Microbiota',
        badgeText: 'GMFH',
        description:
          'Concienciación familiar sobre alimentación saludable, bienestar digestivo y referencias a Gut Microbiota for Health.',
        isAvailable: true,
        chapters: [
          {
            id: 'comer-sano-microbiota',
            title: 'Comer Sano, Vivir Bien y Microbiota',
            subtitle: 'Pilares y referencias científicas GMFH',
            badge: 'Ciencia',
          },
        ],
      },
    ],
    []
  );

  // Sub-índice anidado (<details className="chapter-subtoc">) según la página activa
  const tocHeadings: TocHeading[] = useMemo(() => {
    if (isBookshelf) return [];
    switch (activeModuleId) {
      case 'recetas':
        if (activeChapterId === 'explorar') {
          return [
            { anchor: 'explorar-recetas', text: 'Buscador y filtros', level: 2 },
            { anchor: 'resultados-recetas', text: 'Catálogo de recetas', level: 2 },
          ];
        }
        return [
          { anchor: 'resumen-receta', text: 'Resumen y porciones', level: 2 },
          { anchor: 'organizadores-receta', text: 'Utensilios y etiquetas', level: 3 },
          { anchor: 'ingredientes-receta', text: 'Ingredientes', level: 2 },
          { anchor: 'pasos-preparacion', text: 'Preparación paso a paso', level: 2 },
          ...(settings.showDigestiveNotes
            ? [
                {
                  anchor: 'notas-salud-familiar',
                  text: 'Digestión y consejo familiar',
                  level: 3 as const,
                },
              ]
            : []),
        ];
      case 'plan-restricciones':
        return [
          {
            anchor: 'plan-alimentario-objetivos',
            text: 'Plan Alimentario y Objetivos',
            level: 2,
          },
          { anchor: 'objetivos-corto-plazo', text: 'Objetivos a Corto Plazo', level: 3 },
          { anchor: 'tabla-reemplazos', text: 'Tabla de Reemplazos', level: 2 },
          { anchor: 'menu-semanal-guia', text: 'Menú Semanal Base', level: 2 },
          {
            anchor: 'restricciones-alimentarias',
            text: 'Restricciones alimentarias',
            level: 2,
          },
          { anchor: 'permitido-sin-gluten', text: 'Permitido Sin Gluten', level: 3 },
          { anchor: 'aviso-etico', text: 'Aviso ético', level: 3 },
        ];
      case 'concienciacion':
        return [
          { anchor: 'manifiesto-alimentacion', text: 'Alimentarse bien en familia', level: 2 },
          { anchor: 'pilares-microbiota', text: 'Cinco claves de la microbiota', level: 2 },
          { anchor: 'habitos-vida-sana', text: 'Hábitos cotidianos', level: 3 },
          { anchor: 'referencias-gmfh', text: 'Referencias Gut Microbiota', level: 2 },
        ];
      case 'organizadores':
        return [
          { anchor: 'eje-categorias', text: 'Categorías de comidas', level: 2 },
          { anchor: 'eje-etiquetas', text: 'Etiquetas nutricionales', level: 2 },
          { anchor: 'eje-utensilios', text: 'Utensilios de cocina', level: 2 },
        ];
      case 'planificador':
        return WEEKLY_MEAL_PLAN.filter(
          (d) => activeChapterId === 'semana-completa' || d.id === activeChapterId
        ).map((d) => ({
          anchor: `dia-${d.id}`,
          text: d.dayName,
          level: 2 as const,
        }));
      case 'compras':
        return [{ anchor: 'resumen-lista', text: 'Progreso y pasillos', level: 2 }];
      case 'recetarios':
        return COOKBOOKS.filter(
          (c) => activeChapterId === 'todos-recetarios' || c.id === activeChapterId
        ).map((c) => ({
          anchor: `recetario-${c.id}`,
          text: c.title,
          level: 2 as const,
        }));
    }
  }, [activeChapterId, activeModuleId, isBookshelf, settings.showDigestiveNotes]);

  const navigateTo = useCallback((moduleId: ModuleId, chapterId?: string) => {
    const targetMod =
      modules.find((m) => m.id === moduleId) ?? modules[0];
    const resolvedChapter = chapterId ?? targetMod.chapters[0]?.id ?? '';
    setIsBookshelf(false);
    setActiveModuleId(moduleId);
    setActiveChapterId(resolvedChapter);
    setSpreadIndex(0);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.innerWidth <= 860) {
        setSidebarOpen(false);
      }
    }
  }, [modules]);

  const handleToggleCheck = useCallback((key: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next[key]) delete next[key];
      saveCheckedMap(next);
      return next;
    });
  }, []);

  const handleClearChecksWithPrefix = useCallback((prefix: string) => {
    setCheckedMap((prev) => {
      const next: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(prefix)) next[k] = v;
      }
      saveCheckedMap(next);
      return next;
    });
  }, []);

  const handleUpdateChapterTocExpanded = useCallback((expanded: boolean) => {
    setChapterTocExpanded(expanded);
    saveChapterTocExpanded(expanded);
  }, []);

  // Detección de escritorio ancho para Modo Doble Página
  useEffect(() => {
    const handleResize = () => {
      setIsWideDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isPaginatedBook =
    settings.pageLayout === 'double' && isWideDesktop && !isBookshelf;

  const recalculateBookMetrics = useCallback(() => {
    if (!isPaginatedBook || !bookViewportRef.current || !bookArticleRef.current) return;
    const viewportEl = bookViewportRef.current;
    const articleEl = bookArticleRef.current;
    // Regla crítica Apariencia: Math.floor sobre getBoundingClientRect().width para evitar desbordes subpíxel
    const viewportWidth = Math.floor(viewportEl.getBoundingClientRect().width);
    if (viewportWidth <= 0) return;

    const computed = window.getComputedStyle(articleEl);
    const parsedGap = parseFloat(computed.columnGap);
    const columnGap = Number.isFinite(parsedGap) ? parsedGap : 48;

    setBookMetrics({ viewportWidth, columnGap });

    requestAnimationFrame(() => {
      if (!bookArticleRef.current) return;
      const scrollW = bookArticleRef.current.scrollWidth;
      const stride = viewportWidth + columnGap;
      const calculatedSpreads = Math.max(1, Math.ceil((scrollW - 4) / stride));
      setTotalSpreads(calculatedSpreads);
      setSpreadIndex((prev) => Math.min(prev, calculatedSpreads - 1));
    });
  }, [isPaginatedBook]);

  useEffect(() => {
    if (!isPaginatedBook || !bookViewportRef.current) return;
    recalculateBookMetrics();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => recalculateBookMetrics())
        : null;
    observer?.observe(bookViewportRef.current);

    const handleCaptureLoad = () => recalculateBookMetrics();
    window.addEventListener('load', handleCaptureLoad, true);

    return () => {
      observer?.disconnect();
      window.removeEventListener('load', handleCaptureLoad, true);
    };
  }, [
    isPaginatedBook,
    recalculateBookMetrics,
    activeModuleId,
    activeChapterId,
    settings.fontSize,
    settings.fontFamily,
    settings.contentMargin,
    settings.lineSpacing,
    settings.showDigestiveNotes,
    recipeFilters,
  ]);

  // Navegación por teclado ArrowLeft / ArrowRight en Modo Doble Página
  useEffect(() => {
    if (!isPaginatedBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') {
        setSpreadIndex((s) => Math.max(0, s - 1));
      } else if (e.key === 'ArrowRight') {
        setSpreadIndex((s) => Math.min(totalSpreads - 1, s + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPaginatedBook, totalSpreads]);

  const handleJumpToSection = useCallback(
    (anchor: string) => {
      const el = document.getElementById(anchor);
      if (
        isPaginatedBook &&
        el &&
        bookArticleRef.current &&
        bookMetrics.viewportWidth > 0
      ) {
        const articleRect = bookArticleRef.current.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        const relLeft = elRect.left - articleRect.left;
        const stride = bookMetrics.viewportWidth + bookMetrics.columnGap;
        const targetSpread = Math.min(
          totalSpreads - 1,
          Math.max(0, Math.floor((relLeft + 8) / stride))
        );
        setSpreadIndex(targetSpread);
      } else {
        el?.scrollIntoView({ behavior: 'smooth' });
      }
      if (typeof window !== 'undefined' && window.innerWidth <= 860) {
        setSidebarOpen(false);
      }
    },
    [bookMetrics.columnGap, bookMetrics.viewportWidth, isPaginatedBook, totalSpreads]
  );

  const activeModule = modules.find((m) => m.id === activeModuleId) ?? modules[0];
  const activeChapter = activeModule.chapters.find((c) => c.id === activeChapterId);

  const articleBookStyle =
    isPaginatedBook && bookMetrics.viewportWidth > 0
      ? ({
          '--book-viewport-width': `${bookMetrics.viewportWidth}px`,
          '--book-col-width': `${Math.max(
            260,
            Math.floor((bookMetrics.viewportWidth - bookMetrics.columnGap - 2) / 2)
          )}px`,
          transform: `translateX(-${
            spreadIndex * (bookMetrics.viewportWidth + bookMetrics.columnGap)
          }px)`,
        } as React.CSSProperties)
      : undefined;

  return (
    <div
      className={`app-shell ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}
    >
      <Sidebar
        modules={modules}
        activeModuleId={activeModuleId}
        activeChapterId={activeChapterId}
        isBookshelf={isBookshelf}
        modulesExpanded={modulesExpanded}
        onToggleModulesExpanded={setModulesExpanded}
        onSelectModule={(modId) => {
          const mod = modules.find((m) => m.id === modId);
          navigateTo(modId, mod?.chapters[0]?.id);
        }}
        onSelectChapter={(modId, chapId) => navigateTo(modId, chapId)}
        onOpenBookshelf={() => {
          setIsBookshelf(true);
          if (typeof window !== 'undefined' && window.innerWidth <= 860) {
            setSidebarOpen(false);
          }
        }}
        tocHeadings={tocHeadings}
        chapterTocExpanded={chapterTocExpanded}
        onUpdateChapterTocExpanded={handleUpdateChapterTocExpanded}
        onJumpToSection={handleJumpToSection}
        onGlobalRecipeSearch={(q) => {
          setRecipeFilters({
            query: q,
            categoryId: null,
            tagId: null,
            utensilId: null,
            cookbookId: null,
            maxMinutes: null,
          });
          navigateTo('recetas', 'explorar');
        }}
      />

      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="main-column">
        <TopBar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          isBookshelf={isBookshelf}
          onOpenBookshelf={() => setIsBookshelf(true)}
          settings={settings}
          onChangeSettings={setSettings}
          settingsOpen={settingsOpen}
          onToggleSettings={setSettingsOpen}
          breadcrumbModuleTitle={
            isBookshelf ? 'Biblioteca e Inicio Familiar' : activeModule.title
          }
          breadcrumbItemTitle={isBookshelf ? '' : activeChapter?.title ?? ''}
        />

        <main
          className={`reader-workspace ${isPaginatedBook ? 'is-paginated-book' : ''}`}
        >
          <div ref={bookViewportRef} className="book-viewport">
            <div
              ref={bookArticleRef}
              className="reader-article"
              style={articleBookStyle}
            >
              {isBookshelf ? (
                <BookshelfHome modules={modules} onNavigate={navigateTo} />
              ) : activeModuleId === 'recetas' ? (
                <RecipesView
                  activeChapterId={activeChapterId}
                  filters={recipeFilters}
                  onChangeFilters={setRecipeFilters}
                  onSelectRecipe={(recipeId) => navigateTo('recetas', recipeId)}
                  onBackToCatalog={() => navigateTo('recetas', 'explorar')}
                  onOpenCookbook={(cookbookId) => navigateTo('recetarios', cookbookId)}
                  showDigestiveNotes={settings.showDigestiveNotes}
                  checkedMap={checkedMap}
                  onToggleCheck={handleToggleCheck}
                  onClearChecksWithPrefix={handleClearChecksWithPrefix}
                />
              ) : activeModuleId === 'planificador' ? (
                <MealPlannerView
                  activeChapterId={activeChapterId}
                  onSelectDayChapter={(dayId) => navigateTo('planificador', dayId)}
                  onOpenRecipe={(recipeId) => navigateTo('recetas', recipeId)}
                  onOpenShoppingList={() =>
                    navigateTo('compras', 'compra-semanal-completa')
                  }
                />
              ) : activeModuleId === 'compras' ? (
                <ShoppingListsView
                  activeChapterId={activeChapterId}
                  onSelectList={(listId) => navigateTo('compras', listId)}
                  checkedMap={checkedMap}
                  onToggleCheck={handleToggleCheck}
                  onClearChecksWithPrefix={handleClearChecksWithPrefix}
                />
              ) : activeModuleId === 'recetarios' ? (
                <CookbooksView
                  activeChapterId={activeChapterId}
                  onSelectCookbook={(cbId) => navigateTo('recetarios', cbId)}
                  onOpenRecipe={(recipeId) => navigateTo('recetas', recipeId)}
                />
              ) : activeModuleId === 'organizadores' ? (
                <OrganizersView
                  activeChapterId={activeChapterId}
                  onSelectOrganizerTab={(tabId) => navigateTo('organizadores', tabId)}
                  onOpenRecipe={(recipeId) => navigateTo('recetas', recipeId)}
                  onJumpToFilteredCatalog={(patch) => {
                    setRecipeFilters({
                      query: '',
                      categoryId: patch.categoryId ?? null,
                      tagId: patch.tagId ?? null,
                      utensilId: patch.utensilId ?? null,
                      cookbookId: null,
                      maxMinutes: null,
                    });
                    navigateTo('recetas', 'explorar');
                  }}
                />
              ) : activeModuleId === 'plan-restricciones' ? (
                <DietaryPlanPage
                  onOpenInteractivePlanner={() =>
                    navigateTo('planificador', 'semana-completa')
                  }
                />
              ) : (
                <WellnessAwarenessPage
                  onExploreRecipes={() => navigateTo('recetas', 'explorar')}
                  onExploreDietaryPlan={() =>
                    navigateTo('plan-restricciones', 'guia-completa')
                  }
                />
              )}
            </div>
          </div>

          {isPaginatedBook && (
            <nav
              className="book-pagination-bar"
              aria-label="Paginación en modo Doble Página"
            >
              <button
                type="button"
                className="icon-btn"
                disabled={spreadIndex <= 0}
                onClick={() => setSpreadIndex((s) => Math.max(0, s - 1))}
              >
                <IconArrowLeft size={16} stroke={2} aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <span className="book-spread-indicator">
                Pliego {spreadIndex + 1} de {totalSpreads}
              </span>
              <button
                type="button"
                className="icon-btn"
                disabled={spreadIndex >= totalSpreads - 1}
                onClick={() =>
                  setSpreadIndex((s) => Math.min(totalSpreads - 1, s + 1))
                }
              >
                <span>Siguiente</span>
                <IconArrowRight size={16} stroke={2} aria-hidden="true" />
              </button>
            </nav>
          )}
        </main>
      </div>
    </div>
  );
};
export default App;
