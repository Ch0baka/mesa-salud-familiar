import { Cookbook } from '../core/types';

/**
 * RECETARIOS TEMÁTICOS (Inspirado en Cookbooks de Mealie)
 */
export const COOKBOOKS: Cookbook[] = [
  {
    id: 'desayunos-familia',
    title: 'Desayunos Suaves y Energéticos',
    subtitle: 'Mañanas sin gluten, sin lácteos y amables con el estómago',
    description:
      'Opciones variadas para empezar el día con glucemia estable: tostadas sin gluten con palta o tahini, porridge cremoso de avena certificada, huevos suaves y panquecas de arroz.',
    occasion: 'Todos los días · 07:30 – 10:00',
    recipeIds: [
      'tostadas-palta-manzanilla',
      'avena-manzana-canela',
      'panquecas-arroz-compota',
      'huevos-suaves-tostadas-menta',
    ],
  },
  {
    id: 'almuerzos-mesa-familiar',
    title: 'Almuerzos Principales Sin Irritantes',
    subtitle: 'Platos completos para compartir toda la familia',
    description:
      'Proteínas magras al horno o a la plancha acompañadas de arroz, puré al aceite de oliva, quínoa, pastas sin gluten con salsa casera suave y guiso de lentejas peladas tipo Martini.',
    occasion: 'Almuerzos Lunes a Domingo',
    recipeIds: [
      'pollo-plancha-arroz-zanahoria',
      'pescado-horno-pure-oliva',
      'fideos-sin-gluten-tomate-pavo',
      'vacuno-magro-arroz-integral-betarraga',
      'lentejas-martini-arroz-zanahoria',
      'pollo-horno-quinoa-zapallito',
    ],
  },
  {
    id: 'sopas-y-cenas-descanso',
    title: 'Sopas, Caldos y Cenas para Dormir Bien',
    subtitle: 'Preparaciones cálidas y ligeras para cerrar el día',
    description:
      'Cremas naturales de zapallo, caldos caseros de ave con quínoa y tortillas esponjosas sin fritura que cuidan el sueño nocturno y evitan el reflujo.',
    occasion: 'Cenas ligeras · 19:30 – 21:00',
    recipeIds: [
      'crema-zapallo-jamon-pavo',
      'tortilla-espinacas-suave',
      'caldo-pollo-quinoa-fideos',
    ],
  },
  {
    id: 'dulces-fruta-cocida-algarroba',
    title: 'Postres de Fruta Cocida y Algarroba',
    subtitle: 'Dulzura natural sin azúcar refinada, cítricos ni chocolate',
    description:
      'Manzanas y peras horneadas o en compota sedosa con canela, vainilla y el toque aromático de la harina de algarroba.',
    occasion: 'Postres y meriendas familiares',
    recipeIds: [
      'peras-manzanas-asadas-algarroba',
      'avena-manzana-canela',
      'panquecas-arroz-compota',
    ],
  },
  {
    id: 'express-entre-semana',
    title: 'Rápidos entre Semana (< 25 min)',
    subtitle: 'Cocina casera ágil cuando hay poco tiempo',
    description:
      'Recetas que se resuelven en menos de 25 minutos manteniendo intactas todas las pautas antiinflamatorias de la casa.',
    occasion: 'Días con agenda ocupada',
    recipeIds: [
      'tostadas-palta-manzanilla',
      'tortilla-espinacas-suave',
      'huevos-suaves-tostadas-menta',
      'infusiones-agua-pepino-menta',
    ],
  },
];
