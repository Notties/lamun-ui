# Lamun UI

*Lamun (ละมุน) is Thai for gentle.*

A design system for screens in Thai and English: soft shapes, clean grays and
calm motion, in the style of [UIArc](https://uiarc.dev). Built on
[shadcn/ui](https://ui.shadcn.com) (Radix), [Solar](https://solar-icons.dev)
icons and Tailwind CSS v4 with Next.js 16. Light theme only.

![All components of Lamun UI on one page](docs/components.png)

This repository is the documentation site: every token and component has a page
with live demos and their source, in both languages.

## What's inside

| Set | How many | Where it comes from |
| --- | --- | --- |
| Core components, `components/ui` | 40 | 33 are [shadcn/ui](https://ui.shadcn.com)'s in this system's look (the toast is adapted from UIArc's). 7 were built here: Data Table, Date Picker, Filter Menu, Approval Route, Side Panel, Milestone Timeline and Icon Tile |
| More components and blocks, `components/arc` | 93 and 14 | [UIArc](https://uiarc.dev)'s free set, with this theme's tokens and Solar's icons |
| Micro interactions and sounds, `components/beui` | 23 and 49 | [beUI](https://beui.dev)'s free set, with this theme's tokens and Solar's icons |

Made here, around them:

- **One theme for all of it.** Accent, grays, corners, spacing and fonts are set
  in one file, and all three sets follow. The Theme page tries it live and gives
  it back as code or as a `DESIGN.md`.
- **Thai as a first language.** Line heights leave room for vowels and tone
  marks, dates can be in the Buddhist era, tables sort by the Thai alphabet, and
  every page is written in Thai, not translated word by word.
- **Contrast that's tested.** Every accent on every gray meets WCAG AA in
  `bun test`, along with the layers, the dates and the texts without a Thai
  version.
- **Sound with a purpose.** Components are heard by the state they already tell
  screen readers, and one switch turns it off.

## Credits

| What | By | License |
| --- | --- | --- |
| `components/arc`, and the toast | [UIArc](https://uiarc.dev), Elia Kuratli | MIT, [`components/arc/LICENSE`](components/arc/LICENSE) |
| `components/beui` | [beUI](https://beui.dev), Saurabh Chauhan | MIT, [`components/beui/LICENSE`](components/beui/LICENSE) |
| What `components/ui` started from | [shadcn/ui](https://ui.shadcn.com), shadcn | MIT, [`components/ui/LICENSE-shadcn.md`](components/ui/LICENSE-shadcn.md) |
| Icons | [Solar](https://solar-icons.dev), 480 Design | CC BY 4.0 |
| Google Sans | Google | SIL Open Font License, [`app/fonts/OFL.txt`](app/fonts/OFL.txt) |

## Getting started

```bash
bun install
```

```bash
bun run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `bun run dev` | Docs site with hot reload |
| `bun run build` | Production build; fails on Cache Components violations |
| `bun run lint` | ESLint, including the ban on `lucide-react` and `next-themes` |
| `bun test` | Unit tests |
| `bun run sync:arc` | Pulls the latest free UIArc components into `components/arc` |
| `bun run sync:beui` | Pulls beUI's free micro interactions and sounds into `components/beui` |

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
- To add a language: add it to `i18n/routing.ts`, `messages/<language>.json` and
  `messages/docs/<language>/`.

### Writing the Thai

Write what a Thai speaker would say, not the English word by word. The rules come
from the Thai guides of [Microsoft](https://download.microsoft.com/download/3/f/2/3f236167-639e-46f2-8201-554c36bcbf31/tha-tha-StyleGuide.pdf)
and [Unbabel](https://help.unbabel.com/hc/en-us/articles/360008771454-Language-Guidelines-Thai).

- Say what the person does or sees, one idea at a time. The condition comes
  first: "ถ้าเป็นข้อความสั้น ๆ ใช้ tooltip แทน".
- Leave out การ and ความ before a verb, ทำการ, ซึ่ง and สามารถ. ถูก is only for
  bad things.
- Everyday words over official ones, and digits for numbers.
- Keep in English what Thai designers and developers say in English: component
  names, tooltip, dialog, toast, badge, screen reader, props.
- No full stop at the end. A space goes between Thai and English or a number, and
  before and after ๆ.

One word for one thing, on every page:

| English | Thai |
| --- | --- |
| motion, animation | แอนิเมชัน |
| surface | สีพื้น |
| accent, neutral | สีหลัก, สีเทา |
| trigger | ปุ่มเปิด |
| disabled, invalid, loading | ปิดใช้งาน, กรอกผิด, กำลังโหลด |
| expand, collapse | กาง, หุบ (ย่อ for text) |
| sidebar, header bar | แถบข้าง, แถบบน |
| sign in | ล็อกอิน |
| controlled | ใส่เมื่ออยากคุมเองจากโค้ด |
| uncontrolled, initial | ตอนเริ่มต้น หลังจากนั้น component จัดการเอง |
| Called when … | ทำงานเมื่อ … |
| Use X for … | ถ้า … ใช้ X แทน |

## Theming

The look is set in one file, [`lib/themes.ts`](lib/themes.ts):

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

## Adding a component

1. Add it with the CLI: `bunx --bun shadcn@latest add menubar`.
2. Run `bun run lint`. It flags the `lucide-react` imports the CLI writes; swap
   them for Solar's:

   | lucide-react | @solar-icons/react/linear |
   | --- | --- |
   | `ChevronDownIcon`, `ChevronRightIcon`, … | `AltArrowDownIcon`, `AltArrowRightIcon`, … |
   | `CheckIcon`, `XIcon` | `CheckIcon`, `CloseIcon` |
   | `MoreHorizontalIcon` | `MenuDotsIcon`, from `@solar-icons/react/bold` |
   | `SearchIcon` | `MagnifierIcon` |
   | `PanelLeftIcon` | `PanelLeftIcon` |
   | `Loader2Icon` | `LoaderIcon` |
   | `CircleCheckIcon`, `InfoIcon`, `TriangleAlertIcon`, `OctagonXIcon` | `CheckCircleIcon`, `InfoCircleIcon`, `DangerTriangleIcon`, `CloseCircleIcon` |

   It also flags `[&_svg:not([class*='text-'])]:`, which some of Solar's own
   class names trip. Write `[:where(&_svg)]:` instead.
3. Apply the metrics: `h-9.5` controls with `rounded-md`, floating layers with
   `rounded-xl shadow-popover` and no border, icons in `text-icon`, disabled
   states at `opacity-50`, and drop any `dark:` classes.
4. Document it: add an entry to `lib/docs/registry.ts` (with a Solar `icon`
   for the navigation), and a demo file in
   `components/demos/`, named in the entry.
5. Show its sizes, states and other uses: one more demo file each, listed under the component's slug in `lib/docs/examples.ts`.
6. Write its Thai in `messages/docs/th/components/<slug>.json` and its search
   words in `lib/docs/search-words.ts`; `bun test` lists what is missing.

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

## Versions

The Changelog page (`/changelog`) says what each version brought. When work is
done, give it a version of its own:

1. Pick the number. Something new or a changed look: the middle one goes up
   (0.11.0 to 0.12.0). Only fixes: the last one (0.11.0 to 0.11.1).
2. Set it as `version` in `package.json`, which the sidebar shows.
3. Add it at the top of `releases` in `lib/docs/changelog.ts`: what people will
   notice, in their words, and the pages to see it on.
4. Write the Thai in `messages/docs/th/pages/changelog.json`.

`bun test` checks that the two versions are the same, the order, the pages and
the Thai.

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
