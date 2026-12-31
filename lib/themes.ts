// Theme configuration. This is the one file to edit to change how the design
// system looks: `defaultTheme` is what every visitor sees until they pick
// something else on the /theme page.

export type AccentId =
  | "arc"
  | "blue"
  | "orange"
  | "green"
  | "purple"
  | "pink"
  | "red"
  | "brown"
  | "yellow"
  | "graphite"
export type NeutralId = "arc" | "warm" | "sand" | "rose" | "neutral" | "cool" | "sage" | "iris"
export type RadiusId = "arc" | "none" | "sharp" | "default" | "round"
export type SpacingId = "compact" | "default" | "spacious"
export type FontId = "google" | "inter" | "plex" | "system"
export type ThaiFontId = "google" | "noto" | "anuphan" | "plex"
export type HexColor = `#${string}`

export type ThemeConfig = {
  /** A preset accent, or any hex color. */
  accent: AccentId | HexColor
  neutral: NeutralId
  radius: RadiusId
  spacing: SpacingId
  /** Latin letters and digits. */
  font: FontId
  /** Thai letters, whichever `font` is on. */
  thai: ThaiFontId
}

export type Accent = {
  name: string
  color: HexColor
  /** Primary button hover; a color-mix() for custom colors. */
  hover: string
  /** Text drawn on top of the accent. */
  foreground: HexColor
  /**
   * The accent as text (links, "New" badges) when `color` is too light to
   * read on white. Defaults to `color`.
   */
  text?: HexColor
}

export const accents: Record<AccentId, Accent> = {
  // Each accent is dark enough for white text on it and for links on white
  // and muted surfaces (4.5:1, WCAG AA); lib/contrast.test.ts checks them.
  arc: { name: "Arc blue", color: "#0f67e0", hover: "#0b5ac5", foreground: "#ffffff" },
  blue: { name: "Blue", color: "#1f74c8", hover: "#1b66b0", foreground: "#ffffff" },
  orange: { name: "Orange", color: "#af5d0b", hover: "#9a520a", foreground: "#ffffff" },
  green: { name: "Green", color: "#427e5e", hover: "#3a6f53", foreground: "#ffffff" },
  purple: { name: "Purple", color: "#8b61aa", hover: "#7a5596", foreground: "#ffffff" },
  pink: { name: "Pink", color: "#ba4985", hover: "#a44075", foreground: "#ffffff" },
  red: { name: "Red", color: "#c64742", hover: "#ae3e3a", foreground: "#ffffff" },
  brown: { name: "Brown", color: "#986750", hover: "#865b46", foreground: "#ffffff" },
  // Dark text on yellow; yellow text uses a darker shade.
  yellow: {
    name: "Yellow",
    color: "#cb912f",
    hover: "#b07b22",
    foreground: "#2c2c2b",
    text: "#956a22",
  },
  graphite: { name: "Graphite", color: "#2c2c2b", hover: "#4a4a48", foreground: "#ffffff" },
}

export type Neutral = {
  name: string
  background: string
  /** Cards, menus and dialogs, when they're lighter than the page. */
  surface?: string
  foreground: string
  /** Muted surfaces, and the sidebar unless it has its own. */
  muted: string
  /** Secondary text: 4.5:1 on the page, muted and secondary surfaces. */
  mutedForeground: string
  /** Decorative text and markers, never needed to read the page: 3:1. */
  faintForeground: string
  icon: string
  secondary: string
  /** Translucent hover and selected tint. */
  hover: string
  border: string
  /**
   * Borders of fields, outline buttons, badges and keycaps. Kept light for
   * the minimal look: about 1.3–1.4:1, below WCAG 1.4.11's 3:1 by choice. Labels
   * name each field, and focus draws a solid accent ring.
   */
  input: string
  inputBackground: string
  switchBackground: string
  scrollbar: string
  /** Neutral badge and key fill. */
  subtle: string
  /** The sidebar, when it isn't `muted`. */
  sidebar?: string
  sidebarForeground: string
}

export const neutrals: Record<NeutralId, Neutral> = {
  // Arc's grays: pure neutral, white surfaces on a page one step darker, and
  // a sidebar a step darker than that.
  arc: {
    name: "Arc",
    background: "#fcfcfc",
    surface: "#ffffff",
    foreground: "#171717",
    muted: "#f6f6f6",
    mutedForeground: "#5f5f5f",
    faintForeground: "#8c8c8c",
    icon: "#737373",
    secondary: "#f1f1f1",
    hover: "rgba(0, 0, 0, 0.045)",
    border: "#ececec",
    input: "#d9d9d9",
    inputBackground: "#ffffff",
    switchBackground: "#e1e1e1",
    scrollbar: "#cfcfcf",
    subtle: "rgba(0, 0, 0, 0.06)",
    sidebar: "#f7f7f7",
    sidebarForeground: "#525252",
  },
  warm: {
    name: "Warm",
    background: "#ffffff",
    foreground: "#2c2c2b",
    muted: "#f9f8f7",
    mutedForeground: "#706e69",
    faintForeground: "#928f8b",
    icon: "#8e8b86",
    secondary: "#f2f1ef",
    hover: "rgba(55, 53, 47, 0.06)",
    border: "#f0efed",
    input: "#e6e5e3",
    inputBackground: "rgba(84, 72, 49, 0.04)",
    switchBackground: "#dbdad6",
    scrollbar: "#d3d1cb",
    subtle: "rgba(84, 72, 49, 0.12)",
    sidebarForeground: "#5f5e59",
  },
  // Warmer tones: Sand leans cream, Rose leans blush. Each is the Cool
  // scale's lightness turned to its own hue, so text keeps the same contrast.
  sand: {
    name: "Sand",
    background: "#ffffff",
    foreground: "#322715",
    muted: "#fdf9f4",
    mutedForeground: "#7b6d58",
    faintForeground: "#9b8f7e",
    icon: "#9b8e7a",
    secondary: "#faf4ea",
    hover: "rgba(50, 39, 21, 0.06)",
    border: "#f7f1e7",
    input: "#f2e6d4",
    inputBackground: "rgba(50, 39, 21, 0.03)",
    switchBackground: "#e0d9d0",
    scrollbar: "#dad3c7",
    subtle: "rgba(50, 39, 21, 0.09)",
    sidebarForeground: "#6a5d49",
  },
  rose: {
    name: "Rose",
    background: "#ffffff",
    foreground: "#362324",
    muted: "#fef8f8",
    mutedForeground: "#816869",
    faintForeground: "#a08b8c",
    icon: "#a1898a",
    secondary: "#fcf2f2",
    hover: "rgba(54, 35, 36, 0.06)",
    border: "#f9efef",
    input: "#f5e2e3",
    inputBackground: "rgba(54, 35, 36, 0.03)",
    switchBackground: "#e3d7d8",
    scrollbar: "#ded0d0",
    subtle: "rgba(54, 35, 36, 0.09)",
    sidebarForeground: "#6f5859",
  },
  neutral: {
    name: "Neutral",
    background: "#ffffff",
    foreground: "#2b2b2b",
    muted: "#f8f8f8",
    mutedForeground: "#6e6e6e",
    faintForeground: "#909090",
    icon: "#8b8b8b",
    secondary: "#f1f1f1",
    hover: "rgba(0, 0, 0, 0.05)",
    border: "#eeeeee",
    input: "#e4e4e4",
    inputBackground: "rgba(0, 0, 0, 0.03)",
    switchBackground: "#d9d9d9",
    scrollbar: "#d0d0d0",
    subtle: "rgba(0, 0, 0, 0.08)",
    sidebarForeground: "#5c5c5c",
  },
  cool: {
    name: "Cool",
    background: "#ffffff",
    foreground: "#1e293b",
    muted: "#f8fafc",
    mutedForeground: "#627188",
    faintForeground: "#8592a5",
    icon: "#8391a7",
    secondary: "#f1f5f9",
    hover: "rgba(30, 41, 59, 0.06)",
    border: "#eef2f6",
    input: "#e2e8f0",
    inputBackground: "rgba(30, 41, 59, 0.03)",
    switchBackground: "#d4dbe5",
    scrollbar: "#cbd5e1",
    subtle: "rgba(30, 41, 59, 0.09)",
    sidebarForeground: "#526075",
  },
  // Cooler tones: Sage leans green, Iris leans violet.
  sage: {
    name: "Sage",
    background: "#ffffff",
    foreground: "#1c2d24",
    muted: "#f7fbf9",
    mutedForeground: "#5f7468",
    faintForeground: "#84968c",
    icon: "#81968a",
    secondary: "#eff7f2",
    hover: "rgba(28, 45, 36, 0.06)",
    border: "#ecf4ef",
    input: "#ddece3",
    inputBackground: "rgba(28, 45, 36, 0.03)",
    switchBackground: "#d4ddd7",
    scrollbar: "#cbd7d0",
    subtle: "rgba(28, 45, 36, 0.09)",
    sidebarForeground: "#516559",
  },
  iris: {
    name: "Iris",
    background: "#ffffff",
    foreground: "#282638",
    muted: "#faf9fe",
    mutedForeground: "#6e6c83",
    faintForeground: "#908ea2",
    icon: "#8f8da3",
    secondary: "#f4f3fc",
    hover: "rgba(40, 38, 56, 0.06)",
    border: "#f1f0f9",
    input: "#e7e5f5",
    inputBackground: "rgba(40, 38, 56, 0.03)",
    switchBackground: "#dad9e3",
    scrollbar: "#d3d2df",
    subtle: "rgba(40, 38, 56, 0.09)",
    sidebarForeground: "#5e5c72",
  },
}

/** The steps of the radius scale, from badges to large panels. */
export type RadiusStep = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl"

/**
 * Base radius in px. The scale (rounded-sm … rounded-4xl) derives from it,
 * unless `scale` sets each step.
 */
export const radii: Record<
  RadiusId,
  { name: string; value: number; scale?: Record<RadiusStep, number> }
> = {
  // Arc's radii: 14px controls, 20px cards and menus, 24px dialogs.
  arc: {
    name: "Arc",
    value: 20,
    scale: { sm: 8, md: 14, lg: 20, xl: 20, "2xl": 24, "3xl": 28, "4xl": 36 },
  },
  none: { name: "None", value: 0 },
  sharp: { name: "Sharp", value: 4 },
  default: { name: "Medium", value: 8 },
  round: { name: "Round", value: 12 },
}

/**
 * Base spacing in px (Tailwind's --spacing). Every padding, gap, height and
 * size utility multiplies it; text sizes stay the same.
 */
export const spacings: Record<SpacingId, { name: string; value: number }> = {
  compact: { name: "Compact", value: 4 },
  default: { name: "Default", value: 4.5 },
  spacious: { name: "Spacious", value: 5 },
}

/**
 * Latin UI font, and the one large headings use when it differs. None of them
 * brings Thai letters; those come from `thaiFonts`.
 */
export const fonts: Record<FontId, { name: string; stack: string; display?: string }> = {
  google: { name: "Google Sans", stack: "var(--font-google-latin)" },
  inter: { name: "Inter", stack: "var(--font-inter)", display: "var(--font-geist)" },
  plex: { name: "IBM Plex Sans", stack: "var(--font-plex-sans)" },
  system: {
    name: "System",
    stack: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial',
  },
}

/**
 * Thai font, for text and headings alike. The default keeps the small loops
 * that tell ก ถ ภ or ค ด apart, which matters at 13px; the others leave them out.
 */
export const thaiFonts: Record<ThaiFontId, { name: string; stack: string }> = {
  google: { name: "Google Sans", stack: "var(--font-google-thai)" },
  noto: { name: "Noto Sans Thai", stack: "var(--font-noto-thai)" },
  anuphan: { name: "Anuphan", stack: "var(--font-anuphan)" },
  plex: { name: "IBM Plex Sans Thai", stack: "var(--font-plex-thai)" },
}

export type TemplateId =
  | "default"
  | "notion"
  | "orange"
  | "graphite"
  | "ocean"
  | "forest"
  | "berry"
  | "lavender"
  | "clay"

export type ThemeTemplate = {
  id: TemplateId
  name: string
  description: string
  config: ThemeConfig
}

export const themeTemplates: ThemeTemplate[] = [
  {
    id: "default",
    name: "Default",
    description: "Arc blue on clean grays.",
    config: { accent: "arc", neutral: "arc", radius: "arc", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "notion",
    name: "Notion",
    description: "Soft blue on warm grays.",
    config: { accent: "blue", neutral: "warm", radius: "default", spacing: "default", font: "google", thai: "google" },
  },
  {
    id: "orange",
    name: "Orange",
    description: "Warm orange accent.",
    config: { accent: "orange", neutral: "warm", radius: "arc", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "graphite",
    name: "Graphite",
    description: "Monochrome, crisp corners.",
    config: { accent: "graphite", neutral: "neutral", radius: "sharp", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Blue on cool slate.",
    config: { accent: "blue", neutral: "cool", radius: "round", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "forest",
    name: "Forest",
    description: "Green with IBM Plex Sans.",
    config: { accent: "green", neutral: "warm", radius: "round", spacing: "compact", font: "plex", thai: "google" },
  },
  {
    id: "berry",
    name: "Berry",
    description: "Pink on pure grays.",
    config: { accent: "pink", neutral: "neutral", radius: "arc", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "Purple on cool slate.",
    config: { accent: "purple", neutral: "cool", radius: "round", spacing: "compact", font: "google", thai: "google" },
  },
  {
    id: "clay",
    name: "Clay",
    description: "Earthy brown, sharp corners.",
    config: { accent: "brown", neutral: "warm", radius: "sharp", spacing: "compact", font: "plex", thai: "google" },
  },
]

export const defaultTheme: ThemeConfig = {
  accent: "arc",
  neutral: "arc",
  radius: "arc",
  spacing: "compact",
  font: "google",
  thai: "google",
}
