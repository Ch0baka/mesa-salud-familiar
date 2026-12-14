/**
 * Directorio exclusivo y curado de íconos vectoriales de Tabler Icons (MIT License - https://github.com/tabler/tabler-icons)
 * Regla Apariencia: Prohibido mezclar emojis en botones UI o instalar librerías externas de íconos.
 */
import React from 'react';

export interface TablerIconProps extends Omit<React.SVGProps<SVGSVGElement>, 'stroke'> {
  size?: number | string;
  stroke?: number | string;
}

function createTablerIcon(
  iconName: string,
  paths: string[]
): React.FC<TablerIconProps> {
  const IconComponent: React.FC<TablerIconProps> = ({
    size = 18,
    stroke = 1.85,
    className = '',
    ...rest
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`tabler-icon tabler-icon-${iconName} ${className}`.trim()}
      {...rest}
    >
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
  IconComponent.displayName = `Icon(${iconName})`;
  return IconComponent;
}

// 1. Biblioteca / Estantería de módulos
export const IconBooks = createTablerIcon('books', [
  'M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14',
  'M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14',
  'M5 8h4',
  'M9 16h4',
  'M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041',
  'M14 9l4 -1',
  'M16 16l3.923 -.98',
]);

// 2. Manual o guía científica externa
export const IconBook2 = createTablerIcon('book-2', [
  'M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12',
  'M19 16h-12a2 2 0 0 0 -2 2',
  'M9 8h6',
]);

// 3. Menú Apariencia / Tipografía
export const IconTypography = createTablerIcon('typography', [
  'M4 20l3 0',
  'M14 20l7 0',
  'M6.9 15l6.9 0',
  'M10.2 6.3l5.8 13.7',
  'M5 20l6 -16l2 0l7 16',
]);

// 4. Plegar barra lateral
export const IconLayoutSidebarLeftCollapse = createTablerIcon(
  'layout-sidebar-left-collapse',
  [
    'M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12',
    'M9 4v16',
    'M15 10l-2 2l2 2',
  ]
);

// 5. Desplegar barra lateral
export const IconLayoutSidebarLeftExpand = createTablerIcon(
  'layout-sidebar-left-expand',
  [
    'M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12',
    'M9 4v16',
    'M14 10l2 2l-2 2',
  ]
);

// 6. Página / capítulo anterior
export const IconArrowLeft = createTablerIcon('arrow-left', [
  'M5 12l14 0',
  'M5 12l6 6',
  'M5 12l6 -6',
]);

// 7. Página / capítulo siguiente
export const IconArrowRight = createTablerIcon('arrow-right', [
  'M5 12l14 0',
  'M13 18l6 -6',
  'M13 6l6 6',
]);

// 8. Gorro de Chef / Recetas
export const IconChefHat = createTablerIcon('chef-hat', [
  'M12 3c1.918 0 3.52 1.35 3.91 3.151a4 4 0 0 1 2.09 7.723l0 7.126h-12v-7.126a4 4 0 1 1 2.092 -7.723a4 4 0 0 1 3.908 -3.151z',
  'M6.161 17.009l11.839 -.009',
]);

// 9. Utensilios de cocina
export const IconToolsKitchen2 = createTablerIcon('tools-kitchen-2', [
  'M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12zm0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3',
]);

// 10. Planificador / Calendario
export const IconCalendarEvent = createTablerIcon('calendar-event', [
  'M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z',
  'M16 3l0 4',
  'M8 3l0 4',
  'M4 11l16 0',
  'M8 15h2v2h-2z',
]);

// 11. Cesta / Lista de compras
export const IconShoppingCart = createTablerIcon('shopping-cart', [
  'M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  'M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  'M17 17h-11v-14h-2',
  'M6 5l14 1l-1 7h-13',
]);

// 12. Recetarios / Cuaderno
export const IconNotebook = createTablerIcon('notebook', [
  'M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-11a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1m3 0v18',
  'M13 8l2 0',
  'M13 12l2 0',
]);

// 13. Categorías / Organizadores
export const IconCategory = createTablerIcon('category', [
  'M4 4h6v6h-6z',
  'M14 4h6v6h-6z',
  'M4 14h6v6h-6z',
  'M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
]);

// 14. Etiquetas (Tags)
export const IconTag = createTablerIcon('tag', [
  'M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  'M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z',
]);

// 15. Escudo Salud / Plan Alimentario
export const IconShieldHeart = createTablerIcon('shield-heart', [
  'M12 21a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12.01 12.01 0 0 1 .378 5',
  'M18 22l3.35 -3.284a2.143 2.143 0 0 0 .005 -3.071a2.242 2.242 0 0 0 -3.129 -.006l-.224 .22l-.223 -.22a2.242 2.242 0 0 0 -3.128 -.006a2.143 2.143 0 0 0 -.006 3.071l3.355 3.296z',
]);

// 16. Hoja / Microbiota / Bienestar
export const IconLeaf = createTablerIcon('leaf', [
  'M5 21c.5 -4.5 2.5 -8 7 -10',
  'M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3z',
]);

// 17. Buscador
export const IconSearch = createTablerIcon('search', [
  'M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',
  'M21 21l-6 -6',
]);

// 18. Cerrar / Limpiar
export const IconX = createTablerIcon('x', [
  'M18 6l-12 12',
  'M6 6l12 12',
]);

// 19. Check
export const IconCheck = createTablerIcon('check', [
  'M5 12l5 5l10 -10',
]);

// 20. Círculo Check (Permitido)
export const IconCircleCheck = createTablerIcon('circle-check', [
  'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
  'M9 12l2 2l4 -4',
]);

// 21. Prohibido / No comer
export const IconBan = createTablerIcon('ban', [
  'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
  'M5.7 5.7l12.6 12.6',
]);

// 22. Alerta / Aviso Ético
export const IconAlertTriangle = createTablerIcon('alert-triangle', [
  'M12 9v4',
  'M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z',
  'M12 16h.01',
]);

// 23. Reloj / Tiempo
export const IconClock = createTablerIcon('clock', [
  'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
  'M12 7l0 5l3 3',
]);

// 24. Usuarios / Familia / Porciones
export const IconUsers = createTablerIcon('users', [
  'M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2',
  'M16 3.13a4 4 0 0 1 0 7.75',
  'M21 21v-2a4 4 0 0 0 -3 -3.85',
]);

// 25. Más (escalar porciones)
export const IconPlus = createTablerIcon('plus', [
  'M12 5l0 14',
  'M5 12l14 0',
]);

// 26. Menos (escalar porciones)
export const IconMinus = createTablerIcon('minus', [
  'M5 12l14 0',
]);

// 27. Restablecer
export const IconRefresh = createTablerIcon('refresh', [
  'M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4',
  'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4',
]);

// 28. Ampliar Tabla (TableModal)
export const IconArrowsMaximize = createTablerIcon('arrows-maximize', [
  'M16 4l4 0l0 4',
  'M14 10l6 -6',
  'M8 20l-4 0l0 -4',
  'M4 20l6 -6',
  'M16 20l4 0l0 -4',
  'M14 14l6 6',
  'M8 4l-4 0l0 4',
  'M4 4l6 6',
]);

// 29. Enlace externo
export const IconExternalLink = createTablerIcon('external-link', [
  'M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6',
  'M11 13l9 -9',
  'M15 4h5v5',
]);

// 30. Imprimir vista limpia
export const IconPrinter = createTablerIcon('printer', [
  'M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2',
  'M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4',
  'M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z',
]);

// 31. Filtro
export const IconFilter = createTablerIcon('filter', [
  'M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z',
]);

// 32. Corazón / Familia
export const IconHeart = createTablerIcon('heart', [
  'M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572',
]);

// 33. Destello / Consejo digestivo
export const IconSparkles = createTablerIcon('sparkles', [
  'M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z',
]);
