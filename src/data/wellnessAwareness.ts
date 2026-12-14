/**
 * APARTADO DE CONCIENCIACIÓN FAMILIAR Y REFERENCIAS A GUT MICROBIOTA FOR HEALTH
 */

export interface AwarenessPillar {
  id: string;
  title: string;
  summary: string;
  practicalHabit: string;
}

export interface GmfhReferenceCard {
  title: string;
  category: string;
  description: string;
  url: string;
}

export const WELLNESS_MANIFESTO = {
  kicker: 'Concienciación Familiar · Comer Sano y Vivir Bien',
  title: 'Alimentarse bien es cultivar salud, calma digestiva y vitalidad compartida',
  lead:
    'Comer sano no consiste en vivir a dieta ni en privarse del placer de sentarse a la mesa en familia: significa elegir ingredientes nobles, cocinarlos con respeto y nutrir el ecosistema invisible de billones de microorganismos que protege nuestra inmunidad, nuestro estado de ánimo y nuestra energía diaria.',
  closingMessage:
    'Cada plato casero preparado al vapor, al horno o en cacerola —libre de ultraprocesados, harinas irritantes y frituras— es un acto cotidiano de cariño hacia quienes más queremos.',
};

export const AWARENESS_PILLARS: AwarenessPillar[] = [
  {
    id: 'ecosistema-microbiota',
    title: '1. Tu microbiota intestinal: un jardín interior que responde a cada comida',
    summary:
      'La evidencia científica divulgada por Gut Microbiota for Health demuestra que la composición y diversidad de la microbiota intestinal cambian directamente según lo que ponemos en el plato. Una microbiota diversa actúa como barrera protectora frente a la inflamación sistémica.',
    practicalHabit:
      'En casa: combina a lo largo de la semana distintos vegetales suaves cocidos (zapallo, zanahoria, betarraga, espinaca, zapallito italiano) junto con granos nobles como quínoa y arroz.',
  },
  {
    id: 'fibra-soluble-agcc',
    title: '2. Fibra amable y producción de Ácidos Grasos de Cadena Corta (AGCC)',
    summary:
      'Cuando consumimos fibras solubles bien toleradas —como la pectina de la manzana y la pera cocidas, la avena certificada sin gluten o las lentejas rojas peladas— nuestras bacterias beneficiosas las fermentan suavemente y producen butirato y otros AGCC que reparan y nutren las células del colon.',
    practicalHabit:
      'En casa: asar o cocer manzanas y peras con canela transforma una fibra dura en un bálsamo prebiótico delicioso para niños y adultos.',
  },
  {
    id: 'eje-intestino-cerebro',
    title: '3. El eje intestino-cerebro: digestión serena, mejor descanso y ánimo',
    summary:
      'El intestino y el cerebro conversan de forma bidireccional a través del nervio vago y mediadores inmunitarios. Reducir irritantes gástricos, azúcares refinados, exceso de cafeína y grasas oxidadas disminuye la inflamación mucosa y favorece un sueño nocturno reparador.',
    practicalHabit:
      'En casa: prioriza cenas tempranas y cálidas (cremas de verduras o caldos caseros) acompañadas de infusiones de manzanilla, melisa o hierbabuena.',
  },
  {
    id: 'cocina-real-familiar',
    title: '4. Cocina real frente a ultraprocesados: el valor de la mesa familiar',
    summary:
      'Las dietas cargadas de aditivos, emulsionantes artificiales, gaseosas y frituras empobrecen la riqueza microbiana (disbiosis). Volver a alimentos simples, reconocibles y cocinados con técnicas suaves protege la salud metabólica y hepática a largo plazo.',
    practicalHabit:
      'En casa: condimenta con hierbas frescas (orégano, albahaca, perejil, laurel, cúrcuma) y aceite de oliva virgen extra añadido en crudo al servir.',
  },
  {
    id: 'nutricion-precision',
    title: '5. Escuchar al cuerpo: nutrición adaptada a la tolerancia individual',
    summary:
      'La ciencia actual del microbioma subraya que no existe una única talla universal: respetar las sensibilidades digestivas propias —como elegir legumbres peladas o evitar estimulantes biliares— permite nutrirse con plenitud sin provocar dolor ni distensión.',
    practicalHabit:
      'En casa: usa nuestra Tabla de Reemplazos Alimentarios para que toda la familia coma rico, variado y seguro sin cocinar menús separados.',
  },
];

export const GMFH_REFERENCES: GmfhReferenceCard[] = [
  {
    title: 'Gut Microbiota for Health — Portal Oficial en Español (ESNM)',
    category: 'Plataforma Científica Principal',
    description:
      'Iniciativa de la Sociedad Europea de Neurogastroenterología y Motilidad (ESNM) dedicada a divulgar con rigor médico cómo la microbiota intestinal impacta nuestra salud.',
    url: 'https://www.gutmicrobiotaforhealth.com/es/',
  },
  {
    title: 'Nutrición, Dieta y Microbiota Intestinal',
    category: 'Alimentación y Fibra',
    description:
      'Artículos y revisiones de expertos sobre cómo los patrones alimentarios, los carbohidratos accesibles a la microbiota y los polifenoles vegetales fortalecen la barrera digestiva.',
    url: 'https://www.gutmicrobiotaforhealth.com/es/category/nutricion/',
  },
  {
    title: 'Eje Intestino-Cerebro y Bienestar Integral',
    category: 'Neurogastroenterología',
    description:
      'Investigaciones sobre la conexión entre salud digestiva, inflamación, descanso nocturno, respuesta al estrés y equilibrio emocional.',
    url: 'https://www.gutmicrobiotaforhealth.com/es/category/eje-cerebro-intestino/',
  },
  {
    title: 'Prebióticos, Salud Digestiva y Guías Divulgativas',
    category: 'Educación para Familias y Pacientes',
    description:
      'Recursos claros e infografías para comprender qué alimenta a las bacterias beneficiosas y cómo cuidar el sistema digestivo en cada etapa de la vida.',
    url: 'https://www.gutmicrobiotaforhealth.com/es/category/microbiota-intestinal/',
  },
];
