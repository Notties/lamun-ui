import type { routing } from "@/i18n/routing"
import type messages from "@/messages/en.json"

// Checks the languages and the keys given to next-intl. English has every key;
// i18n/messages.test.ts checks that Thai has the same ones.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number]
    Messages: typeof messages
  }
}
