# Mesa & Salud Familiar

Aplicación web pública de **solo lectura** orientada a toda la familia, con funciones visuales de **gestor de recetas**, **planificador semanal de comidas**, **listas de compras por pasillos**, **recetarios**, **organizadores** (inspirados en [Mealie](https://github.com/mealie-recipes/mealie)), junto con la guía oficial de **Plan Alimentario y Restricciones** y un apartado de **Concienciación sobre Alimentación Saludable y Microbiota Intestinal** con referencias a [Gut Microbiota for Health](https://www.gutmicrobiotaforhealth.com/es/).

Construida con **React 19 + TypeScript + Vite + CSS nativo** aplicando el sistema de diseño editorial **`Apariencia` (`SKILLs_RZ`)**.

## Uso local

```bash
npm install
npm run dev
```

## Cómo agregar o editar recetas, menús y listas con Antigravity

Toda la información es estática y tipada para editarla localmente mediante Antigravity, verificarla con `npm run dev` y sincronizarla con GitHub:

- `src/data/recipes.ts` — Catálogo de recetas, ingredientes escalables, utensilios y pasos.
- `src/data/mealPlan.ts` — Planificador semanal de Lunes a Domingo.
- `src/data/shoppingLists.ts` — Listas de compras organizadas por pasillos de supermercado.
- `src/data/cookbooks.ts` — Recetarios temáticos familiares.
- `src/data/organizers.ts` — Categorías, etiquetas y utensilios de cocina.
- `src/data/dietaryGuide.ts` — Plan Alimentario, Tabla de Reemplazos y Restricciones alimentarias conservados íntegramente.
- `src/data/wellnessAwareness.ts` — Concienciación familiar y referencias científicas a Gut Microbiota for Health.

## Compilación y verificación antes de publicar en GitHub

```bash
npx tsc --noEmit
npm test
npm run build
```
