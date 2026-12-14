import { ReplacementRow } from '../core/types';

/**
 * CONTENIDO CONSERVADO ÍNTEGRAMENTE:
 * 1. "Plan Alimentario y Guía de Objetivos" (Objetivos a Corto Plazo, Tabla de Reemplazos, Menú Semanal)
 * 2. "Restricciones alimentarias" (No comer, Permitido, Aviso ético completo)
 */

export const SHORT_TERM_OBJECTIVES: Array<{
  number: number;
  title: string;
  description: string;
}> = [
  {
    number: 1,
    title: 'Controlar la inflamación y la digestión:',
    description:
      'Priorizar alimentos cocidos, bajos en grasa y fáciles de digerir mientras llegan los resultados de tus exámenes médicos.',
  },
  {
    number: 2,
    title: 'Estabilizar la glucemia:',
    description:
      'Sustituir harinas blancas y con gluten por carbohidratos complejos y fibra adecuada a tu tolerancia (como arroz, papa o quínoa).',
  },
  {
    number: 3,
    title: 'Hidratación constante:',
    description:
      'Beber agua o infusiones permitidas durante el día, evitando irritantes gástricos o estimulantes biliares.',
  },
  {
    number: 4,
    title: 'Seguimiento profesional:',
    description:
      'Revisar estos cambios junto a tu gastroenterólogo una vez tengas el diagnóstico completo.',
  },
];

export const REPLACEMENTS_INTRO =
  'Esta guía te ayudará a sustituir los ingredientes prohibidos en tus comidas diarias sin perder variedad ni nutrientes:';

export const REPLACEMENT_TABLE_ROWS: ReplacementRow[] = [
  {
    prohibited: 'Lácteos animales',
    prohibitedDetail: '(leche, queso, yogur)',
    allowedReplacement:
      'Bebidas vegetales (almendra, arroz, avena sin gluten, coco light)',
    preparationNotes:
      'Verificar que sean sin azúcar añadida y enriquecidas con calcio.',
  },
  {
    prohibited: 'Carne de cerdo',
    allowedReplacement:
      'Pechuga de pollo, pavo, pescados (merluza, reineta, salmón), vacuno magro',
    preparationNotes: 'Retirar toda la piel y grasa visible antes de cocinar.',
  },
  {
    prohibited: 'Fiambres y embutidos',
    prohibitedDetail: '(salame, vienesas, mortadela)',
    allowedReplacement:
      'Jamón de pavo o pollo magro (bajo en sodio y grasa), pechuga asada en láminas',
    preparationNotes:
      'Consumir de forma moderada, prefiriendo carnes frescas desmenuzadas.',
  },
  {
    prohibited: 'Frituras',
    allowedReplacement:
      'Preparaciones al horno, a la plancha, al vapor, cocidas o en freidora de aire',
    preparationNotes:
      'Usar aceite de oliva en crudo o en mínima cantidad para sellar.',
  },
  {
    prohibited: 'Cítricos',
    prohibitedDetail: '(kiwi, naranja, limón, pomelo)',
    allowedReplacement:
      'Plátano maduro, durazno o damasco sin piel, manzana o pera cocidas',
    preparationNotes:
      'Evitan la estimulación excesiva de la producción de bilis.',
  },
  {
    prohibited: 'Chocolate',
    allowedReplacement:
      'Harina de algarroba (carob), compotas con canela o esencia de vainilla',
    preparationNotes:
      'La algarroba tiene un sabor similar al cacao, pero sin cafeína ni grasa.',
  },
  {
    prohibited: 'Maní',
    allowedReplacement:
      'Pasta de sésamo (tahini) en poca cantidad, semillas de chía o linaza molidas',
    preparationNotes:
      'Introducir en pequeñas porciones para evaluar tolerancia digestiva.',
  },
  {
    prohibited: 'Verduras flatulentas',
    prohibitedDetail: '(repollo, brócoli, coliflor, escarola, alcachofa)',
    allowedReplacement:
      'Zapallo (calabaza), zanahoria, zapallito italiano, betarraga, espinaca, acelga, lechuga',
    preparationNotes:
      'Preferirlas cocidas o al vapor para facilitar el trabajo digestivo.',
  },
  {
    prohibited: 'Morrón, ají, pimentón, picantes y mostaza',
    allowedReplacement:
      'Hierbas aromáticas suaves (orégano, albahaca, perejil, cilantro, laurel, cúrcuma)',
    preparationNotes: 'Aportan sabor y aroma sin irritar la mucosa gástrica.',
  },
  {
    prohibited: 'Choclo',
    allowedReplacement:
      'Papa, camote, arroz (blanco o integral bien cocido), quínoa',
    preparationNotes:
      'Excelentes fuentes de energía que no contienen la piel fibrosa del maíz.',
  },
  {
    prohibited: 'Legumbres con piel',
    prohibitedDetail: '(porotos, garbanzos, lentejas tradicionales)',
    allowedReplacement:
      'Lentejas rojas peladas (tipo "Martini"), arvejas partidas peladas',
    preparationNotes:
      'Remojar bien y cocinar hasta que queden muy blandas o en puré.',
  },
  {
    prohibited: 'Manzana y pera crudas',
    allowedReplacement:
      'Manzana y pera cocidas, asadas al horno o en compota',
    preparationNotes:
      'La cocción ablanda la fibra (pectina) y las hace muy suaves para el estómago.',
  },
  {
    prohibited: 'Café, mate y té verde',
    allowedReplacement:
      'Infusiones de manzanilla, menta, hierbabuena, melisa o agua tibia',
    preparationNotes:
      'Evitan el efecto laxante y la irritación. (Un café muy ocasional si se tolera).',
  },
  {
    prohibited: 'Gaseosas',
    allowedReplacement:
      'Agua sin gas, aguas saborizadas naturales (con menta o pepino)',
    preparationNotes:
      'Evitan la distensión abdominal y el exceso de azúcares.',
  },
  {
    prohibited: 'Pan y fideos con gluten',
    allowedReplacement:
      'Pan y fideos certificados sin gluten (de arroz, quínoa o trigo sarraceno)',
    preparationNotes:
      'Revisar siempre el etiquetado para asegurar que estén libres de trigo y lácteos.',
  },
];

export const WEEKLY_MENU_NOTE =
  'Nota: Las infusiones permitidas son manzanilla, menta o hierbabuena. Evitar café frecuente, té verde y gaseosas.';

export const VERBATIM_WEEKLY_MENU: Array<{
  day: string;
  desayuno: string;
  almuerzo: string;
  cena: string;
}> = [
  {
    day: 'Lunes',
    desayuno: 'Pan sin gluten tostado con palta molida. Infusión de manzanilla.',
    almuerzo:
      'Pechuga de pollo a la plancha con arroz blanco y zanahorias cocidas. Postre: Pera cocida.',
    cena: 'Sopa de zapallo (calabaza) natural con un trozo de jamón de pavo magro.',
  },
  {
    day: 'Martes',
    desayuno:
      'Avena certificada sin gluten cocida con agua o bebida vegetal (almendra/arroz). Manzana cocida con un poco de canela.',
    almuerzo:
      'Pescado al horno (merluza o salmón) con puré de papas (hecho con agua de cocción y un hilo de aceite de oliva).',
    cena: 'Tortilla de huevo con espinacas (cocida con mínimo aceite, sin freír).',
  },
  {
    day: 'Miércoles',
    desayuno:
      'Pan sin gluten con pasta de sésamo (tahini) o simplemente un poco de aceite de oliva.',
    almuerzo:
      'Fideos sin gluten con salsa de tomate natural (casera, sin piel ni semillas) y carne de pavo molida o picada magra.',
    cena: 'Caldo de pollo natural con quínoa y fideos sin gluten. Postre: Compota de manzana.',
  },
  {
    day: 'Jueves',
    desayuno:
      'Huevos revueltos con poco aceite, acompañados de pan sin gluten. Infusión de menta.',
    almuerzo:
      'Carne de vacuno magra (a la plancha o cocida al horno) acompañada de arroz integral bien cocido y betarraga (remolacha) cocida.',
    cena: 'Puré de zapallo con pollo desmenuzado.',
  },
  {
    day: 'Viernes',
    desayuno:
      'Panquecas hechas con harina de arroz, huevo y bebida vegetal (sin lácteos).',
    almuerzo: 'Salmón o reineta a la plancha con papas cocidas al perejil.',
    cena: 'Sopa de verduras permitidas (zanahoria, zapallo, acelga) con jamón de ave.',
  },
  {
    day: 'Sábado',
    desayuno:
      'Avena sin gluten cocida con plátano molido (si se tolera) o manzana cocida.',
    almuerzo:
      'Lentejas rojas peladas (tipo "Martini") cocinadas con arroz y zanahoria rallada.',
    cena: 'Pechuga de pavo a la plancha con ensalada de lechuga fresca (sin aderezos irritantes, solo aceite de oliva y poca sal).',
  },
  {
    day: 'Domingo',
    desayuno:
      'Huevo pasado por agua con tostadas de pan sin gluten. Infusión suave.',
    almuerzo:
      'Pollo al horno (sin piel) con quínoa y zapallito italiano cocido.',
    cena: 'Restos de pollo desmenuzado con fideos de arroz. Postre: Pera asada.',
  },
];

export const RESTRICTIONS_NO_COMER: string[] = [
  'Lácteos animales',
  'Carne de cerdo',
  'fiambre y embutidos --> solo jamones.',
  'Frituras',
  'Cítricos, especialmente el kiwi y la naranja (estimulan la producción de bilis).',
  'Chocolate',
  'Mani',
  'Verduras: repollo, brocolí, coliflor, escarola, chile, alcachofa.',
  'Morrón, ají ni pimentón.',
  'No picantes ni mostazas.',
  'Choclo',
  'Legumbres con piel (no se digieren bien). Solo peladas --> se llaman "Martini".',
  'Manzana y pera crudas --> solo cocidas.',
  'Cafe o mate son laxantes, eliminar té verde --> de vez en cuando un café',
  'Gaseosas',
];

export const RESTRICTIONS_PERMITIDO =
  'Permitido: Si come pan y fideos deben ser sin gluten.';

export const ETHICAL_NOTICE = {
  heading: 'Aviso ético:',
  introParagraph:
    'Nadie en el planeta tierra, salvo Chile, Africa e India comen trigo transgénico desde hace años. En Europa, Asia no hay pan ni fideos de trigo. Australia tampoco, en México, Colombia y Venezuela ellos comen cosas basadas en maíz cocido (arepas en CO y VE). Perú lo hacen casi todo con papa, Brasil con mandioca, Argentina sin gluten y así en norteamerica en Canadá también. El trigo transgénico es veneno, porque provoca las siguientes enfermedades:',
  diseases: [
    'Alzheimer precoz (o de inicio temprano) es un tipo poco frecuente de enfermedad de Alzheimer cuyos síntomas comienzan antes de los 65 años.',
    'Fibromialgia (enfermedad crónica que causa dolor musculoesquelético).',
    'Trastorno del espectro autista.',
    'Deficit atencional.',
    'Problema de sueño nocturno.',
    'Edema cerebral con cefaléa.',
    'Disminución de los reflejos con consecuencia del aumento del número de accidentes.',
    'Insomnio nocturno.',
    'Crisis de pánico.',
    'Esofagitis eosinofílica: es una afección inflamatoria crónica relacionada con reacciones alérgicas o del sistema inmunitario.',
    'Sensibilidad celiaca.',
    'Esteatosis hepática (hígado graso).',
    'Obesidad.',
    'Diabetes.',
    'Resistencia a la insulina.',
    'Cirrosis no alcoholica.',
    'Algunas cardiopatías.',
  ],
  closingQuote:
    '"Lo hicieron en el año 1988, y la meta enfermar a los pobres, porque el trigo es el alimento de los pobres"',
};
