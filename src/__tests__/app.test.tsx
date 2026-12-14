import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { RECIPES } from '../data/recipes';
import {
  ETHICAL_NOTICE,
  REPLACEMENT_TABLE_ROWS,
  RESTRICTIONS_NO_COMER,
} from '../data/dietaryGuide';

describe('Mesa & Salud Familiar — Integración Apariencia, Mealie y Guías', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('sincroniza temas, acentos, fuentes, escala dual y modo doble página desde el menú Apariencia', () => {
    render(<App />);

    const appearanceBtn = screen.getByRole('button', { name: 'Apariencia' });
    fireEvent.click(appearanceBtn);

    const dialog = screen.getByRole('dialog', {
      name: /Ajustes de apariencia y lectura/i,
    });
    expect(dialog).toBeTruthy();

    // Cambiar a tema Salvia, acento Esmeralda, fuente Lora, tamaño XL y Doble Página
    fireEvent.click(within(dialog).getByRole('radio', { name: /Salvia/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('sage');

    fireEvent.click(within(dialog).getByRole('radio', { name: 'Esmeralda' }));
    expect(document.documentElement.getAttribute('data-accent')).toBe('emerald');

    fireEvent.click(within(dialog).getByRole('radio', { name: /Lora/i }));
    expect(document.documentElement.getAttribute('data-font')).toBe('serif');

    fireEvent.click(within(dialog).getByRole('radio', { name: 'XL' }));
    expect(document.documentElement.getAttribute('data-size')).toBe('xl');
    expect(document.body.getAttribute('data-ui-scale')).toBe('xl');

    fireEvent.click(within(dialog).getByRole('radio', { name: 'Doble Página' }));
    expect(document.documentElement.getAttribute('data-page-layout')).toBe('double');

    // Light-dismiss con Escape
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: /Ajustes de apariencia y lectura/i })
    ).toBeNull();
  });

  it('auto-pliega el selector inteligente de módulos dejando solo el módulo activo accesible', () => {
    render(<App />);

    const switcher = screen.getByRole('region', { name: 'Selector de módulos' });
    expect(switcher.classList.contains('is-expanded')).toBe(true);

    // Seleccionar módulo "Plan Alimentario y Restricciones" en el sidebar
    const planModuleBtn = within(switcher).getByRole('button', {
      name: 'Plan Alimentario y Restricciones',
    });
    fireEvent.click(planModuleBtn);

    // Se auto-pliega mostrando solo el activo accesible y ocultando los inactivos con aria-hidden + tabIndex=-1
    expect(switcher.classList.contains('is-expanded')).toBe(false);
    const allPills = switcher.querySelectorAll('.module-pill');
    const activePills = switcher.querySelectorAll('.module-pill.active');
    expect(activePills.length).toBe(1);

    allPills.forEach((pill) => {
      if (!pill.classList.contains('active')) {
        expect(pill.getAttribute('aria-hidden')).toBe('true');
        expect(pill.getAttribute('tabindex')).toBe('-1');
      }
    });
  });

  it('conserva íntegramente Plan Alimentario, Tabla de Reemplazos, Restricciones y Aviso Ético', () => {
    render(<App />);

    const switcher = screen.getByRole('region', { name: 'Selector de módulos' });
    fireEvent.click(
      within(switcher).getByRole('button', { name: 'Plan Alimentario y Restricciones' })
    );

    expect(
      screen.getByRole('heading', { name: /Plan Alimentario y Guía de Objetivos/i })
    ).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: /Tabla de Reemplazos Alimentarios/i })
    ).toBeTruthy();

    // Verifica las 15 restricciones "No comer" conservadas dentro de la sección de restricciones
    const restrictionsSection = document.getElementById('restricciones-alimentarias')!;
    expect(restrictionsSection).toBeTruthy();
    for (const prohibitedText of RESTRICTIONS_NO_COMER) {
      expect(within(restrictionsSection).getByText(prohibitedText)).toBeTruthy();
    }

    // Verifica "Permitido" y Aviso ético completo con sus 17 enfermedades y cita de 1988
    expect(
      screen.getByText('Permitido: Si come pan y fideos deben ser sin gluten.')
    ).toBeTruthy();
    expect(screen.getByText(ETHICAL_NOTICE.introParagraph)).toBeTruthy();
    for (const disease of ETHICAL_NOTICE.diseases) {
      expect(screen.getByText(disease)).toBeTruthy();
    }
    expect(screen.getByText(ETHICAL_NOTICE.closingQuote)).toBeTruthy();
    expect(REPLACEMENT_TABLE_ROWS.length).toBe(15);
  });

  it('muestra el apartado de concienciación con referencias a gutmicrobiotaforhealth.com/es/', () => {
    render(<App />);

    const switcher = screen.getByRole('region', { name: 'Selector de módulos' });
    fireEvent.click(
      within(switcher).getByRole('button', { name: 'Alimentarse Bien y Microbiota' })
    );

    expect(
      screen.getByRole('heading', {
        name: /Alimentarse bien es cultivar salud, calma digestiva y vitalidad compartida/i,
      })
    ).toBeTruthy();

    const gmfhLinks = screen
      .getAllByRole('link')
      .filter((a) =>
        a.getAttribute('href')?.startsWith('https://www.gutmicrobiotaforhealth.com/es/')
      );
    expect(gmfhLinks.length).toBeGreaterThanOrEqual(4);
  });

  it('permite filtrar recetas por organizadores y escalar porciones dinámicamente', () => {
    render(<App />);

    // Filtrar por etiqueta Legumbre Pelada "Martini"
    fireEvent.click(screen.getByRole('button', { name: 'Legumbre Pelada "Martini"' }));
    expect(screen.getByText(/Mostrando/i).textContent).toContain('Mostrando 1 de');

    // Abrir la receta de lentejas Martini desde el área principal
    const main = screen.getByRole('main');
    fireEvent.click(
      within(main).getByRole('button', {
        name: /Guiso Cremoso de Lentejas Rojas Peladas/i,
      })
    );

    expect(screen.getByText('4 porciones')).toBeTruthy();
    expect(screen.getByText(/1 ½ tazas/i)).toBeTruthy();

    // Escalar de 4 a 8 porciones (doble: 1.5 -> 3 tazas)
    const plusBtn = screen.getByRole('button', { name: 'Aumentar porciones' });
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);
    fireEvent.click(plusBtn);

    expect(screen.getByText('8 porciones')).toBeTruthy();
    expect(screen.getByText(/3 tazas/i)).toBeTruthy();
  });

  it('garantiza que ninguna receta use ingredientes prohibidos como trigo, cerdo, lácteos o cítricos', () => {
    const bannedPatterns = [
      /\bcerdo\b/i,
      /\btocino\b/i,
      /\bsalame\b/i,
      /\bmortadela\b/i,
      /\bvienesas\b/i,
      /\bqueso\b/i,
      /\bmantequilla\b/i,
      /\byogur\b/i,
      /\bchocolate\b/i,
      /\bcacao\b/i,
      /\bchoclo\b/i,
      /\brepollo\b/i,
      /\bbrócoli\b/i,
      /\bcoliflor\b/i,
      /\balcachofa\b/i,
      /\bmostaza\b/i,
      /\bgaseosa\b/i,
      /\bkiwi\b/i,
    ];

    for (const recipe of RECIPES) {
      for (const ing of recipe.ingredients) {
        for (const regex of bannedPatterns) {
          expect(ing.name).not.toMatch(regex);
        }
      }
    }
  });
});
