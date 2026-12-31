import type { Metadata, Viewport } from "next"
import {
  Anuphan,
  Geist,
  Google_Sans,
  IBM_Plex_Sans,
  IBM_Plex_Sans_Thai,
  Inter,
  Noto_Sans_Thai,
} from "next/font/google"
import localFont from "next/font/local"
import { getLocale, getTranslations } from "next-intl/server"

import { KeepPlace } from "@/components/docs/keep-place"
import { FocusMode } from "@/components/focus-mode"
import { ScrollbarSize } from "@/components/scrollbar-size"
import { ThemeScript } from "@/components/theme/theme-script"
import { ThemeSync } from "@/components/theme/theme-sync"
import { SoundProvider } from "@/components/ui/sound"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ClientMessages } from "@/i18n/client-messages"
import { routing } from "@/i18n/routing"
import { siteConfig, siteUrl } from "@/lib/site"
import { themeToCss } from "@/lib/theme-vars"
import { defaultTheme } from "@/lib/themes"

import "../globals.css"

// Google Sans's Latin letters and digits, on their own. next/font/google always
// brings its Thai along, which would come before any other Thai font picked in
// the theme settings. The file is Google Fonts' own; its license is beside it.
const googleLatin = localFont({
  src: "../fonts/google-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-google-latin",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
})

// Optional fonts from the theme settings; only downloaded when they are used.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
})

// Large headings with Inter, as in Arc.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  preload: false,
})

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  preload: false,
})

// The Latin fonts have no Thai glyphs, so Thai comes from the next in the stack.
const googleThai = Google_Sans({
  subsets: ["thai"],
  variable: "--font-google-thai",
  // Next has no measurements for it, and the fallback it would make has no Thai either.
  adjustFontFallback: false,
})

// The theme settings' other Thai fonts, also only downloaded when used.
const notoThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-noto-thai",
  preload: false,
})

const anuphan = Anuphan({
  subsets: ["thai"],
  variable: "--font-anuphan",
  preload: false,
})

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-thai",
  preload: false,
})

const fontVariables = [googleLatin, inter, geist, plexSans, googleThai, notoThai, anuphan, plexThai]
  .map((font) => font.variable)
  .join(" ")

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata")

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteConfig.name,
      template: `%s · ${siteConfig.name}`,
    },
    description: t("description"),
  }
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({ children }: LayoutProps<"/[locale]">) {
  const t = await getTranslations("nav")

  return (
    <html
      lang={await getLocale()}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* Default theme from lib/themes.ts; a theme saved on /theme overrides it on <html>. */}
        <style dangerouslySetInnerHTML={{ __html: themeToCss(defaultTheme) }} />
        <ThemeScript />
      </head>
      <body>
        <ThemeSync />
        <ScrollbarSize />
        <SoundProvider>
          <ClientMessages>
            <TooltipProvider>{children}</TooltipProvider>
          </ClientMessages>
          <Toaster
            label={t("toasts.label")}
            labels={{
              close: t("toasts.close"),
              undoWithin: t.raw("toasts.undoWithin"),
              success: t("toasts.success"),
              info: t("toasts.info"),
              warning: t("toasts.warning"),
              error: t("toasts.error"),
              loading: t("toasts.loading"),
            }}
          />
        </SoundProvider>
        <KeepPlace />
        <FocusMode />
      </body>
    </html>
  )
}
