import { Recipe } from '../core/types';

/**
 * CATÁLOGO DE RECETAS FAMILIARES (100 % COMPATIBLES CON LAS RESTRICCIONES ALIMENTARIAS)
 * - Sin gluten certificado · Sin lácteos animales · Sin frituras · Sin cítricos (ni siquiera limón)
 * - Sin picantes, morrón, ají, pimentón, mostaza ni verduras flatulentas
 * - Solo legumbres peladas ("Martini") y manzanas/peras siempre cocidas
 *
 * Para añadir una receta nueva con Antigravity: agrega un objeto al arreglo RECIPES y relaciónalo
 * opcionalmente en cookbooks.ts o mealPlan.ts.
 */
export const RECIPES: Recipe[] = [
  {
    id: 'tostadas-palta-manzanilla',
    title: 'Tostadas Sin Gluten con Palta Cremosa, Tahini Suave o Aceite de Oliva',
    subtitle: 'Desayuno rápido con grasas saludables y manzanilla tibia',
    description:
      'Rebanadas de pan certificado sin gluten ligeramente tostadas en tostador exclusivo, cubiertas con palta madura molida al tenedor (sin limón para no estimular la bilis) o una fina capa de pasta de sésamo suave.',
    categoryId: 'desayunos',
    tagIds: ['sin-gluten', 'sin-lacteos', 'digestivo-suave', 'rapido', 'favorito-familiar'],
    utensilIds: ['tostador-exclusivo'],
    cookbookIds: ['desayunos-familia', 'express-entre-semana'],
    prepMinutes: 8,
    cookMinutes: 3,
    servings: 2,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'La palta bien madura aporta ácidos grasos monoinsaturados suaves para la mucosa, mientras la infusión de manzanilla relaja la musculatura digestiva sin el efecto laxante del café.',
    familyTip:
      'En la mesa familiar puedes disponer un pocillo con palta molida con cilantro fino y otro con pasta de sésamo (tahini) suave para que cada integrante arme su tostada.',
    illustration: 'avocado-toast',
    ingredients: [
      {
        amount: 4,
        unit: 'rebanadas',
        name: 'Pan certificado sin gluten (de arroz, quínoa o trigo sarraceno)',
        note: 'Revisar sello libre de trigo y sin trazas de lácteos',
      },
      {
        amount: 1,
        unit: 'unidad',
        name: 'Palta (aguacate) madura mediana',
        note: 'Sin jugo de limón ni cítricos',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Aceite de oliva virgen extra en crudo',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Pasta de sésamo (tahini) suave (opcional para variar el miércoles)',
        note: 'Porción pequeña para evaluar tolerancia',
      },
      {
        amount: 2,
        unit: 'tazas',
        name: 'Infusión de flores de manzanilla en agua caliente',
      },
      {
        name: 'Pizca de sal fina y hojitas de perejil o cilantro fresco picado',
      },
    ],
    steps: [
      {
        title: 'Preparar la infusión digestiva',
        instruction:
          'Calienta agua filtrada sin que hierva en exceso y deja reposar las flores o bolsitas de manzanilla durante 4 minutos.',
      },
      {
        title: 'Tostar sin contaminación cruzada',
        instruction:
          'Tuesta suavemente las rebanadas de pan sin gluten en un tostador exclusivo o sobre plancha cerámica limpia hasta que estén tibias pero tiernas.',
      },
      {
        title: 'Moler la palta sin cítricos',
        instruction:
          'Aplasta la pulpa de palta madura con un tenedor, añade una pizca mínima de sal, un hilo de aceite de oliva virgen extra y cilantro o perejil fino.',
        tip: 'Evita añadir limón: el aceite de oliva mantiene la textura cremosa sin estimular la vesícula biliar.',
      },
      {
        title: 'Servir al momento',
        instruction:
          'Unta las tostadas con la palta (o alterna una tostada con una fina capa de tahini los miércoles) y acompaña con la manzanilla tibia.',
      },
    ],
  },
  {
    id: 'avena-manzana-canela',
    title: 'Porridge de Avena Sin Gluten con Manzana Cocida y Canela',
    subtitle: 'Tazón tibio rico en pectina cocida y bebida vegetal',
    description:
      'Avena certificada libre de gluten cocinada a fuego lento en bebida vegetal de almendras o arroz sin azúcar, coronada con cubitos de manzana tierna cocida a la canela.',
    categoryId: 'desayunos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'digestivo-suave',
      'fibra-soluble',
      'favorito-familiar',
    ],
    utensilIds: ['cacerola'],
    cookbookIds: ['desayunos-familia', 'dulces-fruta-cocida-algarroba'],
    prepMinutes: 5,
    cookMinutes: 12,
    servings: 2,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'La cocción prolongada hidrata los betaglucanos de la avena y ablanda la pectina de la manzana, estabilizando la glucemia y alimentando la microbiota intestinal.',
    familyTip:
      'Los sábados puedes sumar medio plátano bien maduro molido al final de la cocción para aportar dulzor natural extra para los niños.',
    illustration: 'breakfast-bowl',
    ingredients: [
      {
        amount: 1,
        unit: 'taza',
        name: 'Hojuelas de avena certificada sin gluten',
      },
      {
        amount: 2,
        unit: 'tazas',
        name: 'Bebida vegetal de almendra o arroz (sin azúcar y con calcio) o agua',
      },
      {
        amount: 2,
        unit: 'unidades',
        name: 'Manzanas dulces peladas y sin corazón',
        note: 'Cortadas en cubos pequeños para cocerlas por completo',
      },
      {
        amount: 0.5,
        unit: 'cdta',
        name: 'Canela en polvo suave',
      },
      {
        amount: 0.5,
        unit: 'cdta',
        name: 'Esencia natural de vainilla',
      },
    ],
    steps: [
      {
        title: 'Cocer la manzana hasta ablandar su fibra',
        instruction:
          'Coloca los cubos de manzana pelada en una cacerola pequeña con 4 cucharadas de agua y la canela. Tapa y cocina a fuego bajo por 8 a 10 minutos hasta que estén muy tiernos.',
      },
      {
        title: 'Hervir suavemente la avena sin gluten',
        instruction:
          'Incorpora la bebida vegetal, la esencia de vainilla y las hojuelas de avena certificada sin gluten. Remueve constantemente a fuego suave durante 6 minutos hasta lograr una crema sedosa.',
      },
      {
        title: 'Reposar y servir tibio',
        instruction:
          'Deja reposar 2 minutos fuera del fuego para que espese naturalmente y sirve tibio en cuencos familiares.',
      },
    ],
  },
  {
    id: 'huevos-suaves-tostadas-menta',
    title: 'Huevos Suaves (Revueltos al Vapor o Pasados por Agua) con Pan Sin Gluten',
    subtitle: 'Proteína de alta biodisponibilidad sin fritura',
    description:
      'Huevos frescos cocinados a baja temperatura en sartén cerámico con apenas una pincelada de aceite (o pasados por agua el domingo), servidos con tostadas sin gluten e infusión de menta.',
    categoryId: 'desayunos',
    tagIds: ['sin-gluten', 'sin-lacteos', 'proteina-magra', 'rapido', 'digestivo-suave'],
    utensilIds: ['plancha-ceramica', 'tostador-exclusivo'],
    cookbookIds: ['desayunos-familia', 'express-entre-semana'],
    prepMinutes: 5,
    cookMinutes: 7,
    servings: 2,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'El huevo cuajado a baja temperatura sin grasa frita ni mantequilla se digiere con gran facilidad y aporta saciedad limpia durante toda la mañana.',
    familyTip:
      'Añade una cucharada de agua tibia al batir los huevos: quedarán aireados y cremosos sin necesitar leche ni crema.',
    illustration: 'spinach-omelette',
    ingredients: [
      {
        amount: 4,
        unit: 'unidades',
        name: 'Huevos frescos de campo',
      },
      {
        amount: 4,
        unit: 'rebanadas',
        name: 'Pan certificado sin gluten',
      },
      {
        amount: 0.5,
        unit: 'cdta',
        name: 'Aceite de oliva virgen extra (solo para pincelar el sartén)',
      },
      {
        amount: 2,
        unit: 'tazas',
        name: 'Infusión de hojas de menta o hierbabuena',
      },
      {
        name: 'Pizca de sal fina y perejil picado opcional',
      },
    ],
    steps: [
      {
        title: 'Elegir punto suave de cocción',
        instruction:
          'Para jueves (revueltos suaves): bate los huevos con 1 cucharada de agua y una pizca de sal. Para domingo (pasados por agua): sumerge los huevos con cáscara en agua hirviendo suave durante 4 a 5 minutos.',
      },
      {
        title: 'Cuajar sin freír',
        instruction:
          'Si los haces revueltos, pincela el sartén cerámico en frío con mínimo aceite, lleva a fuego muy bajo y mueve con espátula de silicona retirando apenas cuajen, sin dorar ni freír.',
      },
      {
        title: 'Acompañar con pan sin gluten e infusión',
        instruction:
          'Sirve junto a las tostadas calientes sin gluten y una taza reconfortante de infusión de menta.',
      },
    ],
  },
  {
    id: 'panquecas-arroz-compota',
    title: 'Panquecas Familiares de Harina de Arroz y Bebida Vegetal',
    subtitle: 'Esponjosas, 100 % libres de trigo y lácteos para el desayuno del viernes',
    description:
      'Tortitas doradas en plancha antiadherente elaboradas con harina de arroz fina, huevo y bebida de almendra o arroz, ideales para coronar con compota tibia de manzana o un toque de algarroba.',
    categoryId: 'desayunos',
    tagIds: ['sin-gluten', 'sin-lacteos', 'favorito-familiar', 'digestivo-suave'],
    utensilIds: ['plancha-ceramica', 'licuadora'],
    cookbookIds: ['desayunos-familia', 'dulces-fruta-cocida-algarroba'],
    prepMinutes: 8,
    cookMinutes: 12,
    servings: 3,
    difficulty: 'Fácil',
    digestiveBenefit:
      'La harina de arroz es uno de los cereales más neutros e hipoalergénicos para el intestino delgado, brindando energía rápida sin pesadez.',
    familyTip:
      'Si a los niños les gusta el color achocolatado, incorpora 1 cucharadita de harina de algarroba a la mitad de la mezcla: aporta aroma dulce sin cafeína ni grasa.',
    illustration: 'rice-pancakes',
    ingredients: [
      {
        amount: 1,
        unit: 'taza',
        name: 'Harina de arroz certificada sin gluten',
      },
      {
        amount: 2,
        unit: 'unidades',
        name: 'Huevos medianos',
      },
      {
        amount: 0.75,
        unit: 'taza',
        name: 'Bebida vegetal de almendra o arroz sin azúcar',
      },
      {
        amount: 0.5,
        unit: 'cdta',
        name: 'Esencia de vainilla natural y pizca de canela',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Harina de algarroba (carob) opcional',
        note: 'Reemplazo saludable del cacao/chocolate',
      },
      {
        amount: 1,
        unit: 'taza',
        name: 'Compota casera tibia de manzana o pera para acompañar',
      },
    ],
    steps: [
      {
        title: 'Integrar y reposar la mezcla',
        instruction:
          'Licúa o bate los huevos con la bebida vegetal, la vainilla y la harina de arroz hasta obtener una mezcla lisa sin grumos. Deja reposar 5 minutos para hidratar el arroz.',
      },
      {
        title: 'Cocinar en plancha seca o apenas pincelada',
        instruction:
          'Calienta una plancha cerámica antiadherente a fuego medio-bajo, vierte cucharones pequeños y cocina 2 minutos por lado cuando aparezcan burbujas en la superficie.',
      },
      {
        title: 'Servir con fruta cocida',
        instruction:
          'Apila las panquecas tibias y acompáñalas con cucharadas generosas de compota de manzana a la canela.',
      },
    ],
  },
  {
    id: 'pollo-plancha-arroz-zanahoria',
    title: 'Pechuga de Pollo a la Plancha con Arroz Blanco y Zanahorias al Vapor',
    subtitle: 'El clásico almuerzo reparador del lunes con hierbas aromáticas',
    description:
      'Filetes tiernos de pechuga de pollo sin piel sellados a la plancha con orégano y cúrcuma suave, servidos con arroz blanco esponjoso y rodajas dulces de zanahoria cocida al vapor.',
    categoryId: 'almuerzos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'proteina-magra',
      'digestivo-suave',
      'favorito-familiar',
    ],
    utensilIds: ['plancha-ceramica', 'olla-vapor', 'cacerola'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 4,
    difficulty: 'Fácil',
    digestiveBenefit:
      'Combina proteína magra de fácil vaciamiento gástrico con almidón suave de arroz blanco y betacarotenos cocidos que protegen el epitelio digestivo.',
    familyTip:
      'Corta la pechuga en medallones parejos y tápalos 3 minutos al final en la plancha con dos cucharadas de agua: quedan jugosos sin necesitar frituras ni salsas pesadas.',
    illustration: 'grilled-poultry',
    ingredients: [
      {
        amount: 600,
        unit: 'g',
        name: 'Pechuga de pollo fresca sin piel ni grasa visible',
      },
      {
        amount: 1.5,
        unit: 'tazas',
        name: 'Arroz blanco grano largo lavado',
      },
      {
        amount: 4,
        unit: 'unidades',
        name: 'Zanahorias medianas peladas en rodajas',
      },
      {
        amount: 1,
        unit: 'cda',
        name: 'Aceite de oliva virgen extra (para terminar en crudo)',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Orégano seco, perejil fresco y pizca suave de cúrcuma',
        note: 'Sin pimienta, sin pimentón ni mostaza',
      },
      {
        name: 'Sal fina moderada y 1 hoja de laurel para el arroz',
      },
    ],
    steps: [
      {
        title: 'Cocinar el arroz y las zanahorias al vapor',
        instruction:
          'Cuece el arroz en una cacerola con 3 tazas de agua caliente, una hoja de laurel y poca sal por 18 minutos. Simultáneamente cocina las rodajas de zanahoria al vapor hasta que estén tiernas.',
      },
      {
        title: 'Sazonar el pollo con hierbas suaves',
        instruction:
          'Filetea la pechuga limpia y frota con orégano, una pizca de cúrcuma y sal moderada.',
      },
      {
        title: 'Dorar suavemente en plancha',
        instruction:
          'Calienta la plancha cerámica apenas pincelada con aceite de oliva y cocina el pollo 4 a 5 minutos por lado a fuego medio, tapando el último minuto para conservar sus jugos.',
      },
      {
        title: 'Emplatar con aceite de oliva en crudo',
        instruction:
          'Sirve el pollo junto al arroz y las zanahorias tibias, rociando un hilo fino de aceite de oliva crudo y perejil fresco picado.',
      },
    ],
  },
  {
    id: 'pescado-horno-pure-oliva',
    title: 'Merluza o Salmón al Horno con Puré Rústico de Papas al Aceite de Oliva',
    subtitle: 'Almuerzo marino sin lácteos ni limón para martes y viernes',
    description:
      'Lomos frescos de merluza, reineta o salmón horneados en su propio jugo con laurel, eneldo/perejil y albahaca, acompañados de un puré sedoso ligado con su agua de cocción y aceite de oliva.',
    categoryId: 'almuerzos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'proteina-magra',
      'digestivo-suave',
      'favorito-familiar',
    ],
    utensilIds: ['horno', 'cacerola'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 12,
    cookMinutes: 22,
    servings: 4,
    difficulty: 'Fácil',
    digestiveBenefit:
      'Aporta ácidos grasos Omega-3 antiinflamatorios y evita por completo la leche y la mantequilla del puré tradicional usando el almidón natural de la papa y aceite de oliva virgen.',
    familyTip:
      'Los viernes también puedes servir las papas simplemente cocidas en cubos con abundante perejil fresco picado para variar la textura.',
    illustration: 'baked-fish',
    ingredients: [
      {
        amount: 4,
        unit: 'filetes',
        name: 'Merluza, reineta o salmón fresco sin espinas ni piel',
      },
      {
        amount: 1,
        unit: 'kg',
        name: 'Papas peladas cortadas en trozos medianos',
      },
      {
        amount: 2,
        unit: 'cdas',
        name: 'Aceite de oliva virgen extra',
      },
      {
        amount: 2,
        unit: 'cdas',
        name: 'Perejil fresco, albahaca u orégano suave',
        note: 'No agregar rodajas ni jugo de limón',
      },
      {
        name: 'Sal fina moderada y ½ taza del agua tibia de cocción de las papas',
      },
    ],
    steps: [
      {
        title: 'Hervir las papas',
        instruction:
          'Cocina las papas peladas en agua con una pizca de sal durante 18 a 20 minutos hasta que estén muy blandas. Reserva media taza del líquido de cocción antes de escurrir.',
      },
      {
        title: 'Hornear el pescado en su jugo',
        instruction:
          'Dispón los filetes en una fuente de vidrio con 3 cucharadas de agua filtrada, perejil, orégano y unas gotas de aceite. Hornea a 180 °C durante 14 a 16 minutos sin resecar.',
      },
      {
        title: 'Cremar el puré sin lácteos',
        instruction:
          'Prensa las papas calientes añadiendo poco a poco el agua de cocción reservada y un hilo generoso de aceite de oliva en crudo hasta obtener una textura aterciopelada.',
      },
    ],
  },
  {
    id: 'fideos-sin-gluten-tomate-pavo',
    title: 'Fideos Sin Gluten con Salsa Casera de Tomate Pelado y Pavo Magro',
    subtitle: 'Pasta familiar del miércoles sin gluten, sin morrón ni acidez irritante',
    description:
      'Fideos certificados de arroz o quínoa bañados en una salsa casera suave elaborada con tomates maduros escaldados (sin piel ni semillas), albahaca fresca, zanahoria rallada y carne magra de pavo.',
    categoryId: 'almuerzos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'proteina-magra',
      'favorito-familiar',
      'digestivo-suave',
    ],
    utensilIds: ['cacerola', 'licuadora'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 15,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Fácil',
    digestiveBenefit:
      'Retirar la piel y las semillas del tomate elimina las fracciones celulósicas irritantes, mientras que la zanahoria rallada equilibra la acidez natural sin añadir azúcar.',
    familyTip:
      'Esta salsa es tan suave y aromática gracias a la albahaca fresca que encanta a toda la familia; puedes preparar el doble y refrigerar para el día siguiente.',
    illustration: 'gf-pasta',
    ingredients: [
      {
        amount: 350,
        unit: 'g',
        name: 'Fideos certificados sin gluten (arroz, quínoa o trigo sarraceno)',
      },
      {
        amount: 500,
        unit: 'g',
        name: 'Carne de pavo molida o pechuga de pavo picada muy magra',
      },
      {
        amount: 6,
        unit: 'unidades',
        name: 'Tomates maduros medianos',
        note: 'Pelados y sin semillas (sin salsa industrial ni morrón)',
      },
      {
        amount: 1,
        unit: 'unidad',
        name: 'Zanahoria pequeña rallada fina (suaviza la salsa)',
      },
      {
        amount: 1,
        unit: 'manojo',
        name: 'Hojas de albahaca fresca, orégano y 1 hoja de laurel',
      },
      {
        amount: 1.5,
        unit: 'cdas',
        name: 'Aceite de oliva virgen extra',
      },
    ],
    steps: [
      {
        title: 'Escaldar, pelar y despepitar los tomates',
        instruction:
          'Sumerge los tomates 45 segundos en agua hirviendo, retira su piel fácilmente, córtalos a la mitad para quitar las semillas y tritura la pulpa con la zanahoria rallada.',
      },
      {
        title: 'Cocinar el pavo magro al vapor propio',
        instruction:
          'En una cacerola con 3 cucharadas de agua, laurel y orégano, cocina la carne magra de pavo desmenuzándola a fuego suave sin freír.',
      },
      {
        title: 'Reducir la salsa suave de albahaca',
        instruction:
          'Vierte el puré de tomate limpio sobre el pavo, tapa y cocina a fuego lento por 18 minutos. Añade las hojas de albahaca fresca y el aceite de oliva crudo al apagar el fuego.',
      },
      {
        title: 'Cocer la pasta sin gluten al dente suave',
        instruction:
          'Hierve los fideos sin gluten en abundante agua limpia según el tiempo del envase, escurre y sirve de inmediato cubiertos con la salsa.',
      },
    ],
  },
  {
    id: 'vacuno-magro-arroz-integral-betarraga',
    title: 'Vacuno Magro Tierno con Arroz Integral Bien Cocido y Betarraga Dulce',
    subtitle: 'Almuerzo rico en hierro y energía sostenida para el jueves',
    description:
      'Corte magro de vacuno (posta rosada, asiento o filete limpio) cocido suavemente al horno o plancha, acompañado de arroz integral extra tierno y cubos de betarraga cocida al vapor.',
    categoryId: 'almuerzos',
    tagIds: ['sin-gluten', 'sin-lacteos', 'proteina-magra', 'fibra-soluble'],
    utensilIds: ['horno', 'cacerola', 'olla-vapor'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 15,
    cookMinutes: 35,
    servings: 4,
    difficulty: 'Media',
    digestiveBenefit:
      'Remojar y cocer ampliamente el arroz integral ablanda su salvado para ofrecer carbohidratos complejos que estabilizan la glucosa sin irritar el colon.',
    familyTip:
      'La betarraga cocida cortada en láminas tibias con aceite de oliva y perejil aporta un color vibrante al plato que conquista visualmente a grandes y chicos.',
    illustration: 'lean-beef',
    ingredients: [
      {
        amount: 550,
        unit: 'g',
        name: 'Carne de vacuno magra sin grasa visible (posta o asiento)',
      },
      {
        amount: 1.5,
        unit: 'tazas',
        name: 'Arroz integral lavado y remojado previamente 30 minutos',
      },
      {
        amount: 3,
        unit: 'unidades',
        name: 'Betarragas (remolachas) medianas cocidas y peladas',
      },
      {
        amount: 1.5,
        unit: 'cdas',
        name: 'Aceite de oliva virgen extra',
      },
      {
        name: 'Laurel, orégano, perejil fresco y sal moderada',
      },
    ],
    steps: [
      {
        title: 'Cocción prolongada del arroz integral',
        instruction:
          'Cuece el arroz integral remojado con 4 tazas de agua y una hoja de laurel a fuego bajo tapado durante 32 a 35 minutos hasta que el grano esté completamente blando.',
      },
      {
        title: 'Cocinar el vacuno magro sin resecar',
        instruction:
          'Retira cualquier traza de grasa del corte vacuno, condimenta con orégano y cocínalo al horno a 180 °C con un fondo de caldo/agua (o en plancha tapada) hasta que quede tierno.',
      },
      {
        title: 'Servir con betarraga tibia',
        instruction:
          'Corta la betarraga cocida en cubos o gajos, alíñala únicamente con aceite de oliva crudo y perejil, y acompaña la carne con el arroz.',
      },
    ],
  },
  {
    id: 'lentejas-martini-arroz-zanahoria',
    title: 'Guiso Cremoso de Lentejas Rojas Peladas ("Martini") con Arroz y Zanahoria',
    subtitle: 'El almuerzo vegetal del sábado: legumbres sin piel de altísima digestibilidad',
    description:
      'Lentejas rojas peladas tipo "Martini" remojadas y cocidas lentamente con arroz blanco, zanahoria rallada fina, zapallo, laurel y cúrcuma hasta lograr una textura casi de crema.',
    categoryId: 'almuerzos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'legumbre-pelada',
      'fibra-soluble',
      'digestivo-suave',
      'favorito-familiar',
    ],
    utensilIds: ['cacerola'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 10,
    cookMinutes: 22,
    servings: 4,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'Al carecer del hollejo celulósico externo, las lentejas peladas tipo "Martini" no generan fermentación brusca ni gases, entregando proteína vegetal completa al combinarse con arroz.',
    familyTip:
      'Las lentejas rojas peladas se cuecen en la mitad de tiempo que las tradicionales y toman un hermoso tono dorado que encanta a los niños.',
    illustration: 'red-lentils',
    ingredients: [
      {
        amount: 1.5,
        unit: 'tazas',
        name: 'Lentejas rojas peladas (tipo "Martini")',
        note: 'Remojadas 1 a 2 horas y bien enjuagadas',
      },
      {
        amount: 0.5,
        unit: 'taza',
        name: 'Arroz blanco lavado',
      },
      {
        amount: 2,
        unit: 'unidades',
        name: 'Zanahorias medianas ralladas finas',
      },
      {
        amount: 1,
        unit: 'taza',
        name: 'Zapallo (calabaza) en cubitos pequeños',
      },
      {
        amount: 5,
        unit: 'tazas',
        name: 'Agua caliente o caldo suave de verduras permitidas',
      },
      {
        amount: 1,
        unit: 'cda',
        name: 'Aceite de oliva virgen extra, laurel, cúrcuma suave y cilantro fresco',
        note: 'Sin chorizo, sin tocino, sin morrón ni pimentón',
      },
    ],
    steps: [
      {
        title: 'Enjuagar las lentejas peladas',
        instruction:
          'Escurre el agua de remojo de las lentejas tipo Martini y enjuágalas bajo el chorro de agua fría hasta que el agua salga transparente.',
      },
      {
        title: 'Hervor lento con vegetales dulces',
        instruction:
          'Lleva a una cacerola las lentejas, el arroz, la zanahoria rallada, el zapallo, el laurel y una pizca de cúrcuma con las 5 tazas de agua caliente. Cocina a fuego suave durante 20 a 22 minutos removiendo ocasionalmente.',
      },
      {
        title: 'Terminar hasta textura cremosa',
        instruction:
          'Cuando las lentejas se hayan deshecho parcialmente formando un guiso aterciopelado, ajusta la sal, retira el laurel y sirve con un hilo de aceite de oliva crudo y cilantro.',
      },
    ],
  },
  {
    id: 'pollo-horno-quinoa-zapallito',
    title: 'Pollo al Horno a las Hierbas (Sin Piel) con Quínoa y Zapallito Italiano',
    subtitle: 'Almuerzo dominical en familia para disfrutar y reservar para la cena',
    description:
      'Presas o pechugas de pollo sin piel horneadas con laurel, orégano y caldo natural, servidas junto a quínoa blanca bien lavada y medialunas tiernas de zapallito italiano al vapor.',
    categoryId: 'almuerzos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'proteina-magra',
      'fibra-soluble',
      'favorito-familiar',
    ],
    utensilIds: ['horno', 'cacerola', 'olla-vapor'],
    cookbookIds: ['almuerzos-mesa-familiar'],
    prepMinutes: 15,
    cookMinutes: 35,
    servings: 5,
    difficulty: 'Fácil',
    digestiveBenefit:
      'La quínoa bien lavada (libre de saponinas) aporta los nueve aminoácidos esenciales sin gluten, mientras el zapallito italiano cocido hidrata y suaviza el tránsito digestivo.',
    familyTip:
      'Hornea una pechuga extra para desmenuzarla en un minuto en la cena del domingo con fideos de arroz.',
    illustration: 'herb-roast',
    ingredients: [
      {
        amount: 850,
        unit: 'g',
        name: 'Pechugas o trutros deshuesados de pollo totalmente sin piel ni grasa',
      },
      {
        amount: 1.5,
        unit: 'tazas',
        name: 'Quínoa blanca en grano',
        note: 'Lavar 4 veces frotando en colador fino para eliminar saponinas amargas',
      },
      {
        amount: 2,
        unit: 'unidades',
        name: 'Zapallitos italianos (zucchini) tiernos en medialunas',
      },
      {
        amount: 1.5,
        unit: 'cdas',
        name: 'Aceite de oliva virgen extra, orégano, albahaca seca y laurel',
      },
    ],
    steps: [
      {
        title: 'Hornear el pollo jugoso sin piel',
        instruction:
          'Coloca el pollo sin piel en una asadera con media taza de agua tibia, laurel, orégano y sal suave. Hornea a 185 °C durante 30 a 35 minutos bañándolo una vez con su propio jugo.',
      },
      {
        title: 'Cocer la quínoa lavada',
        instruction:
          'Hierve la quínoa previamente lavada con 3 tazas de agua durante 15 minutos a fuego bajo hasta que aparezca el pequeño aro blanco del germen y absorba el líquido.',
      },
      {
        title: 'Ablandar el zapallito al vapor',
        instruction:
          'Cocina las medialunas de zapallito italiano al vapor solo 5 a 6 minutos para que queden tiernas pero no acuosas, y rocía aceite de oliva al servir.',
      },
    ],
  },
  {
    id: 'pavo-plancha-ensalada-suave',
    title: 'Pechuga de Pavo o Reineta a la Plancha con Papas al Perejil o Lechuga Tierna',
    subtitle: 'Plato ligero y versátil para almuerzo del viernes o cena del sábado',
    description:
      'Medallones magros de pechuga de pavo (o filete de reineta) dorados suavemente en plancha cerámica, acompañados de papas cocidas al perejil o hojas tiernas de lechuga aliñadas solo con aceite de oliva.',
    categoryId: 'almuerzos',
    tagIds: ['sin-gluten', 'sin-lacteos', 'proteina-magra', 'rapido', 'digestivo-suave'],
    utensilIds: ['plancha-ceramica', 'cacerola'],
    cookbookIds: ['almuerzos-mesa-familiar', 'express-entre-semana'],
    prepMinutes: 10,
    cookMinutes: 15,
    servings: 4,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'Ofrece una cena sabatina liviana sin vinagres, sin limón ni aderezos irritantes, permitiendo evaluar la tolerancia a hojas tiernas de lechuga fresca bien lavadas.',
    familyTip:
      'Elige el corazón tierno de lechuga costina o mantecosa, mucho más suave de digerir que las hojas exteriores fibrosas.',
    illustration: 'grilled-poultry',
    ingredients: [
      {
        amount: 550,
        unit: 'g',
        name: 'Filetes de pechuga de pavo magra (o reineta fresca)',
      },
      {
        amount: 1,
        unit: 'unidad',
        name: 'Lechuga tierna (mantecosa o hidropónica) lavada hoja por hoja',
      },
      {
        amount: 4,
        unit: 'unidades',
        name: 'Papas medianas cocidas en cubos con perejil (opción viernes)',
      },
      {
        amount: 1.5,
        unit: 'cdas',
        name: 'Aceite de oliva virgen extra y pizca de sal fina',
        note: 'Sin vinagre, sin limón y sin mostaza',
      },
    ],
    steps: [
      {
        title: 'Cocinar la proteína a la plancha',
        instruction:
          'Calienta la plancha cerámica a fuego medio con unas gotas de aceite y sella los filetes de pavo (o reineta) 4 minutos por lado hasta que estén cocidos y jugosos.',
      },
      {
        title: 'Preparar la guarnición suave',
        instruction:
          'Trocea a mano las hojas tiernas de lechuga bien secas (o las papas tibias al perejil) y adereza únicamente con aceite de oliva virgen extra y poca sal justo antes de llevar a la mesa.',
      },
    ],
  },
  {
    id: 'crema-zapallo-jamon-pavo',
    title: 'Crema Natural de Zapallo y Verduras Permitidas con Jamón de Pavo Magro',
    subtitle: 'Cena tibia y sedosa para lunes, jueves y viernes',
    description:
      'Sopa aterciopelada de zapallo camote, zanahoria y hojas tiernas de acelga cocidas al natural y licuadas sin crema láctea, coronada con tiritas de jamón de pavo magro bajo en sodio (o pollo desmenuzado).',
    categoryId: 'sopas-y-cenas',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'digestivo-suave',
      'fibra-soluble',
      'favorito-familiar',
    ],
    utensilIds: ['cacerola', 'licuadora'],
    cookbookIds: ['sopas-y-cenas-descanso'],
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 4,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'El zapallo cocido es rico en mucílagos y pectinas calmantes que recubren suavemente la mucosa gástrica y favorecen una noche sin pesadez.',
    familyTip:
      'Los jueves puedes servirla más espesa como puré de zapallo con pollo desmenuzado encima, y los viernes incorporar hojas de acelga sin tallo fibroso.',
    illustration: 'pumpkin-soup',
    ingredients: [
      {
        amount: 700,
        unit: 'g',
        name: 'Zapallo camote o butternut pelado en cubos',
      },
      {
        amount: 2,
        unit: 'unidades',
        name: 'Zanahorias peladas en trozos',
      },
      {
        amount: 4,
        unit: 'hojas',
        name: 'Hojas tiernas de acelga lavadas (opcional para la versión del viernes)',
      },
      {
        amount: 120,
        unit: 'g',
        name: 'Jamón de pavo o pollo magro bajo en sodio (o pollo asado desmenuzado)',
      },
      {
        amount: 1,
        unit: 'cda',
        name: 'Aceite de oliva virgen extra, orégano suave y pizca de cúrcuma',
      },
    ],
    steps: [
      {
        title: 'Cocer las verduras en agua limpia',
        instruction:
          'Hierve el zapallo y la zanahoria cubiertos apenas con agua filtrada y una pizca de sal durante 18 minutos (agrega las hojas de acelga los últimos 4 minutos si preparas la sopa del viernes).',
      },
      {
        title: 'Licuar hasta obtener crema sedosa',
        instruction:
          'Procesa con minipimer o licuadora junto con su propio caldo y un hilo de aceite de oliva hasta lograr una textura cremosa sin una sola gota de lácteos.',
      },
      {
        title: 'Coronación proteica suave',
        instruction:
          'Sirve caliente en platos hondos y añade encima tiritas finas de jamón de pavo magro o hebras de pechuga de pollo.',
      },
    ],
  },
  {
    id: 'tortilla-espinacas-suave',
    title: 'Tortilla Esponjosa de Huevo con Espinacas Tiernas (Sin Freír)',
    subtitle: 'Cena rápida del martes en sartén cerámico tapado',
    description:
      'Hojas frescas de espinaca blanqueadas al vapor e integradas en huevos batidos, cuajada lentamente a fuego mínimo bajo tapa sin inmersión en aceite.',
    categoryId: 'sopas-y-cenas',
    tagIds: ['sin-gluten', 'sin-lacteos', 'proteina-magra', 'rapido', 'digestivo-suave'],
    utensilIds: ['plancha-ceramica'],
    cookbookIds: ['sopas-y-cenas-descanso', 'express-entre-semana'],
    prepMinutes: 8,
    cookMinutes: 10,
    servings: 3,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'Blanquear previamente las espinacas reduce sus oxalatos y ablanda sus hojas, mientras la cocción al vapor bajo tapa evita cualquier compuesto irritante de la fritura.',
    familyTip:
      'Puedes cocinarla en formato individual pequeño para que darla vuelta con un plato resulte facilísimo y divertido.',
    illustration: 'spinach-omelette',
    ingredients: [
      {
        amount: 5,
        unit: 'unidades',
        name: 'Huevos frescos',
      },
      {
        amount: 2,
        unit: 'tazas',
        name: 'Hojas de espinaca tierna sin tallos gruesos',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Aceite de oliva virgen extra (mínimo para pincelar)',
      },
      {
        name: 'Pizca de sal fina y albahaca u orégano suave',
      },
    ],
    steps: [
      {
        title: 'Ablandar las espinacas al vapor',
        instruction:
          'Coloca las hojas de espinaca lavadas y aún húmedas en el sartén caliente durante 2 minutos hasta que reduzcan su volumen. Escurre el exceso de líquido y pícalas.',
      },
      {
        title: 'Mezclar con los huevos',
        instruction:
          'Bate los huevos con una pizca de sal y orégano suave, e incorpora las espinacas tibias.',
      },
      {
        title: 'Cuajar a fuego bajo con tapa',
        instruction:
          'Pincela el sartén cerámico con mínimo aceite, vierte la mezcla, tapa y cocina a fuego bajo 5 minutos hasta que cuaje casi por completo; voltea 1 minuto más sin dorar en exceso.',
      },
    ],
  },
  {
    id: 'caldo-pollo-quinoa-fideos',
    title: 'Caldo Casero Reconfortante de Pollo con Quínoa y Fideos de Arroz',
    subtitle: 'Cena ligera e hidratante para miércoles y domingo',
    description:
      'Caldo cristalino preparado con pechuga de pollo sin piel, zanahoria, zapallo y apio/perejil en rama, enriquecido con granos de quínoa y fideos finos de arroz sin gluten.',
    categoryId: 'sopas-y-cenas',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'proteina-magra',
      'digestivo-suave',
      'favorito-familiar',
    ],
    utensilIds: ['cacerola'],
    cookbookIds: ['sopas-y-cenas-descanso'],
    prepMinutes: 10,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Fácil',
    digestiveBenefit:
      'Aporta hidratación tibia, electrolitos naturales y aminoácidos suaves que reconfortan el tubo digestivo al final de la jornada.',
    familyTip:
      'El domingo aprovecha los restos del pollo al horno desmenuzado: solo hierve el caldo con los fideos de arroz 6 minutos y tendrás la cena lista al instante.',
    illustration: 'quinoa-broth',
    ingredients: [
      {
        amount: 350,
        unit: 'g',
        name: 'Pechuga de pollo sin piel (fresca o ya horneada desmenuzada)',
      },
      {
        amount: 0.33,
        unit: 'taza',
        name: 'Quínoa bien lavada',
      },
      {
        amount: 80,
        unit: 'g',
        name: 'Fideos finos de arroz o cabello de ángel certificados sin gluten',
      },
      {
        amount: 1,
        unit: 'unidad',
        name: 'Zanahoria en cubitos pequeños y 1 trozo de zapallo',
      },
      {
        amount: 6,
        unit: 'tazas',
        name: 'Agua filtrada con ramitas de perejil, laurel y sal suave',
      },
    ],
    steps: [
      {
        title: 'Elaborar el caldo limpio sin grasa',
        instruction:
          'Hierve suavemente la pechuga sin piel con el agua, la zanahoria, el zapallo y el laurel durante 18 minutos. Retira la pechuga y desmenúzala en hebras finas.',
      },
      {
        title: 'Cocer la quínoa y los fideos sin gluten',
        instruction:
          'Añade la quínoa lavada al caldo hirviendo suave por 10 minutos; luego incorpora los fideos de arroz los últimos 5 minutos junto con el pollo desmenuzado.',
      },
      {
        title: 'Servir bien tibio con perejil fresco',
        instruction:
          'Espolvorea perejil picado fino al momento de servir.',
      },
    ],
  },
  {
    id: 'peras-manzanas-asadas-algarroba',
    title: 'Peras y Manzanas Cocidas o Asadas al Horno con Canela y Algarroba',
    subtitle: 'El postre digestivo emblema de la semana (lunes, miércoles y domingo)',
    description:
      'Mitades de peras maduras y manzanas dulces horneadas lentamente con agua, canela en rama y vainilla hasta quedar mantecosas, con opción de espolvorear una nube suave de harina de algarroba.',
    categoryId: 'postres-cocidos',
    tagIds: [
      'sin-gluten',
      'sin-lacteos',
      'digestivo-suave',
      'fibra-soluble',
      'favorito-familiar',
    ],
    utensilIds: ['horno', 'cacerola'],
    cookbookIds: ['dulces-fruta-cocida-algarroba'],
    prepMinutes: 8,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'Nunca crudas: al hornear o cocer la manzana y la pera, su fibra insoluble se transforma en pectina gelificada calmante que nutre a las bifidobacterias sin distender el abdomen.',
    familyTip:
      'La harina de algarroba (carob) regala notas aromáticas similares al cacao sin cafeína, teobromina ni grasas irritantes.',
    illustration: 'baked-fruit',
    ingredients: [
      {
        amount: 3,
        unit: 'unidades',
        name: 'Peras maduras peladas, partidas por la mitad y sin semillas',
      },
      {
        amount: 3,
        unit: 'unidades',
        name: 'Manzanas dulces peladas en mitades o cuartos',
      },
      {
        amount: 0.5,
        unit: 'taza',
        name: 'Agua filtrada para el fondo de cocción',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Canela molida o en rama y ½ cdta de esencia natural de vainilla',
      },
      {
        amount: 1,
        unit: 'cdta',
        name: 'Harina de algarroba (opcional para espolvorear al servir)',
      },
    ],
    steps: [
      {
        title: 'Acomodar la fruta pelada',
        instruction:
          'Dispón las mitades de pera y manzana peladas en una fuente para horno (o en cacerola con tapa si prefieres compota rápida) con el agua, la vainilla y la canela.',
      },
      {
        title: 'Hornear hasta textura mantecosa',
        instruction:
          'Hornea a 180 °C durante 25 minutos bañando la fruta a mitad de cocción con su propio almíbar natural hasta que al pinchar esté completamente blanda.',
      },
      {
        title: 'Servir tibia o en compota',
        instruction:
          'Sirve tibia con su jugo aromático y, si deseas un matiz tipo cacao, espolvorea apenas una pizca de harina de algarroba.',
      },
    ],
  },
  {
    id: 'infusiones-agua-pepino-menta',
    title: 'Jarra Familiar de Agua Fresca con Pepino y Menta & Guía de Infusiones',
    subtitle: 'Hidratación diaria sin gas, sin cítricos, sin teína verde ni azúcares',
    description:
      'Agua filtrada reposada con láminas finas de pepino pelado y hojas frescas de menta o hierbabuena (sin rodajas de limón ni naranja), junto al protocolo de infusiones tibias del día.',
    categoryId: 'bebidas-infusiones',
    tagIds: ['sin-gluten', 'sin-lacteos', 'digestivo-suave', 'rapido', 'favorito-familiar'],
    utensilIds: ['cacerola'],
    cookbookIds: ['express-entre-semana'],
    prepMinutes: 5,
    cookMinutes: 0,
    servings: 4,
    difficulty: 'Muy fácil',
    digestiveBenefit:
      'Sustituye gaseosas, jugos cítricos y té verde por hidratación pura que evita la distensión por gas carbónico y calma los espasmos digestivos.',
    familyTip:
      'Ten siempre una jarra de vidrio en la mesa del almuerzo: sin limón ni azúcar resulta refrescante y crea un hábito saludable en toda la familia.',
    illustration: 'herbal-infusion',
    ingredients: [
      {
        amount: 1.5,
        unit: 'litros',
        name: 'Agua filtrada sin gas a temperatura ambiente o fresca',
      },
      {
        amount: 0.5,
        unit: 'unidad',
        name: 'Pepino fresco pelado y sin semillas en cintas finas',
      },
      {
        amount: 10,
        unit: 'hojas',
        name: 'Hojas frescas de menta, hierbabuena o melisa',
        note: 'No añadir rodajas de limón, naranja ni pomelo',
      },
      {
        name: 'Para infusiones calientes: flores de manzanilla, menta, hierbabuena o melisa',
      },
    ],
    steps: [
      {
        title: 'Infusionar en frío el agua familiar',
        instruction:
          'Coloca las cintas de pepino pelado y las hojas de menta ligeramente presionadas con la cuchara dentro de una jarra con el agua sin gas. Deja reposar 20 minutos.',
      },
      {
        title: 'Preparar infusiones tibias después de las comidas',
        instruction:
          'Para la sobremesa o media tarde, infusiona manzanilla, menta, hierbabuena o melisa en agua caliente (85–90 °C) durante 4 minutos.',
      },
    ],
  },
];
