import React, { useMemo, useState } from 'react';
import { SupermarketAisle } from '../core/types';
import { SHOPPING_LISTS } from '../data/shoppingLists';
import {
  IconCheck,
  IconRefresh,
  IconShieldHeart,
  IconShoppingCart,
} from '../icons';

interface ShoppingListsViewProps {
  activeChapterId: string;
  onSelectList: (listId: string) => void;
  checkedMap: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onClearChecksWithPrefix: (prefix: string) => void;
}

const AISLE_ORDER: SupermarketAisle[] = [
  'Frutas y Verduras Permitidas',
  'Carnes Blancas, Pescados y Huevos',
  'Despensa Certificada Sin Gluten',
  'Bebidas Vegetales e Infusiones',
  'Hierbas Suaves, Semillas y Aceites',
];

export const ShoppingListsView: React.FC<ShoppingListsViewProps> = ({
  activeChapterId,
  onSelectList,
  checkedMap,
  onToggleCheck,
  onClearChecksWithPrefix,
}) => {
  const [hideChecked, setHideChecked] = useState(false);

  const activeList =
    SHOPPING_LISTS.find((l) => l.id === activeChapterId) ?? SHOPPING_LISTS[0];

  const prefix = `shop:${activeList.id}:`;

  const completedCount = activeList.items.filter(
    (item) => checkedMap[`${prefix}${item.id}`]
  ).length;
  const totalCount = activeList.items.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const groupedByAisle = useMemo(() => {
    return AISLE_ORDER.map((aisle) => {
      const aisleItems = activeList.items.filter((item) => {
        if (item.aisle !== aisle) return false;
        if (hideChecked && checkedMap[`${prefix}${item.id}`]) return false;
        return true;
      });
      return { aisle, items: aisleItems };
    }).filter((group) => group.items.length > 0);
  }, [activeList, checkedMap, hideChecked, prefix]);

  return (
    <div>
      <section className="editorial-hero" id="resumen-lista">
        <span className="editorial-kicker">
          <IconShoppingCart size={14} stroke={2} aria-hidden="true" />
          <span>Listas de Compras por Pasillos · Modo Supermercado</span>
        </span>
        <h1 className="editorial-title">{activeList.title}</h1>
        <p className="editorial-lead">{activeList.description}</p>

        <div className="filter-chip-row" style={{ marginTop: '1rem' }}>
          {SHOPPING_LISTS.map((list) => (
            <button
              key={list.id}
              type="button"
              className={`chip-btn ${list.id === activeList.id ? 'active' : ''}`}
              onClick={() => onSelectList(list.id)}
            >
              {list.title}
            </button>
          ))}
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <div className="table-section-toolbar" style={{ marginBottom: '0.35rem' }}>
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              Progreso en tu dispositivo: {completedCount} de {totalCount} productos (
              {progressPct}%) — {activeList.householdScale}
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip-btn ${hideChecked ? 'active' : ''}`}
                onClick={() => setHideChecked((v) => !v)}
              >
                {hideChecked ? 'Mostrando solo pendientes' : 'Ocultar marcados'}
              </button>
              {completedCount > 0 && (
                <button
                  type="button"
                  className="settings-reset-btn"
                  onClick={() => onClearChecksWithPrefix(prefix)}
                >
                  <IconRefresh size={14} stroke={2} aria-hidden="true" />
                  <span>Reiniciar lista</span>
                </button>
              )}
            </div>
          </div>
          <div className="shopping-progress-bar" aria-hidden="true">
            <div
              className="shopping-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      <div className="allowed-glutenfree-banner">
        <IconShieldHeart size={22} stroke={2} aria-hidden="true" />
        <span>
          Regla de oro al comprar: verificar siempre el sello certificado{' '}
          <strong>Sin Gluten</strong> (libre de trigo) y revisar ingredientes para descartar
          leche, suero lácteo, maní, pimentón o mostaza ocultos.
        </span>
      </div>

      <div className="aisles-grid">
        {groupedByAisle.map((group, idx) => (
          <section
            key={group.aisle}
            id={`pasillo-${idx + 1}`}
            className="aisle-card"
          >
            <h2 className="aisle-title">
              <span>{group.aisle}</span>
              <span className="module-badge">{group.items.length}</span>
            </h2>
            <ul className="shopping-aisle-list">
              {group.items.map((item) => {
                const key = `${prefix}${item.id}`;
                const isChecked = Boolean(checkedMap[key]);
                return (
                  <li key={item.id}>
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
                        <span className="ingredient-qty">{item.quantity}</span>
                        <span>{item.name}</span>
                        {item.verificationNote && (
                          <span className="ingredient-note">{item.verificationNote}</span>
                        )}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
