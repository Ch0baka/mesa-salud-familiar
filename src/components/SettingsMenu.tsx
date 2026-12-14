import React from 'react';
import {
  AccentColorOption,
  ContentMarginOption,
  FontFamilyOption,
  FontSizeScale,
  LineSpacingOption,
  PageLayoutOption,
  ReaderSettings,
  ThemeMode,
} from '../core/types';
import { DEFAULT_READER_SETTINGS } from '../core/settings';
import { IconRefresh } from '../icons';

interface SettingsMenuProps {
  settings: ReaderSettings;
  onChange: React.Dispatch<React.SetStateAction<ReaderSettings>>;
}

const THEME_OPTIONS: Array<{ id: ThemeMode; label: string; swatch: string }> = [
  { id: 'dark', label: 'Oscuro', swatch: '#0c0e12' },
  { id: 'oled', label: 'OLED', swatch: '#000000' },
  { id: 'slate', label: 'Noche Azul', swatch: '#0f172a' },
  { id: 'light', label: 'Claro', swatch: '#faf8f5' },
  { id: 'sepia', label: 'Sepia', swatch: '#f4ecd8' },
  { id: 'sage', label: 'Salvia', swatch: '#edf2ed' },
];

const ACCENT_OPTIONS: Array<{ id: AccentColorOption; label: string; swatch: string }> = [
  { id: 'sony', label: 'Sony Alpha', swatch: '#ea580c' },
  { id: 'blue', label: 'Azul Técnico', swatch: '#3b82f6' },
  { id: 'emerald', label: 'Esmeralda', swatch: '#10b981' },
  { id: 'violet', label: 'Violeta', swatch: '#8b5cf6' },
  { id: 'rose', label: 'Carmesí', swatch: '#f43f5e' },
  { id: 'amber', label: 'Ámbar Dorado', swatch: '#f59e0b' },
  { id: 'cyan', label: 'Cian Óptico', swatch: '#06b6d4' },
  { id: 'slate', label: 'Grafito', swatch: '#64748b' },
];

const FONT_OPTIONS: Array<{ id: FontFamilyOption; label: string; sample: string }> = [
  { id: 'sans', label: 'Inter', sample: 'Sans Moderna' },
  { id: 'jakarta', label: 'Plus Jakarta', sample: 'Sans Geométrica' },
  { id: 'macos', label: 'SF Pro (macOS)', sample: 'Sistema Apple' },
  { id: 'antigravity', label: 'Antigravity', sample: 'Google / DM Sans' },
  { id: 'plex', label: 'IBM Plex Sans', sample: 'Sans Técnica' },
  { id: 'source', label: 'Source Sans 3', sample: 'Sans Editorial' },
  { id: 'serif', label: 'Lora', sample: 'Serif Editorial' },
  { id: 'merriweather', label: 'Merriweather', sample: 'Serif Clásica' },
  { id: 'literata', label: 'Literata', sample: 'Lectura Digital' },
  { id: 'newsreader', label: 'Newsreader', sample: 'Prensa Moderna' },
  { id: 'spectral', label: 'Spectral', sample: 'Pantalla Larga' },
  { id: 'mono', label: 'JetBrains Mono', sample: 'Técnica Mono' },
];

const SIZE_OPTIONS: Array<{ id: FontSizeScale; label: string }> = [
  { id: 'sm', label: 'S' },
  { id: 'md', label: 'M' },
  { id: 'lg', label: 'L' },
  { id: 'xl', label: 'XL' },
];

const MARGIN_OPTIONS: Array<{ id: ContentMarginOption; label: string }> = [
  { id: 'narrow', label: 'Estrecho' },
  { id: 'normal', label: 'Normal' },
  { id: 'wide', label: 'Amplio' },
];

const PAGE_LAYOUT_OPTIONS: Array<{ id: PageLayoutOption; label: string }> = [
  { id: 'single', label: '1 Página' },
  { id: 'double', label: 'Doble Página' },
];

const SPACING_OPTIONS: Array<{ id: LineSpacingOption; label: string }> = [
  { id: 'compact', label: 'Compacto' },
  { id: 'normal', label: 'Normal' },
  { id: 'relaxed', label: 'Amplio' },
];

export const SettingsMenu: React.FC<SettingsMenuProps> = ({ settings, onChange }) => {
  const update = <K extends keyof ReaderSettings>(key: K, value: ReaderSettings[K]) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="settings-popover" role="dialog" aria-label="Ajustes de apariencia y lectura">
      <div className="settings-header">
        <span className="settings-title">Apariencia y Lectura</span>
        <button
          type="button"
          className="settings-reset-btn"
          onClick={() => onChange({ ...DEFAULT_READER_SETTINGS })}
          title="Restaurar apariencia predeterminada"
        >
          <IconRefresh size={14} stroke={2} aria-hidden="true" />
          <span>Restaurar</span>
        </button>
      </div>

      {/* 1. Modos de color (6 temas) */}
      <div className="settings-section">
        <span className="settings-label">Modo de color</span>
        <div className="theme-grid-control" role="radiogroup" aria-label="Modo de color">
          {THEME_OPTIONS.map((theme) => {
            const active = settings.theme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`theme-option-btn ${active ? 'active' : ''}`}
                onClick={() => update('theme', theme.id)}
              >
                <span
                  className="theme-swatch-dot"
                  style={{ backgroundColor: theme.swatch }}
                  aria-hidden="true"
                />
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Color base / acento (8 opciones) */}
      <div className="settings-section">
        <span className="settings-label">Color de acento</span>
        <div className="accent-grid-control" role="radiogroup" aria-label="Color de acento">
          {ACCENT_OPTIONS.map((accent) => {
            const active = settings.accentColor === accent.id;
            return (
              <button
                key={accent.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={accent.label}
                title={accent.label}
                className={`accent-swatch-btn ${active ? 'active' : ''}`}
                style={{ '--swatch-color': accent.swatch } as React.CSSProperties}
                onClick={() => update('accentColor', accent.id)}
              />
            );
          })}
        </div>
      </div>

      {/* 3. Familias tipográficas (12 opciones) */}
      <div className="settings-section">
        <span className="settings-label">Familia tipográfica</span>
        <div className="font-grid-control" role="radiogroup" aria-label="Familia tipográfica">
          {FONT_OPTIONS.map((font) => {
            const active = settings.fontFamily === font.id;
            return (
              <button
                key={font.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`font-option-btn font-preview-${font.id} ${active ? 'active' : ''}`}
                onClick={() => update('fontFamily', font.id)}
              >
                <span className="font-option-name">{font.label}</span>
                <span className="font-option-sample">{font.sample}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Tamaño de letra dual (Contenido + Menús) */}
      <div className="settings-section">
        <span className="settings-label">Tamaño de letra (Contenido + Menús)</span>
        <div className="segmented-control" role="radiogroup" aria-label="Tamaño de letra">
          {SIZE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={settings.fontSize === opt.id}
              className={`segmented-btn ${settings.fontSize === opt.id ? 'active' : ''}`}
              onClick={() => update('fontSize', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5. Márgenes de lectura */}
      <div className="settings-section">
        <span className="settings-label">Márgenes de lectura</span>
        <div className="segmented-control" role="radiogroup" aria-label="Márgenes de lectura">
          {MARGIN_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={settings.contentMargin === opt.id}
              className={`segmented-btn ${settings.contentMargin === opt.id ? 'active' : ''}`}
              onClick={() => update('contentMargin', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6. Disposición de páginas (1 Página vs Doble Página estilo Kindle) */}
      <div className="settings-section">
        <span className="settings-label">Disposición de páginas (Escritorio)</span>
        <div className="segmented-control" role="radiogroup" aria-label="Disposición de páginas">
          {PAGE_LAYOUT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={settings.pageLayout === opt.id}
              className={`segmented-btn ${settings.pageLayout === opt.id ? 'active' : ''}`}
              onClick={() => update('pageLayout', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 7. Interlineado */}
      <div className="settings-section">
        <span className="settings-label">Interlineado</span>
        <div className="segmented-control" role="radiogroup" aria-label="Interlineado">
          {SPACING_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={settings.lineSpacing === opt.id}
              className={`segmented-btn ${settings.lineSpacing === opt.id ? 'active' : ''}`}
              onClick={() => update('lineSpacing', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 8. Toggle de dominio familiar */}
      <div className="settings-section settings-toggle-row">
        <label className="settings-toggle-label" htmlFor="toggle-digestive-notes">
          <span>Mostrar notas digestivas y consejos familiares</span>
          <input
            id="toggle-digestive-notes"
            type="checkbox"
            checked={settings.showDigestiveNotes}
            onChange={(e) => update('showDigestiveNotes', e.target.checked)}
          />
        </label>
      </div>
    </div>
  );
};
