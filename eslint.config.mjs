import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // `shadcn add` writes lucide-react imports; this catches them so they get
  // swapped for Solar. The system is light-only, so next-themes is out too.
  // Every address starts with a language, which next/link leaves out.
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "lucide-react",
              message: "Use Solar icons (see /foundations/icons).",
            },
            {
              name: "@solar-icons/react",
              message:
                "Import from @solar-icons/react/linear or /bold; this entry loads every style.",
            },
            {
              name: "next-themes",
              message: "The design system is light-only.",
            },
            {
              name: "next/link",
              message: "Import Link from @/i18n/navigation; it keeps the language.",
            },
            {
              name: "next/navigation",
              importNames: ["usePathname", "useRouter", "redirect", "permanentRedirect"],
              message: "Import it from @/i18n/navigation; it keeps the language.",
            },
          ],
        },
      ],
      // shadcn's way to color only the icons that have no color of their own.
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/class\\*='text-'/]",
          message:
            "Solar's class names contain text- too (solar-file-text-linear). Write [:where(&_svg)]:text-icon; a color on the icon still wins.",
        },
      ],
    },
  },
  // Generated from beUI (scripts/sync-beui.ts), which measures and settles in effects on purpose.
  {
    files: ["components/beui/**"],
    rules: {
      "react-hooks/exhaustive-deps": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
