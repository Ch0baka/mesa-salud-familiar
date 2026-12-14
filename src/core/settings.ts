import {
  AccentColorOption,
  ContentMarginOption,
  FontFamilyOption,
  FontSizeScale,
  LineSpacingOption,
  PageLayoutOption,
  ReaderSettings,
  ThemeMode,
} from './types';

export const SETTINGS_STORAGE_KEY = 'reader_settings_v1';
export const CHAPTER_TOC_STORAGE_KEY = 'chapter_subtoc_expanded_v1';
export const CHECKLIST_STORAGE_KEY = 'family_kitchen_checks_v1';

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  theme: 'dark',
  accentColor: 'sony',
  fontFamily: 'sans',
  fontSize: 'md',
  lineSpacing: 'normal',
  contentMargin: 'normal',
  pageLayout: 'single',
  showDigestiveNotes: true,
};

const VALID_THEMES: readonly ThemeMode[] = ['dark', 'light', 'sepia', 'oled', 'slate', 'sage'];
const VALID_ACCENTS: readonly AccentColorOption[] = [
  'sony',
  'blue',
  'emerald',
  'violet',
  'rose',
  'amber',
  'cyan',
  'slate',
];
const VALID_FONTS: readonly FontFamilyOption[] = [
  'sans',
  'serif',
  'mono',
  'jakarta',
  'merriweather',
  'literata',
  'macos',
  'antigravity',
  'plex',
  'source',
  'newsreader',
  'spectral',
];
const VALID_SIZES: readonly FontSizeScale[] = ['sm', 'md', 'lg', 'xl'];
const VALID_SPACINGS: readonly LineSpacingOption[] = ['compact', 'normal', 'relaxed'];
const VALID_MARGINS: readonly ContentMarginOption[] = ['narrow', 'normal', 'wide'];
const VALID_LAYOUTS: readonly PageLayoutOption[] = ['single', 'double'];

function isOneOf<T extends string>(val: unknown, allowed: readonly T[]): val is T {
  return typeof val === 'string' && (allowed as readonly string[]).includes(val);
}

export function normalizeReaderSettings(raw: unknown): ReaderSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_READER_SETTINGS };
  }
  const obj = raw as Record<string, unknown>;
  return {
    theme: isOneOf(obj.theme, VALID_THEMES) ? obj.theme : DEFAULT_READER_SETTINGS.theme,
    accentColor: isOneOf(obj.accentColor, VALID_ACCENTS)
      ? obj.accentColor
      : DEFAULT_READER_SETTINGS.accentColor,
    fontFamily: isOneOf(obj.fontFamily, VALID_FONTS)
      ? obj.fontFamily
      : DEFAULT_READER_SETTINGS.fontFamily,
    fontSize: isOneOf(obj.fontSize, VALID_SIZES)
      ? obj.fontSize
      : DEFAULT_READER_SETTINGS.fontSize,
    lineSpacing: isOneOf(obj.lineSpacing, VALID_SPACINGS)
      ? obj.lineSpacing
      : DEFAULT_READER_SETTINGS.lineSpacing,
    contentMargin: isOneOf(obj.contentMargin, VALID_MARGINS)
      ? obj.contentMargin
      : DEFAULT_READER_SETTINGS.contentMargin,
    pageLayout: isOneOf(obj.pageLayout, VALID_LAYOUTS)
      ? obj.pageLayout
      : DEFAULT_READER_SETTINGS.pageLayout,
    showDigestiveNotes:
      typeof obj.showDigestiveNotes === 'boolean'
        ? obj.showDigestiveNotes
        : DEFAULT_READER_SETTINGS.showDigestiveNotes,
  };
}

export function loadReaderSettings(): ReaderSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_READER_SETTINGS };
    return normalizeReaderSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_READER_SETTINGS };
  }
}

export function loadChapterTocExpanded(): boolean {
  try {
    const raw = localStorage.getItem(CHAPTER_TOC_STORAGE_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveChapterTocExpanded(expanded: boolean): void {
  try {
    localStorage.setItem(CHAPTER_TOC_STORAGE_KEY, String(expanded));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCheckedMap(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCheckedMap(map: Record<string, boolean>): void {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Escala cantidades de ingredientes de forma legible para la cocina familiar (ej. 1.5 -> "1 ½", 0.25 -> "¼")
 */
export function formatScaledAmount(amount: number | undefined, factor: number): string {
  if (amount === undefined) return '';
  const scaled = amount * factor;
  const rounded = Math.round(scaled * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;

  const near = (target: number) => Math.abs(frac - target) < 0.04;
  let fracSymbol = '';
  if (near(0.25)) fracSymbol = '¼';
  else if (near(0.33)) fracSymbol = '⅓';
  else if (near(0.5)) fracSymbol = '½';
  else if (near(0.66)) fracSymbol = '⅔';
  else if (near(0.75)) fracSymbol = '¾';

  if (fracSymbol) {
    return whole > 0 ? `${whole} ${fracSymbol}` : fracSymbol;
  }
  if (Math.abs(rounded - Math.round(rounded)) < 0.04) {
    return String(Math.round(rounded));
  }
  return rounded.toFixed(1).replace(/\.0$/, '');
}
