export type ThemeMode = 'dark' | 'light' | 'sepia' | 'oled' | 'slate' | 'sage';

export type AccentColorOption =
  | 'sony'
  | 'blue'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'amber'
  | 'cyan'
  | 'slate';

export type FontFamilyOption =
  | 'sans'
  | 'serif'
  | 'mono'
  | 'jakarta'
  | 'merriweather'
  | 'literata'
  | 'macos'
  | 'antigravity'
  | 'plex'
  | 'source'
  | 'newsreader'
  | 'spectral';

export type FontSizeScale = 'sm' | 'md' | 'lg' | 'xl';
export type ContentMarginOption = 'narrow' | 'normal' | 'wide';
export type PageLayoutOption = 'single' | 'double';
export type LineSpacingOption = 'compact' | 'normal' | 'relaxed';

export interface ReaderSettings {
  theme: ThemeMode;
  accentColor: AccentColorOption;
  fontFamily: FontFamilyOption;
  fontSize: FontSizeScale;
  lineSpacing: LineSpacingOption;
  contentMargin: ContentMarginOption;
  pageLayout: PageLayoutOption;
  showDigestiveNotes: boolean;
}

export type ModuleId =
  | 'recetas'
  | 'planificador'
  | 'compras'
  | 'recetarios'
  | 'organizadores'
  | 'plan-restricciones'
  | 'concienciacion';

export interface TocHeading {
  anchor: string;
  text: string;
  level: 2 | 3;
}

export interface ModuleChapterItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
}

export interface AppModuleDefinition {
  id: ModuleId;
  title: string;
  badgeText: string;
  description: string;
  isAvailable: boolean;
  chapters: ModuleChapterItem[];
}

export interface OrganizerCategory {
  id: string;
  name: string;
  description: string;
  mealMoment: string;
}

export interface OrganizerTag {
  id: string;
  name: string;
  description: string;
}

export interface OrganizerUtensil {
  id: string;
  name: string;
  description: string;
  gentleCookingReason: string;
}

export interface RecipeIngredient {
  amount?: number;
  unit?: string;
  name: string;
  note?: string;
  group?: string;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  tip?: string;
}

export type IllustrationVariant =
  | 'breakfast-bowl'
  | 'grilled-poultry'
  | 'pumpkin-soup'
  | 'baked-fish'
  | 'spinach-omelette'
  | 'gf-pasta'
  | 'quinoa-broth'
  | 'lean-beef'
  | 'rice-pancakes'
  | 'red-lentils'
  | 'herb-roast'
  | 'baked-fruit'
  | 'herbal-infusion'
  | 'avocado-toast';

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categoryId: string;
  tagIds: string[];
  utensilIds: string[];
  cookbookIds: string[];
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: 'Fácil' | 'Muy fácil' | 'Media';
  digestiveBenefit: string;
  familyTip: string;
  illustration: IllustrationVariant;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export interface Cookbook {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  occasion: string;
  recipeIds: string[];
}

export type MealMomentType = 'Desayuno' | 'Almuerzo' | 'Cena';

export interface PlannedMealSlot {
  moment: MealMomentType;
  verbatimText: string;
  recipeId: string;
  sideRecipeId?: string;
}

export interface DayMealPlan {
  id: string;
  dayName: string;
  shortLabel: string;
  digestiveFocus: string;
  infusionRecommendation: string;
  meals: PlannedMealSlot[];
}

export type SupermarketAisle =
  | 'Frutas y Verduras Permitidas'
  | 'Carnes Blancas, Pescados y Huevos'
  | 'Despensa Certificada Sin Gluten'
  | 'Bebidas Vegetales e Infusiones'
  | 'Hierbas Suaves, Semillas y Aceites';

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: string;
  aisle: SupermarketAisle;
  verificationNote?: string;
}

export interface ShoppingListCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  householdScale: string;
  items: ShoppingListItem[];
}

export interface ReplacementRow {
  prohibited: string;
  prohibitedDetail?: string;
  allowedReplacement: string;
  preparationNotes: string;
}

export interface RecipeFilterState {
  query: string;
  categoryId: string | null;
  tagId: string | null;
  utensilId: string | null;
  cookbookId: string | null;
  maxMinutes: number | null;
}
