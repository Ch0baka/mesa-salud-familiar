import { ShoppingListCollection } from '../core/types';

/**
 * LISTAS DE COMPRAS ORGANIZADAS POR PASILLOS (Inspirado en Shopping Lists de Mealie)
 * Para agregar nuevas listas o ítems manualmente con Antigravity, edita este arreglo.
 */
export const SHOPPING_LISTS: ShoppingListCollection[] = [
  {
    id: 'compra-semanal-completa',
    title: 'Compra Semanal Completa — Menú Familiar 7 Días',
    subtitle: 'Todos los ingredientes frescos y secos para cubrir de Lunes a Domingo',
    description:
      'Agrupada por pasillos del supermercado o feria para hacer una compra ágil, verificando siempre certificaciones sin gluten y ausencia de derivados lácteos.',
    householdScale: 'Familia (3 a 4 personas · 7 días)',
    items: [
      // Pasillo 1: Frutas y Verduras Permitidas
      {
        id: 'sem-zapallo',
        name: 'Zapallo camote o butternut',
        quantity: '1,5 kg',
        aisle: 'Frutas y Verduras Permitidas',
        verificationNote: 'Base para cremas y sopas de lunes, jueves y viernes',
      },
      {
        id: 'sem-zanahoria',
        name: 'Zanahorias frescas',
        quantity: '1,2 kg',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-papas',
        name: 'Papas para puré y cocción',
        quantity: '1,5 kg',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-zapallito',
        name: 'Zapallitos italianos (zucchini) tiernos',
        quantity: '3 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-betarraga',
        name: 'Betarragas (remolachas)',
        quantity: '4 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-espinaca-acelga',
        name: 'Espinaca tierna (1 atado) y acelga fresca (1 atado)',
        quantity: '2 atados',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-lechuga-pepino',
        name: 'Lechuga tierna mantecosa/costina y 1 pepino fresco',
        quantity: '2 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-tomates',
        name: 'Tomates maduros para pelar y despepitar',
        quantity: '1 kg',
        aisle: 'Frutas y Verduras Permitidas',
        verificationNote: 'Para salsa casera suave (no comprar salsa industrial con morrón)',
      },
      {
        id: 'sem-palta',
        name: 'Paltas (aguacates) en punto de madurez',
        quantity: '3 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'sem-manzanas-peras',
        name: 'Manzanas dulces (1 kg) y peras maduras (1 kg)',
        quantity: '2 kg total',
        aisle: 'Frutas y Verduras Permitidas',
        verificationNote: 'Consumir siempre cocidas, al horno o en compota',
      },
      {
        id: 'sem-platanos',
        name: 'Plátanos maduros',
        quantity: '4 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },

      // Pasillo 2: Carnes Blancas, Pescados y Huevos
      {
        id: 'sem-pollo',
        name: 'Pechuga de pollo fresca (para plancha, horno y caldos)',
        quantity: '1,8 kg',
        aisle: 'Carnes Blancas, Pescados y Huevos',
        verificationNote: 'Retirar toda la piel y grasa visible',
      },
      {
        id: 'sem-pavo',
        name: 'Pechuga de pavo en filetes (550 g) y pavo molido magro (500 g)',
        quantity: '1,05 kg',
        aisle: 'Carnes Blancas, Pescados y Huevos',
      },
      {
        id: 'sem-pescado',
        name: 'Filetes frescos de merluza, reineta o salmón',
        quantity: '8 filetes',
        aisle: 'Carnes Blancas, Pescados y Huevos',
      },
      {
        id: 'sem-vacuno',
        name: 'Carne de vacuno magra (posta rosada o asiento)',
        quantity: '550 g',
        aisle: 'Carnes Blancas, Pescados y Huevos',
      },
      {
        id: 'sem-jamon-pavo',
        name: 'Jamón de pavo o pollo cocido magro (bajo en sodio y grasa)',
        quantity: '200 g',
        aisle: 'Carnes Blancas, Pescados y Huevos',
        verificationNote: 'Verificar que no contenga proteínas lácteas ni gluten',
      },
      {
        id: 'sem-huevos',
        name: 'Huevos frescos',
        quantity: '1 docena (12 u.)',
        aisle: 'Carnes Blancas, Pescados y Huevos',
      },

      // Pasillo 3: Despensa Certificada Sin Gluten
      {
        id: 'sem-pan-sg',
        name: 'Pan de molde o hogaza certificado Sin Gluten',
        quantity: '2 envases',
        aisle: 'Despensa Certificada Sin Gluten',
        verificationNote: 'Sello espiga barrada · Libre de trigo y libre de leche/suero',
      },
      {
        id: 'sem-fideos-sg',
        name: 'Fideos de arroz, quínoa o trigo sarraceno certificados Sin Gluten',
        quantity: '2 paquetes (400 g c/u)',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'sem-avena-sg',
        name: 'Hojuelas de avena certificada Sin Gluten',
        quantity: '500 g',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'sem-harina-arroz',
        name: 'Harina de arroz certificada Sin Gluten (para panquecas)',
        quantity: '500 g',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'sem-arroz',
        name: 'Arroz blanco grano largo (1 kg) y arroz integral (500 g)',
        quantity: '1,5 kg',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'sem-quinoa',
        name: 'Quínoa blanca en grano',
        quantity: '500 g',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'sem-lentejas-martini',
        name: 'Lentejas rojas peladas (tipo "Martini")',
        quantity: '500 g',
        aisle: 'Despensa Certificada Sin Gluten',
        verificationNote: 'Únicamente legumbres peladas sin hollejo',
      },

      // Pasillo 4: Bebidas Vegetales e Infusiones
      {
        id: 'sem-bebida-veg',
        name: 'Bebida vegetal de almendra o arroz (enriquecida con calcio)',
        quantity: '2 litros',
        aisle: 'Bebidas Vegetales e Infusiones',
        verificationNote: 'Sin azúcar añadida y certificada sin gluten',
      },
      {
        id: 'sem-infusiones',
        name: 'Infusiones naturales de manzanilla, menta, hierbabuena y melisa',
        quantity: '3 cajas / hierba suelta',
        aisle: 'Bebidas Vegetales e Infusiones',
        verificationNote: 'No llevar té verde, mate ni gaseosas',
      },

      // Pasillo 5: Hierbas Suaves, Semillas y Aceites
      {
        id: 'sem-oliva',
        name: 'Aceite de oliva virgen extra primera presión en frío',
        quantity: '500 ml',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
      },
      {
        id: 'sem-hierbas',
        name: 'Perejil, cilantro y albahaca frescos + orégano, laurel y cúrcuma',
        quantity: 'Surtido aromático',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
      },
      {
        id: 'sem-algarroba-canela',
        name: 'Harina de algarroba (carob), canela dulce y esencia natural de vainilla',
        quantity: '1 envase c/u',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
        verificationNote: 'Reemplazo saludable del chocolate',
      },
      {
        id: 'sem-tahini',
        name: 'Pasta de sésamo (tahini) 100 % pura sin maní',
        quantity: '1 frasco pequeño',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
      },
    ],
  },
  {
    id: 'despensa-base-segura',
    title: 'Fondo de Despensa Familiar Sin Gluten ni Irritantes',
    subtitle: 'Stock mensual de no perecibles para tener siempre en casa',
    description:
      'Lista pensada para abastecer la alacena familiar una vez al mes y resolver cualquier desayuno, sopa o almuerzo sin improvisar con harinas prohibidas.',
    householdScale: 'Reposición mensual de alacena',
    items: [
      {
        id: 'desp-1',
        name: 'Arroz blanco y arroz integral',
        quantity: '2 kg + 1 kg',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'desp-2',
        name: 'Quínoa blanca y fideos de arroz certificados sin gluten',
        quantity: '1 kg + 3 paquetes',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'desp-3',
        name: 'Lentejas rojas peladas ("Martini") y arvejas partidas peladas',
        quantity: '2 paquetes',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'desp-4',
        name: 'Avena certificada sin gluten y harina de arroz fina',
        quantity: '1 kg + 1 kg',
        aisle: 'Despensa Certificada Sin Gluten',
      },
      {
        id: 'desp-5',
        name: 'Bebidas vegetales UHT de almendra y arroz sin azúcar',
        quantity: '4 cajas de 1 L',
        aisle: 'Bebidas Vegetales e Infusiones',
      },
      {
        id: 'desp-6',
        name: 'Semillas de chía y linaza molidas + harina de algarroba',
        quantity: '250 g c/u',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
      },
    ],
  },
  {
    id: 'reposicion-express-feria',
    title: 'Reposición Rápida de Frescos y Fruta para Cocer',
    subtitle: 'Compra corta de mitad de semana en feria o verdulería',
    description:
      'Ideal para reponer vegetales suaves, hierbas frescas y frutas para compota en 10 minutos.',
    householdScale: 'Mitad de semana (3 días)',
    items: [
      {
        id: 'exp-1',
        name: 'Manzanas dulces y peras maduras para asar',
        quantity: '6 unidades + 6 unidades',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'exp-2',
        name: 'Zapallo trozado, zanahorias y espinaca fresca',
        quantity: '700 g + 6 u. + 1 atado',
        aisle: 'Frutas y Verduras Permitidas',
      },
      {
        id: 'exp-3',
        name: 'Menta fresca, albahaca y perejil',
        quantity: '1 manojo de cada una',
        aisle: 'Hierbas Suaves, Semillas y Aceites',
      },
      {
        id: 'exp-4',
        name: 'Pan fresco certificado sin gluten y huevos de campo',
        quantity: '1 bolsa + 6 huevos',
        aisle: 'Carnes Blancas, Pescados y Huevos',
      },
    ],
  },
];
