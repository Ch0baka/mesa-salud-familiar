import { OrganizerCategory, OrganizerTag, OrganizerUtensil } from '../core/types';

/**
 * ORGANIZADORES ESTILO MEALIE
 * Edita este archivo localmente con Antigravity para añadir nuevas categorías, etiquetas o utensilios
 * antes de sincronizar con GitHub.
 */

export const CATEGORIES: OrganizerCategory[] = [
  {
    id: 'desayunos',
    name: 'Desayunos y Meriendas Suaves',
    description:
      'Preparaciones matutinas energéticas con pan o avena certificados sin gluten, bebidas vegetales, huevo suave y fruta cocida.',
    mealMoment: 'Mañana y media tarde',
  },
  {
    id: 'almuerzos',
    name: 'Almuerzos Familiares Principales',
    description:
      'Platos equilibrados con proteínas magras (pollo, pavo, pescado, vacuno magro o lentejas peladas Martini) y carbohidratos nobles.',
    mealMoment: 'Mediodía',
  },
  {
    id: 'sopas-y-cenas',
    name: 'Sopas, Cremas y Cenas Reconfortantes',
    description:
      'Cenas ligeras, caldos naturales y tortillas al vapor/sartén sin fritura que favorecen el descanso nocturno y una digestión tranquila.',
    mealMoment: 'Noche',
  },
  {
    id: 'postres-cocidos',
    name: 'Frutas Cocidas y Dulces con Algarroba',
    description:
      'Compotas y frutas al horno que ablandan la pectina natural, perfumadas con canela, vainilla o harina de algarroba sin cafeína.',
    mealMoment: 'Postre o colación',
  },
  {
    id: 'bebidas-infusiones',
    name: 'Infusiones Digestivas y Aguas Naturales',
    description:
      'Hidratación diaria libre de cafeína, teína verde, gas y cítricos: manzanilla, menta, hierbabuena, melisa y pepino fresco.',
    mealMoment: 'Todo el día',
  },
];

export const TAGS: OrganizerTag[] = [
  {
    id: 'sin-gluten',
    name: 'Sin Gluten Certificado',
    description: 'Elaborado exclusivamente con granos y harinas libres de trigo, cebada y centeno.',
  },
  {
    id: 'sin-lacteos',
    name: 'Sin Lácteos Animales',
    description: '100 % libre de leche, queso, mantequilla, crema o yogur de origen animal.',
  },
  {
    id: 'digestivo-suave',
    name: 'Digestivo Antiinflamatorio',
    description: 'Sin frituras, sin cítricos biliares, sin picantes, sin morrón ni verduras flatulentas.',
  },
  {
    id: 'rapido',
    name: 'Rápido (< 20 min)',
    description: 'Ideal para días laborales en familia con preparación sencilla y pocos pasos.',
  },
  {
    id: 'favorito-familiar',
    name: 'Favorito Familiar',
    description: 'Sabores suaves y reconfortantes que disfrutan niños, jóvenes y adultos en la misma mesa.',
  },
  {
    id: 'proteina-magra',
    name: 'Proteína Magra',
    description: 'Aves sin piel, pescados blancos o azules al horno/plancha, huevo o corte vacuno magro.',
  },
  {
    id: 'fibra-soluble',
    name: 'Rico en Fibra Soluble',
    description: 'Nutre la microbiota intestinal mediante pectina cocida, avena sin gluten, quínoa o zanahoria.',
  },
  {
    id: 'legumbre-pelada',
    name: 'Legumbre Pelada "Martini"',
    description: 'Legumbres sin hollejo fibroso para absorber proteína vegetal sin pesadez digestiva.',
  },
];

export const UTENSILS: OrganizerUtensil[] = [
  {
    id: 'plancha-ceramica',
    name: 'Plancha o Sartén Cerámico Antiadherente',
    description: 'Permite dorar suavemente proteínas, tortillas y panquecas sin recurrir a frituras.',
    gentleCookingReason: 'Cocción limpia con apenas unas gotas de aceite de oliva.',
  },
  {
    id: 'horno',
    name: 'Horno Convencional o Bandeja de Vidrio',
    description: 'Cocción envolvente y pareja para pescados, pollo sin piel, carnes magras y peras asadas.',
    gentleCookingReason: 'Conserva jugos naturales sin grasas oxidadas.',
  },
  {
    id: 'olla-vapor',
    name: 'Olla con Vaporera',
    description: 'Ideal para ablandar zanahoria, zapallo, zapallito italiano, papas y betarraga.',
    gentleCookingReason: 'Preserva micronutrientes y suaviza las fibras vegetales.',
  },
  {
    id: 'cacerola',
    name: 'Cacerola o Olla de Fondo Grueso',
    description: 'Base para caldos caseros, sopas reconfortantes, arroz, quínoa, avena y lentejas rojas.',
    gentleCookingReason: 'Hervor lento y uniforme que facilita la gelatinización de almidones.',
  },
  {
    id: 'licuadora',
    name: 'Licuadora o Minipimer de Inmersión',
    description: 'Transforma sopas de zapallo, salsas de tomate pelado y compotas en texturas sedosas.',
    gentleCookingReason: 'Reduce el trabajo mecánico del estómago en días sensibles.',
  },
  {
    id: 'tostador-exclusivo',
    name: 'Tostador Exclusivo Sin Gluten',
    description: 'Tostador o rejilla limpia dedicada únicamente a panes certificados sin gluten.',
    gentleCookingReason: 'Previene la contaminación cruzada con migas de trigo.',
  },
  {
    id: 'freidora-aire',
    name: 'Freidora de Aire (Airfryer)',
    description: 'Alternativa moderna de aire caliente para dar textura dorada a papas o pollo sin freír.',
    gentleCookingReason: 'Sustituye por completo la inmersión en aceite caliente.',
  },
];
