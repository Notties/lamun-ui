# Guide

How Lamun UI is put together, for whoever works in this repository. To add
something, start with [CONTRIBUTING.md](../CONTRIBUTING.md).

- [Structure](#structure)
- [Languages](#languages)
- [Search engines and shared links](#search-engines-and-shared-links)
- [Theming](#theming)
- [Tokens](#tokens)
- [UIArc components](#uiarc-components)
- [beUI interactions and sounds](#beui-interactions-and-sounds)
- [Layers](#layers)
- [Things to know](#things-to-know)

## Structure

```
lib/themes.ts            Theme config: accents, gray tones, radii, fonts, templates, defaultTheme
lib/theme-vars.ts        Turns a theme into CSS variables and copyable snippets
app/globals.css          Tailwind mapping and the tokens that don't change per theme
app/[locale]/layout.tsx  Fonts (next/font), the default theme, the language, providers
app/[locale]/(docs)/     Docs site: overview, all components, theme, foundations and component pages
i18n/                    The languages, and links that keep them (next-intl); proxy.ts picks one
messages/                The words of the site: en.json, th.json, and docs/th for the component pages
components/ui/           The design system components (shadcn, restyled)
components/arc/          Free UIArc components, vendored (don't edit; see below)
components/beui/         Free beUI interactions and sounds, vendored (don't edit; see below)
components/theme/        Theme page, its overview of the components and the client-side theme store
components/demos/        One demo per file, rendered and shown as source
components/docs/         Docs-only chrome: sidebar, "On this page" panel, search, previews
lib/docs/registry.ts     Navigation and component page metadata
lib/docs/arc-registry.ts The same for components/arc: its components and blocks
lib/docs/beui-registry.ts The same for components/beui
lib/site.ts              The site's name and address
lib/docs/page-metadata.ts What search engines and link previews show of a page
lib/docs/changelog.ts    The Changelog page: every version and what it brought
lib/docs/sounds.ts       The Sound page: every sound and what it's for
lib/interface-sounds.ts  Which sound goes with what somebody just did
lib/docs/examples.ts     More examples per page: sizes, states and other uses
scripts/sync-arc.ts      Vendors UIArc
scripts/sync-beui.ts     Vendors beUI
scripts/arc-styles.ts    Lists the styles of Arc's components, for the pages that show them
```

## Languages

The site is in English and Thai with [next-intl](https://next-intl.dev). Every
address starts with the language (`/en/theme`, `/th/theme`). One without it goes
to the language picked last in that browser, or else the one the browser asks
for, or English.

| Text | English | Thai |
| --- | --- | --- |
| Menus, buttons, page titles, the overview, foundation and theme pages | `messages/en.json` | `messages/th.json`, the same keys |
| Component and block pages: descriptions, examples, usage, options | In the code, beside what it describes (`lib/docs`) | `messages/docs/th/components/<slug>.json`, each text under its English |
| Names and usage of the type scale, shadows, sizes and motion | In the code (`lib/docs`) | `messages/docs/th/foundations/<page>.json`, the same way |
| What each version brought (Changelog) | In the code (`lib/docs/changelog.ts`) | `messages/docs/th/pages/changelog.json`, the same way |

- `bun test` lists every text that has no Thai yet. Until it's written, the Thai
  page shows the English.
- In a component, read words with `useTranslations`; in an async server
  component, with `getTranslations`. Client components get only the groups of
  `messages` named in `i18n/client-messages.tsx`.
- Import `Link`, `useRouter` and `usePathname` from `@/i18n/navigation`, not
  from Next: they add the language to the address. ESLint checks this.
- Names of components and options, code, and the sample text inside a preview
  are the same in both languages. So is the generated `DESIGN.md`.
- Search finds a page by its name or by the words in `lib/docs/search-words.ts`,
  in either language.
- To add a language: add it to `i18n/routing.ts`, `messages/<language>.json`,
  `messages/docs/<language>/` and `lib/docs/page-metadata.ts`, with a picture in
  `app/share`.

## Search engines and shared links

`describePage` in `lib/docs/page-metadata.ts` gives a page its title, description,
address, other language and picture for shared links. A page named in
`messages/*.json` uses `pageMetadata("/theme")`, which finds the words itself.

- They need the site's own address. Vercel says what it is. Anywhere else, set it
  when building, or they point to localhost:

  ```bash
  SITE_URL=https://example.com bun run build
  ```

- `app/sitemap.ts` lists every page of `docLinks` in every language, so a new
  component is in it once it's in its registry.
- The pictures are in `app/share`, one per language, 1280 by 640.
- `lib/docs/structured-data.ts` says what the site is, and where a component's page
  is, in [schema.org](https://schema.org)'s words.

## Theming

The look is set in one file, [`lib/themes.ts`](../lib/themes.ts):

```ts
export const defaultTheme: ThemeConfig = {
  accent: "arc", // a preset (blue, orange, green, …) or any hex color like "#7c3aed"
  neutral: "arc", // "arc", warm: "warm" | "sand" | "rose", "neutral", cool: "cool" | "sage" | "iris"
  radius: "arc", // "arc" | "none" | "sharp" | "default" | "round"
  spacing: "compact", // "compact" (4px) | "default" (4.5px) | "spacious" (5px)
  font: "google", // Latin letters and digits: "google" | "inter" | "plex" | "system"
  thai: "google", // Thai letters: "google" | "noto" | "anuphan" | "plex"
}
```

Change it and every page follows. The `/theme` page lets you try templates
(Default, Notion, Orange, Graphite, Ocean, Forest, Berry, Lavender and Clay) and
tune each option live; your choice is saved in the browser. Its **Use this
theme** section gives you the `defaultTheme` snippet to paste here, the
resolved CSS variables for another project, or a `DESIGN.md` listing every
token with its value and Tailwind utility (copy or download). To add a preset, add an entry to
`accents`, `neutrals` or `themeTemplates` in the same file.

An accent that's too light to read as text, such as yellow, also sets `text`: a
darker shade that links and "New" badges use through `text-link` and
`text-info-foreground`. Accents without `text` use their own color.

## Tokens

Every color is a CSS variable and a Tailwind utility with the same name.
Surfaces, text, lines, the accent, radius, spacing and font come from the
theme; status and tag colors live in `app/globals.css`.

| Use | Utility |
| --- | --- |
| Text: primary, secondary, tertiary | `text-foreground`, `text-muted-foreground`, `text-faint-foreground` |
| Text between primary and secondary: tabs, breadcrumbs, ghost buttons | `text-soft-foreground` |
| Icons | `text-icon` |
| Hover and selected rows | `bg-accent` (translucent, works on white and on the sidebar) |
| Control borders, hairlines | `border-input`, `border-border` |
| Outline buttons, at rest and hovered | `border-control bg-card`, `border-control-hover-border bg-control-hover` |
| Primary action, links | `bg-primary`, `text-link`, `text-link-strong` hovered |
| Focus: fields, everything else | `border-ring`; the 2px outline in `components/arc/foundation.css`, also `outline-focus` |
| Tags and callouts | `bg-tag-green text-tag-green-foreground` (9 colors) |
| Floating layers | `shadow-popover`, `shadow-dialog`, `bg-overlay` |
| Radius | `rounded-md` controls, `rounded-lg` cards, `rounded-xl` menus, `rounded-2xl` dialogs (14/20/20/24px by default) |
| Type | `text-display` 40px, `text-title` 26px, `text-lead` 15px dialog titles, `text-sm` 13px UI, `text-2xs` 11px keys. Only `font-normal` and `font-medium` |

Controls are `h-9.5`, sidebar and menu rows `h-7.5`: 38px and 30px at the
default spacing. A sidebar with `look="app"`, for a tool people work in all day,
has rows of `h-8`. The theme's `spacing` sets Tailwind's base
unit (`--spacing`: Compact 4px, Default 4.5px, Spacious 5px), so every
padding, gap and height scales with it while text stays the same size. Use spacing utilities rather than
fixed pixels so components follow it.

## UIArc components

`components/arc` holds the free components of UIArc that `components/ui`
doesn't cover, as source: 93 components and 14 blocks (login, sign up, FAQ,
footer…). Import one from its folder; most blocks are in `blocks/`:

```tsx
import { NumberField } from "@/components/arc/number-field/number-field"
import { FaqSection } from "@/components/arc/blocks/faq-section/faq-section"
```

- `components/arc/theme.css` points Arc's `--arc-*` tokens at this theme, so
  they follow the accent, grays, radius, spacing and font you pick.
- The folder is generated: change `theme.css` or wrap a component instead of
  editing it. `bun run sync:arc` fetches the latest version and rewrites
  everything but `theme.css` and `lib/icons.tsx`. A new component also needs an
  entry in `lib/docs/arc-registry.ts`, a demo and its Thai (`bun test` lists the
  texts that came with it or changed), and `bun scripts/arc-styles.ts` for its
  styles.
- Arc draws its icons with Hugeicons. The sync swaps them for Solar's by the
  list in `scripts/arc-icons.ts`, and stops at one that isn't on it.
- Hover, focus and disabled states that are off in Arc itself are put right in
  `scripts/arc-states.css` (and `scripts/arc-fixes.ts`, for what a rule added
  to the end of a file can't do). The sync applies them, and stops when one no
  longer fits Arc's file.
- The sync also takes Arc's name, mark and hosted logos out of the blocks
  (`UNBRANDED` in the script); pass your own brand as a prop.
- Arc's free components are MIT licensed (`components/arc/LICENSE`, keep it).
  **Arc Pro isn't:** its license forbids using Pro source to build a component
  library or design system that is sold or given away, so none of it is here.
  Don't add any.
- Where both sets have the same component (Button, Select, Dialog, Tabs, …),
  use `components/ui`: it has Arc's look and keeps the API screens already use.
  The few duplicates in `components/arc` are there because others import them.

## beUI interactions and sounds

`components/beui` holds 23 free micro interactions of [beUI](https://beui.dev)
(Like Button, Send Button, Confetti, Poll Vote…) and its 49 sounds:

```tsx
import { SendButton } from "@/components/beui/send-button"
import { confetti } from "@/components/beui/confetti"
```

- The folder is generated. `bun run sync:beui` fetches the latest version,
  swaps its colors, sizes, corners and focus ring for this system's and its
  icons for Solar's, and rewrites everything but `lib/tooltip.tsx`. What a
  search and replace can't do is in `FIXES` in the script, which stops when a
  fix no longer fits. A new one also needs an entry in
  `lib/docs/beui-registry.ts`, a demo, its Thai and its search words.
- In the docs they're a kind of their own, beside Components and Blocks: a component is chosen for the job it does, an interaction for the
  moment it answers. In code they're used like any other component.
- Five of beUI's are left out because `components/arc` has them: Copy Button,
  Text Morph, Rating, Reactions and Password Field.
- It's MIT licensed (`components/beui/LICENSE`, keep it). **beUI Pro isn't:**
  its license doesn't allow it in a component library, so none of it is here.
- A `SendButton`, `DeleteButton` or `RefreshButton` whose promise is rejected
  goes back to how it was and says nothing. Tell people why, in a toast.

### Sound

Sounds are on until the person turns them off with `SoundToggle` (in the header of
the docs); the choice stays in their browser. A new app needs both:

```tsx
import { SoundProvider, SoundToggle } from "@/components/ui/sound"

<SoundProvider>
  <App />
  <Toaster />
</SoundProvider>
```

- The components are then heard by themselves. The Sound page and each
  component's own page say which plays what, from `lib/docs/component-sounds.ts`.
- Most of it is read from the states screen readers go by (`aria-checked`,
  `aria-pressed`, `aria-expanded`, `aria-sort`, `aria-valuenow`…), by the rules in
  `lib/interface-sounds.ts`. A component of your own that sets them is heard too.
- A Button is silent. Give the few that matter one, `<Button data-sound="send">`,
  and take one away with `data-sound="off"`, on the control or around it.
- What ends by itself says so with `data-sound-state`: its first word plays each
  time it changes, `data-sound-state={saved ? "success" : undefined}`.
- `scripts/arc-sounds.ts` adds these to UIArc's components, and `FIXES` in
  `scripts/sync-beui.ts` picks some of beUI's.
- A new component goes in `component-sounds.ts`, with its sounds or among the quiet
  ones; `bun test` says so when it's missing.
- The docs show each sound with its own icon, from `lib/docs/sound-icons.ts`.
- From code: `const play = useSound(successSound)`, with the sound from
  `@/components/beui/sounds`.
- There are no sound files. The browser makes each sound as it plays, and the
  code for it isn't fetched while sounds are off.

## Layers

What goes over what, by `z-index`:

| Layer | Value |
| --- | --- |
| Sticky page header | 10 |
| Sidebar | 20 |
| Pickers that open in place (Date Picker, Combobox, Multi Select…) | 20 to 40 |
| Cookie Consent | 40 |
| Dialogs, sheets, menus, popovers and tooltips | 50 |

Everything at 50 shares that number, so what opens last is on top. Don't go higher: a menu would then stay behind a dialog, or in front of one. `lib/z-index.test.ts` checks it, and `scripts/arc-states.css` sets it for Arc's components.

On Windows, text in a floating box is only sharp when the browser knows what's under it is solid, and a shadow on the same box hides that. So a box with a shadow takes `pop-surface`. One that clips its corners because rows or lines reach the edges needs `pop-inside` on a box inside it, around what scrolls. The components in `components/ui` do this already. `backdrop-blur` makes all the text on the page soft, so don't use it.

Pickers that open in place are cut off by a parent with `overflow-hidden`, whatever their `z-index`. `Card` stops clipping while one is open. In a part that scrolls, scroll to see the rest.

## Things to know

- Solar's icons are by 480 Design under CC BY 4.0, which asks for visible
  credit: put a line such as "Icons: Solar by 480 Design, CC BY 4.0" in each
  product, for example on its About page. The docs have it on the Icons page.
- `CommandDialog` does not wrap its children; put a `<Command>` inside it.
- Cache Components is on: don't call `Date.now()`, `Math.random()` or
  `crypto.randomUUID()` while rendering, including in client components.
- The build writes only some of the pages, so it stays small enough for hosts
  with a limit: `generateStaticParams` in `components/[slug]` says which. The
  rest are written the first time someone opens them and kept. A file they read
  then has to be in `outputFileTracingIncludes` (`next.config.ts`), or the
  server doesn't have it.
- The site is light-only. The `dark:` variant is bound to a `.dark` class that
  is never set, so stray `dark:` classes stay inert.
- Code is highlighted at build time with Shiki (`lib/highlight.ts`): tokens
  carry one-letter classes, colored by the `.shiki` rules and `--shiki-*`
  variables in `app/globals.css`, which map to design tokens. The Theme
  page's snippets are built in the browser and stay plain.
- Colors meet WCAG AA in every accent and gray: text people read is 4.5:1
  or more, focus rings 3:1. `lib/contrast.test.ts` checks
  each combination, so a new accent or gray that falls short fails `bun test`.
  `text-faint-foreground` is for list markers and separators only. Input
  borders stay light (about 1.4:1, below WCAG's 3:1) for the minimal look.
- On touch screens (`pointer-coarse:`) buttons, inputs, selects, tabs,
  and checkboxes grow, buttons and fields to 40–48px; with a mouse they keep
  their size.
