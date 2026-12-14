import React, { useMemo, useState } from 'react';
import {
  ETHICAL_NOTICE,
  REPLACEMENTS_INTRO,
  REPLACEMENT_TABLE_ROWS,
  RESTRICTIONS_NO_COMER,
  RESTRICTIONS_PERMITIDO,
  SHORT_TERM_OBJECTIVES,
  VERBATIM_WEEKLY_MENU,
  WEEKLY_MENU_NOTE,
} from '../data/dietaryGuide';
import {
  IconAlertTriangle,
  IconArrowsMaximize,
  IconBan,
  IconCalendarEvent,
  IconCircleCheck,
  IconSearch,
  IconShieldHeart,
  IconX,
} from '../icons';
import { TableModal } from './TableModal';

interface DietaryPlanPageProps {
  onOpenInteractivePlanner: () => void;
}

export const DietaryPlanPage: React.FC<DietaryPlanPageProps> = ({
  onOpenInteractivePlanner,
}) => {
  const [tableQuery, setTableQuery] = useState('');
  const [tableModalOpen, setTableModalOpen] = useState(false);

  const filteredRows = useMemo(() => {
    const needle = tableQuery.trim().toLowerCase();
    if (!needle) return REPLACEMENT_TABLE_ROWS;
    return REPLACEMENT_TABLE_ROWS.filter(
      (row) =>
        row.prohibited.toLowerCase().includes(needle) ||
        (row.prohibitedDetail && row.prohibitedDetail.toLowerCase().includes(needle)) ||
        row.allowedReplacement.toLowerCase().includes(needle) ||
        row.preparationNotes.toLowerCase().includes(needle)
    );
  }, [tableQuery]);

  const renderReplacementsTable = (captionId: string, unbounded = false) => (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className={`table-wrapper ${unbounded ? 'is-unbounded' : ''}`}
    >
      <table className="replacements-table">
        <caption id={captionId}>{REPLACEMENTS_INTRO}</caption>
        <thead>
          <tr>
            <th scope="col">Alimento Prohibido</th>
            <th scope="col">Alternativa de Reemplazo Permitida</th>
            <th scope="col">Notas de Preparación / Uso</th>
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row) => (
            <tr key={row.prohibited}>
              <th scope="row">
                <strong>{row.prohibited}</strong>
                {row.prohibitedDetail ? ` ${row.prohibitedDetail}` : ''}
              </th>
              <td className="replacement-allowed-cell">{row.allowedReplacement}</td>
              <td className="replacement-notes-cell">{row.preparationNotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <section className="editorial-hero">
        <span className="editorial-kicker">
          <IconShieldHeart size={14} stroke={2} aria-hidden="true" />
          <span>Documento Oficial Conservado · Consulta Familiar</span>
        </span>
        <h1 className="editorial-title">
          Plan Alimentario, Guía de Objetivos y Restricciones Alimentarias
        </h1>
        <p className="editorial-lead">
          Referencia completa e íntegra de los objetivos digestivos, la tabla de reemplazos
          seguros, el menú semanal base, la lista estricta de alimentos excluidos y el aviso ético.
        </p>
      </section>

      {/* ====================================================================
          PARTE 1: PLAN ALIMENTARIO Y GUÍA DE OBJETIVOS
          ==================================================================== */}
      <section className="guide-section-block" id="plan-alimentario-objetivos">
        <h2>
          <IconShieldHeart size={22} stroke={2} aria-hidden="true" />
          <span>Plan Alimentario y Guía de Objetivos</span>
        </h2>

        <h3 id="objetivos-corto-plazo" style={{ marginTop: '0.75rem' }}>
          Objetivos a Corto Plazo
        </h3>

        <div className="objectives-grid">
          {SHORT_TERM_OBJECTIVES.map((obj) => (
            <div key={obj.number} className="objective-card">
              <span className="objective-num">{obj.number}</span>
              <p style={{ margin: 0 }}>
                <strong>{obj.title}</strong> {obj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TABLA DE REEMPLAZOS ALIMENTARIOS */}
      <section className="guide-section-block" id="tabla-reemplazos">
        <div className="table-section-toolbar">
          <h2 style={{ margin: 0 }}>Tabla de Reemplazos Alimentarios</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTableModalOpen(true)}
            title="Ampliar tabla en ventana modal para lectura cómoda"
          >
            <IconArrowsMaximize size={16} stroke={2} aria-hidden="true" />
            <span>Ampliar tabla</span>
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          {REPLACEMENTS_INTRO}
        </p>

        <div className="filter-search-row" style={{ marginBottom: '0.95rem' }}>
          <div className="filter-search-wrap">
            <IconSearch
              size={16}
              stroke={2}
              style={{ position: 'absolute', left: '0.8rem', color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              className="filter-search-input"
              placeholder="Filtrar ingrediente prohibido o reemplazo (ej. chocolate, lácteos, cítricos, maní)..."
              aria-label="Filtrar tabla de reemplazos alimentarios"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
            />
            {tableQuery && (
              <button
                type="button"
                className="sidebar-search-clear"
                onClick={() => setTableQuery('')}
                aria-label="Limpiar búsqueda en tabla"
              >
                <IconX size={15} stroke={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {renderReplacementsTable('tabla-reemplazos-caption')}
      </section>

      {/* MENÚ SEMANAL DE LA GUÍA */}
      <section className="guide-section-block" id="menu-semanal-guia">
        <div className="table-section-toolbar">
          <h2 style={{ margin: 0 }}>
            Menú Semanal (Sin gluten, sin lácteos animales, sin irritantes)
          </h2>
          <button type="button" className="icon-btn" onClick={onOpenInteractivePlanner}>
            <IconCalendarEvent size={16} stroke={2} aria-hidden="true" />
            <span>Ver en Planificador con Recetas</span>
          </button>
        </div>

        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
          {WEEKLY_MENU_NOTE}
        </p>

        <div className="verbatim-weekly-grid">
          {VERBATIM_WEEKLY_MENU.map((dayItem) => (
            <div key={dayItem.day} className="verbatim-day-card">
              <h3>{dayItem.day}</h3>
              <ul>
                <li>
                  <strong>Desayuno:</strong> {dayItem.desayuno}
                </li>
                <li>
                  <strong>Almuerzo:</strong> {dayItem.almuerzo}
                </li>
                <li>
                  <strong>Cena:</strong> {dayItem.cena}
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          PARTE 2: RESTRICCIONES ALIMENTARIAS Y AVISO ÉTICO
          ==================================================================== */}
      <section className="guide-section-block" id="restricciones-alimentarias">
        <h2>
          <IconBan size={22} stroke={2} aria-hidden="true" />
          <span>Restricciones alimentarias</span>
        </h2>

        <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>No comer:</p>

        <ul className="prohibited-grid">
          {RESTRICTIONS_NO_COMER.map((item) => (
            <li key={item} className="prohibited-item">
              <IconBan size={17} stroke={2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="allowed-glutenfree-banner" id="permitido-sin-gluten">
          <IconCircleCheck size={22} stroke={2} aria-hidden="true" />
          <span>{RESTRICTIONS_PERMITIDO}</span>
        </div>

        {/* AVISO ÉTICO CONSERVADO ÍNTEGRAMENTE */}
        <div className="ethical-notice-box" id="aviso-etico">
          <h3>
            <IconAlertTriangle size={21} stroke={2} aria-hidden="true" />
            <span>{ETHICAL_NOTICE.heading}</span>
          </h3>

          <p>{ETHICAL_NOTICE.introParagraph}</p>

          <ul className="ethical-conditions-list">
            {ETHICAL_NOTICE.diseases.map((disease) => (
              <li key={disease}>{disease}</li>
            ))}
          </ul>

          <blockquote className="ethical-quote">
            {ETHICAL_NOTICE.closingQuote}
          </blockquote>
        </div>
      </section>

      {/* Modal de ampliación para lectura cómoda (especialmente útil en modo Doble Página) */}
      <TableModal
        open={tableModalOpen}
        title="Tabla de Reemplazos Alimentarios (Vista Ampliada)"
        subtitle="Plan Alimentario y Guía de Objetivos"
        onClose={() => setTableModalOpen(false)}
      >
        {renderReplacementsTable('tabla-reemplazos-modal-caption', true)}
      </TableModal>
    </div>
  );
};
