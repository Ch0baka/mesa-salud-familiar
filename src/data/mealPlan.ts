import { DayMealPlan } from '../core/types';

/**
 * PLANIFICADOR SEMANAL FAMILIAR (Inspirado en Meal Planner de Mealie)
 * Conserva fielmente el Menú Semanal de Lunes a Domingo y enlaza cada tiempo de comida
 * con su receta paso a paso del catálogo.
 */
export const WEEKLY_MEAL_PLAN: DayMealPlan[] = [
  {
    id: 'lunes',
    dayName: 'Lunes',
    shortLabel: 'Lun',
    digestiveFocus: 'Inicio suave antiinflamatorio y pectina cocida',
    infusionRecommendation: 'Infusión tibia de manzanilla',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Pan sin gluten tostado con palta molida. Infusión de manzanilla.',
        recipeId: 'tostadas-palta-manzanilla',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Pechuga de pollo a la plancha con arroz blanco y zanahorias cocidas. Postre: Pera cocida.',
        recipeId: 'pollo-plancha-arroz-zanahoria',
        sideRecipeId: 'peras-manzanas-asadas-algarroba',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Sopa de zapallo (calabaza) natural con un trozo de jamón de pavo magro.',
        recipeId: 'crema-zapallo-jamon-pavo',
      },
    ],
  },
  {
    id: 'martes',
    dayName: 'Martes',
    shortLabel: 'Mar',
    digestiveFocus: 'Omega-3 al horno y fibra soluble de avena sin gluten',
    infusionRecommendation: 'Infusión de hierbabuena o agua con pepino',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Avena certificada sin gluten cocida con agua o bebida vegetal (almendra/arroz). Manzana cocida con un poco de canela.',
        recipeId: 'avena-manzana-canela',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Pescado al horno (merluza o salmón) con puré de papas (hecho con agua de cocción y un hilo de aceite de oliva).',
        recipeId: 'pescado-horno-pure-oliva',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Tortilla de huevo con espinacas (cocida con mínimo aceite, sin freír).',
        recipeId: 'tortilla-espinacas-suave',
      },
    ],
  },
  {
    id: 'miercoles',
    dayName: 'Miércoles',
    shortLabel: 'Mié',
    digestiveFocus: 'Pasta sin gluten con tomate sin piel y caldo reparador',
    infusionRecommendation: 'Infusión de melisa o manzanilla',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Pan sin gluten con pasta de sésamo (tahini) o simplemente un poco de aceite de oliva.',
        recipeId: 'tostadas-palta-manzanilla',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Fideos sin gluten con salsa de tomate natural (casera, sin piel ni semillas) y carne de pavo molida o picada magra.',
        recipeId: 'fideos-sin-gluten-tomate-pavo',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Caldo de pollo natural con quínoa y fideos sin gluten. Postre: Compota de manzana.',
        recipeId: 'caldo-pollo-quinoa-fideos',
        sideRecipeId: 'peras-manzanas-asadas-algarroba',
      },
    ],
  },
  {
    id: 'jueves',
    dayName: 'Jueves',
    shortLabel: 'Jue',
    digestiveFocus: 'Hierro magro, carbohidrato complejo bien cocido y menta',
    infusionRecommendation: 'Infusión de menta fresca',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Huevos revueltos con poco aceite, acompañados de pan sin gluten. Infusión de menta.',
        recipeId: 'huevos-suaves-tostadas-menta',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Carne de vacuno magra (a la plancha o cocida al horno) acompañada de arroz integral bien cocido y betarraga (remolacha) cocida.',
        recipeId: 'vacuno-magro-arroz-integral-betarraga',
      },
      {
        moment: 'Cena',
        verbatimText: 'Puré de zapallo con pollo desmenuzado.',
        recipeId: 'crema-zapallo-jamon-pavo',
      },
    ],
  },
  {
    id: 'viernes',
    dayName: 'Viernes',
    shortLabel: 'Vie',
    digestiveFocus: 'Panquecas de arroz en familia y pescado a la plancha',
    infusionRecommendation: 'Agua natural con menta y pepino',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Panquecas hechas con harina de arroz, huevo y bebida vegetal (sin lácteos).',
        recipeId: 'panquecas-arroz-compota',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Salmón o reineta a la plancha con papas cocidas al perejil.',
        recipeId: 'pavo-plancha-ensalada-suave',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Sopa de verduras permitidas (zanahoria, zapallo, acelga) con jamón de ave.',
        recipeId: 'crema-zapallo-jamon-pavo',
      },
    ],
  },
  {
    id: 'sabado',
    dayName: 'Sábado',
    shortLabel: 'Sáb',
    digestiveFocus: 'Proteína vegetal con lentejas peladas tipo "Martini"',
    infusionRecommendation: 'Infusión de manzanilla o hierbabuena',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Avena sin gluten cocida con plátano molido (si se tolera) o manzana cocida.',
        recipeId: 'avena-manzana-canela',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Lentejas rojas peladas (tipo "Martini") cocinadas con arroz y zanahoria rallada.',
        recipeId: 'lentejas-martini-arroz-zanahoria',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Pechuga de pavo a la plancha con ensalada de lechuga fresca (sin aderezos irritantes, solo aceite de oliva y poca sal).',
        recipeId: 'pavo-plancha-ensalada-suave',
      },
    ],
  },
  {
    id: 'domingo',
    dayName: 'Domingo',
    shortLabel: 'Dom',
    digestiveFocus: 'Mesa dominical al horno con quínoa y pera asada',
    infusionRecommendation: 'Infusión suave de melisa o manzanilla',
    meals: [
      {
        moment: 'Desayuno',
        verbatimText:
          'Huevo pasado por agua con tostadas de pan sin gluten. Infusión suave.',
        recipeId: 'huevos-suaves-tostadas-menta',
      },
      {
        moment: 'Almuerzo',
        verbatimText:
          'Pollo al horno (sin piel) con quínoa y zapallito italiano cocido.',
        recipeId: 'pollo-horno-quinoa-zapallito',
      },
      {
        moment: 'Cena',
        verbatimText:
          'Restos de pollo desmenuzado con fideos de arroz. Postre: Pera asada.',
        recipeId: 'caldo-pollo-quinoa-fideos',
        sideRecipeId: 'peras-manzanas-asadas-algarroba',
      },
    ],
  },
];
