import React, { useEffect, useRef } from 'react';
import { ReaderSettings } from '../core/types';
import {
  IconBooks,
  IconBook2,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconPrinter,
  IconTypography,
} from '../icons';
import { SettingsMenu } from './SettingsMenu';

interface TopBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  isBookshelf: boolean;
  onOpenBookshelf: () => void;
  settings: ReaderSettings;
  onChangeSettings: React.Dispatch<React.SetStateAction<ReaderSettings>>;
  settingsOpen: boolean;
  onToggleSettings: React.Dispatch<React.SetStateAction<boolean>>;
  breadcrumbModuleTitle: string;
  breadcrumbItemTitle: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  sidebarOpen,
  onToggleSidebar,
  isBookshelf,
  onOpenBookshelf,
  settings,
  onChangeSettings,
  settingsOpen,
  onToggleSettings,
  breadcrumbModuleTitle,
  breadcrumbItemTitle,
}) => {
  const settingsContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!settingsOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        settingsContainerRef.current &&
        !settingsContainerRef.current.contains(event.target as Node)
      ) {
        onToggleSettings(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggleSettings(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [settingsOpen, onToggleSettings]);

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <button
          type="button"
          className="icon-btn hamburger-btn"
          onClick={onToggleSidebar}
          title={sidebarOpen ? 'Ocultar menú lateral' : 'Mostrar menú lateral'}
          aria-label={sidebarOpen ? 'Ocultar menú lateral' : 'Mostrar menú lateral'}
          aria-expanded={sidebarOpen}
        >
          {sidebarOpen ? (
            <IconLayoutSidebarLeftCollapse size={18} stroke={2} aria-hidden="true" />
          ) : (
            <IconLayoutSidebarLeftExpand size={18} stroke={2} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className={`icon-btn back-library-btn ${isBookshelf ? 'active' : ''}`}
          onClick={onOpenBookshelf}
          title="Ir a Inicio Familiar y Biblioteca"
          aria-label="Biblioteca"
        >
          <IconBooks size={17} stroke={2} aria-hidden="true" />
          <span className="btn-label-text">Biblioteca</span>
        </button>

        <div className="top-bar-actions" role="group" aria-label="Herramientas de lectura">
          <a
            href="https://www.gutmicrobiotaforhealth.com/es/"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn manual-link-btn"
            aria-label="Portal científico Gut Microbiota for Health"
            title="Visitar Gut Microbiota for Health en español"
          >
            <IconBook2 size={17} stroke={2} aria-hidden="true" />
            <span className="btn-label-text btn-label-hide-mobile">Microbiota GMFH</span>
          </a>

          {!isBookshelf && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => window.print()}
              aria-label="Imprimir página actual"
              title="Imprimir receta, menú o lista de compras"
            >
              <IconPrinter size={17} stroke={2} aria-hidden="true" />
              <span className="btn-label-text btn-label-hide-mobile">Imprimir</span>
            </button>
          )}

          <div ref={settingsContainerRef} className="settings-trigger-wrap">
            <button
              type="button"
              className={`icon-btn ${settingsOpen ? 'active' : ''}`}
              onClick={() => onToggleSettings((v) => !v)}
              aria-expanded={settingsOpen}
              aria-label="Apariencia"
              title="Ajustes de apariencia y lectura"
            >
              <IconTypography size={17} stroke={2} aria-hidden="true" />
              <span className="btn-label-text">Apariencia</span>
            </button>

            {settingsOpen && (
              <SettingsMenu settings={settings} onChange={onChangeSettings} />
            )}
          </div>
        </div>
      </div>

      <div className="breadcrumb breadcrumb-trailing">
        <span className="breadcrumb-module">{breadcrumbModuleTitle}</span>
        {breadcrumbItemTitle && (
          <>
            <span className="breadcrumb-sep"> / </span>
            <strong>{breadcrumbItemTitle}</strong>
          </>
        )}
      </div>
    </header>
  );
};
