import {
  accents,
  defaultTheme,
  fonts,
  neutrals,
  radii,
  spacings,
  thaiFonts,
  themeTemplates,
  type Accent,
  type HexColor,
  type RadiusStep,
  type ThemeConfig,
} from "@/lib/themes"

export const THEME_STORAGE_KEY = "ds-theme"

export type ThemeVars = Record<`--${string}`, string>

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i

const RADIUS_SCALE: Record<RadiusStep, number> = {
  sm: 0.5,
  md: 0.75,
  lg: 1,
  xl: 1.25,
  "2xl": 1.5,
  "3xl": 2,
  "4xl": 3,
}

export function isHexColor(value: string): value is HexColor {
  return HEX_COLOR.test(value)
}

/** "#F80" → "#ff8800" */
export function normalizeHex(value: HexColor): HexColor {
  const hex = value.slice(1).toLowerCase()
  return `#${hex.length === 3 ? [...hex].map((char) => char + char).join("") : hex}`
}

function channel(value: number) {
  const srgb = value / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

/** WCAG relative luminance of a hex color. */
export function luminance(color: string) {
  const hex = normalizeHex(color as HexColor)
  const [r, g, b] = [1, 3, 5].map((i) =>
    channel(parseInt(hex.slice(i, i + 2), 16))
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast ratio between two hex colors, from 1 to 21. */
export function contrastRatio(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/**
 * The color darkened, in steps toward black, until it reaches `target`
 * contrast on every surface; the color itself when it already does.
 */
export function readableShade(color: string, surfaces: string[], target: number): HexColor {
  const rgb = [1, 3, 5].map((i) => parseInt(normalizeHex(color as HexColor).slice(i, i + 2), 16))
  for (let step = 0; step <= 100; step++) {
    const shade = `#${rgb
      .map((value) => Math.round(value * (1 - step / 100)).toString(16).padStart(2, "0"))
      .join("")}` as HexColor
    if (surfaces.every((surface) => contrastRatio(shade, surface) >= target)) return shade
  }
  return "#000000"
}

/** `color` at `amount` (0–1) over an opaque `base`, as hex. */
export function tint(color: string, amount: number, base: string): HexColor {
  const channels = (hex: string) =>
    [1, 3, 5].map((i) => parseInt(normalizeHex(hex as HexColor).slice(i, i + 2), 16))
  const [top, bottom] = [channels(color), channels(base)]
  return `#${top
    .map((value, i) => Math.round(value * amount + bottom[i] * (1 - amount)).toString(16).padStart(2, "0"))
    .join("")}` as HexColor
}

/** A preset accent, or one derived from a custom hex color. */
export function resolveAccent(
  accent: ThemeConfig["accent"],
  darkText: string
): Accent {
  if (Object.hasOwn(accents, accent)) {
    return accents[accent as keyof typeof accents]
  }
  const color = normalizeHex(accent as HexColor)
  const foreground =
    contrastRatio(color, "#ffffff") >= contrastRatio(color, darkText)
      ? "#ffffff"
      : (darkText as HexColor)
  // Links and accent text keep 4.5:1 on white and on every gray's muted
  // surface, darkening the color when it's too light.
  const surfaces = ["#ffffff", ...Object.values(neutrals).map((neutral) => neutral.muted)]
  const text = readableShade(color, surfaces, 4.5)
  return {
    name: "Custom",
    color,
    hover: `color-mix(in oklab, ${color}, black 14%)`,
    foreground,
    ...(text === color ? {} : { text }),
  }
}

/** Every CSS variable a theme controls. */
export function resolveTheme(config: ThemeConfig): ThemeVars {
  const neutral = neutrals[config.neutral]
  const accent = resolveAccent(config.accent, neutral.foreground)
  const accentText = accent.text ?? accent.color
  const radius = radii[config.radius]
  const surface = neutral.surface ?? neutral.background

  const vars: ThemeVars = {
    "--background": neutral.background,
    "--foreground": neutral.foreground,
    "--card": surface,
    "--card-foreground": neutral.foreground,
    "--popover": surface,
    "--popover-foreground": neutral.foreground,
    "--muted": neutral.muted,
    "--muted-foreground": neutral.mutedForeground,
    "--faint-foreground": neutral.faintForeground,
    "--icon": neutral.icon,
    "--secondary": neutral.secondary,
    "--secondary-foreground": neutral.foreground,
    "--accent": neutral.hover,
    "--accent-foreground": neutral.foreground,
    "--border": neutral.border,
    "--input": neutral.input,
    "--input-background": neutral.inputBackground,
    "--switch-background": neutral.switchBackground,
    "--scrollbar": neutral.scrollbar,
    "--subtle": neutral.subtle,
    "--subtle-foreground": neutral.icon,
    "--sidebar": neutral.sidebar ?? neutral.muted,
    "--sidebar-foreground": neutral.sidebarForeground,
    "--sidebar-accent": neutral.hover,
    "--sidebar-accent-foreground": neutral.foreground,
    "--sidebar-border": neutral.border,
    "--primary": accent.color,
    "--primary-hover": accent.hover,
    "--primary-foreground": accent.foreground,
    // A solid ring in the accent text color: 3:1 or more on the page.
    "--ring": accentText,
    // Links also sit on muted surfaces, so they darken a step where a gray needs it.
    "--link": readableShade(accentText, [neutral.background, neutral.muted], 4.5),
    "--info": `color-mix(in srgb, ${accent.color} 10%, transparent)`,
    // Accent text on the info tint (New badges, info alerts), on the page
    // and on muted surfaces.
    "--info-foreground": readableShade(
      accentText,
      [tint(accent.color, 0.1, neutral.background), tint(accent.color, 0.1, neutral.muted)],
      4.5
    ),
    "--selection": `color-mix(in srgb, ${accent.color} 28%, transparent)`,
    "--sidebar-primary": accent.color,
    "--sidebar-primary-foreground": accent.foreground,
    "--sidebar-ring": accent.color,
    "--chart-1": accent.color,
    "--radius": `${radius.value}px`,
    "--spacing": `${spacings[config.spacing].value / 16}rem`,
    "--font-ui": fonts[config.font].stack,
    "--font-display": fonts[config.font].display ?? fonts[config.font].stack,
    "--font-thai": thaiFonts[config.thai].stack,
  }

  for (const step of Object.keys(RADIUS_SCALE) as RadiusStep[]) {
    vars[`--radius-${step}`] = `${radius.scale?.[step] ?? radius.value * RADIUS_SCALE[step]}px`
  }

  return vars
}

/** The theme as a CSS rule, e.g. for app/globals.css in another project. */
export function themeToCss(config: ThemeConfig, selector = ":root") {
  const lines = Object.entries(resolveTheme(config)).map(
    ([name, value]) => `  ${name}: ${value};`
  )
  return `${selector} {\n${lines.join("\n")}\n}`
}

/** The theme as a `defaultTheme` declaration for lib/themes.ts. */
export function themeToConfigSnippet(config: ThemeConfig) {
  return [
    "export const defaultTheme: ThemeConfig = {",
    `  accent: "${config.accent}",`,
    `  neutral: "${config.neutral}",`,
    `  radius: "${config.radius}",`,
    `  spacing: "${config.spacing}",`,
    `  font: "${config.font}",`,
    `  thai: "${config.thai}",`,
    "}",
  ].join("\n")
}

export function isThemeConfig(value: unknown): value is ThemeConfig {
  if (!value || typeof value !== "object") {
    return false
  }
  const { accent, neutral, radius, spacing, font, thai } = value as Record<string, unknown>
  return (
    typeof accent === "string" &&
    (Object.hasOwn(accents, accent) || isHexColor(accent)) &&
    typeof neutral === "string" &&
    Object.hasOwn(neutrals, neutral) &&
    typeof radius === "string" &&
    Object.hasOwn(radii, radius) &&
    typeof spacing === "string" &&
    Object.hasOwn(spacings, spacing) &&
    typeof font === "string" &&
    Object.hasOwn(fonts, font) &&
    typeof thai === "string" &&
    Object.hasOwn(thaiFonts, thai)
  )
}

/**
 * A saved config, or null. Themes saved before `spacing` existed get 4.5px, as
 * they had then, and Comfortable (4.5px, which became the default) maps to it.
 * Those saved before the Thai font could be picked get the default one.
 */
export function parseThemeConfig(value: unknown): ThemeConfig | null {
  if (!value || typeof value !== "object") {
    return null
  }
  const saved: Record<string, unknown> = { spacing: "default", thai: defaultTheme.thai, ...value }
  const config = { ...saved, spacing: saved.spacing === "comfortable" ? "default" : saved.spacing }
  return isThemeConfig(config) ? config : null
}

/** Goes up when a default changes in a way that saved themes should follow. */
export const THEME_VERSION = 2

/**
 * What the browser has saved. Before version 2 every theme had Inter unless
 * another font was picked, so those move to Google Sans along with the default.
 */
export function parseSavedTheme(saved: unknown): ThemeConfig | null {
  if (!saved || typeof saved !== "object") {
    return null
  }
  const { config: value, version } = saved as Record<string, unknown>
  const config = parseThemeConfig(value)
  return config && version !== THEME_VERSION && config.font === "inter"
    ? { ...config, font: defaultTheme.font }
    : config
}

export function sameTheme(a: ThemeConfig, b: ThemeConfig) {
  return (
    a.accent.toLowerCase() === b.accent.toLowerCase() &&
    a.neutral === b.neutral &&
    a.radius === b.radius &&
    a.spacing === b.spacing &&
    a.font === b.font &&
    a.thai === b.thai
  )
}

export function findTemplate(config: ThemeConfig) {
  return themeTemplates.find((template) => sameTheme(template.config, config))
}
