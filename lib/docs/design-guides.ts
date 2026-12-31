// Layout and accessibility guidance for DESIGN.md (lib/design-doc.ts). The
// numbers come from the components and the docs site's own layout; keep them
// in step when those change. Sizes are at a 4px spacing base (Compact);
// DESIGN.md says how to convert them to the theme's spacing.

export type GuideSection = {
  heading: string
  items: string[]
}

export const layoutGuide: GuideSection[] = [
  {
    heading: "Page shell",
    items: [
      "Build app screens on `SidebarProvider` with a `Sidebar` and a `SidebarInset` (the page's `<main>`). The sidebar is 240px wide, 48px when collapsed to icons; below 768px it becomes a 288px sheet that `SidebarTrigger` opens.",
      "Header: sticky, 44px tall (`sticky top-0 z-10 flex h-11 items-center gap-1 bg-background px-2`), holding `SidebarTrigger` and a `Breadcrumb`. No bottom border; the page scrolls under it.",
      "Content column for reading and settings pages: `mx-auto w-full max-w-3xl px-6 pb-16 md:px-10` (768px). Tables, boards and dashboards may use the full width of the inset with the same side padding.",
      "One `<main>` per page. A sidebar inside a page that already has one (a panel, a preview) uses `<SidebarInset asChild><div>…</div></SidebarInset>`.",
    ],
  },
  {
    heading: "Page header",
    items: [
      "`header` with `flex flex-col gap-2 pt-10 pb-10 md:pt-14`.",
      "Optional eyebrow above the title: `text-xs font-medium text-muted-foreground` (the section or parent page).",
      "Title: one `h1` per page, `text-title font-heading text-foreground` (26/32 medium).",
      "Description under it: `max-w-2xl text-base text-muted-foreground`, one or two sentences.",
    ],
  },
  {
    heading: "Sections",
    items: [
      "A section is an `h2` (`border-b pb-3 text-base font-medium`), an optional description (`mt-3 max-w-2xl text-sm text-muted-foreground`) and its content (`mt-5`). Sections are `pb-12` apart.",
      "Headings go in order: `h1` page title, `h2` sections, `h3` inside a section. Don't skip a level for a smaller look; restyle the right level instead.",
      "Group related items with `gap-*` on a flex or grid parent, not margins on each child.",
    ],
  },
  {
    heading: "Spacing",
    items: [
      "Everything is a multiple of the base unit `--spacing` (Compact 4px, Default 4.5px, Spacious 5px). At 4px: `gap-1` 4px, `gap-1.5` 6px, `gap-2` 8px, `gap-3` 12px, `gap-4` 16px, `gap-6` 24px. Never write pixel values; the theme's spacing setting scales every utility.",
      "Inside a control: `gap-1.5` between icon and label (`gap-1` in small buttons).",
      "Between a label and its control: 8px (`Field` uses `gap-2`).",
      "Between fields: 24px (`FieldGroup` uses `gap-6`); between the fields of a fieldset: 16px (`FieldSet` uses `gap-4`); in a list of checkboxes or radios: 12px.",
      "Cards: 16px padding and 16px between their parts (`--card-spacing`), 12px with `size=\"sm\"`.",
      "Toolbars and button rows: `gap-2`, right-aligned for dialog and form actions, the primary action last.",
    ],
  },
  {
    heading: "Forms",
    items: [
      "Wrap each control in `Field` with a `FieldLabel` (and `FieldDescription` or `FieldError` under it). Stack fields in a `FieldGroup`; group a set with `FieldSet` and `FieldLegend`.",
      "Settings rows: `Field orientation=\"horizontal\"` puts the label and description on the left and the control (switch, select) on the right. `orientation=\"responsive\"` stacks them in narrow containers and puts them side by side from the `md` container width.",
      "Mark invalid fields with `aria-invalid` on the control and `data-invalid` on the `Field`; say what's wrong and how to fix it in `FieldError`.",
      "Text inputs take the full width of their column; a select or switch in a settings row keeps its natural width.",
    ],
  },
  {
    heading: "Surfaces and elevation",
    items: [
      "The page is a hair off white (`bg-background`) and the sidebar a step darker (`bg-sidebar`); cards, fields and floating layers are white (`bg-card`, `bg-popover`); quiet areas use `bg-muted`.",
      "Cards and tables are separated by a 1px hairline (`ring-1 ring-border` or `border-border`), never a shadow.",
      "Menus, selects, popovers and toasts float with `shadow-popover`; dialogs and sheets with `shadow-dialog` over the `bg-overlay` dim (22% black).",
      "Corner radius comes from the theme: `rounded-md` for controls, `rounded-lg` for cards, `rounded-xl` for menus and popovers, `rounded-2xl` for dialogs and sheets. A shape inside another is concentric with it: the outer radius minus the gap (`rounded-(--radius-item)` for menu rows, `rounded-(--radius-row)` for sidebar rows).",
    ],
  },
  {
    heading: "Responsive",
    items: [
      "Design at 375px first. Tailwind breakpoints: `sm` 640px, `md` 768px (the sidebar turns into a sheet below it), `lg` 1024px.",
      "Nothing scrolls the page sideways. Wide tables and code scroll inside their own container (`Table` already does).",
      "Rows of options wrap (`flex-wrap`) or stack (`flex-col sm:flex-row`); grids drop to one column.",
      "On touch screens controls grow on their own (`pointer-coarse:`): buttons and inputs 44px, small buttons 40px, checkboxes 20px. Menu items, select items and sidebar rows keep their size. Don't fix control heights with your own classes, or the touch sizes are lost.",
      "Inputs use 16px text below `md` (`text-base md:text-sm`) so iOS doesn't zoom in on focus.",
    ],
  },
  {
    heading: "Motion",
    items: [
      "Motion is quick and calm, as in UIArc: springs that settle without a bounce, one token scale (Foundations lists it) and a recipe per component. The components already move; build with them before animating anything yourself.",
      "Pick a token by what the motion does, never by the nearest number: something closing is `duration-quick` (150ms), something opening or sliding `duration-fast` (250ms), a panel `duration-medium` (350ms).",
      "`ease-smooth-out` is the default for anything that opens, closes, resizes or moves; `ease-spring` for a shape that slides to its place (a tab's pill, a switch's thumb); `ease-in-out` for swaps in place (icons, text); `ease-out` for tooltips; `ease-linear` for spinners and shimmers. Overshoot (`ease-bounce`) belongs to entrances only, never a close.",
      "Closes are faster and quieter than opens: dropdowns 140 then 80ms, dialogs 240 then 140ms, panels 280 then 180ms, toasts 240 then 120ms. Tabs, accordions and icon swaps take the same time both ways.",
      "Animate transform, opacity and filter, and name the properties (`transition-[opacity,scale]`), never `transition-all`. Time tw-animate-css enter and exit with `animation-duration-*`; Tailwind's `duration-*` would also start transitions on every property.",
      "Enter with a short travel and a light blur: 8px for a page slide, 12px for text, 2 to 3px of blur (`blur-in-small`). A travel over about 40px reads as sluggish, except for a full panel or drawer.",
      "Stagger lines 40ms apart (`[--text-reveal-step:n]` with `animate-text-reveal`) and keep the whole stagger under 300ms. Delay only to filter accidental triggers, as tooltips do (80ms); never delay a close.",
      "Hover color changes keep Tailwind's `transition-colors`; they aren't part of the scale. No decorative animation: a spinner or skeleton shows while content loads.",
    ],
  },
]

export const accessibilityGuide: GuideSection[] = [
  {
    heading: "Color and contrast (WCAG 2.2 AA)",
    items: [
      "Text people read is `text-foreground` or `text-muted-foreground`: 4.5:1 or more on the page, muted and secondary surfaces, in every accent and gray. `lib/contrast.test.ts` checks every combination.",
      "`text-faint-foreground` (3:1) is only for list markers and separators, never for text someone needs to read.",
      "Links and accent text use `text-link` (4.5:1). Links inside running text are also underlined (`underline decoration-link/40 underline-offset-4`), so they don't rely on color alone.",
      "Text on the accent (`text-primary-foreground` on `bg-primary`) is 4.5:1 for every preset.",
      "Tag colors (`bg-tag-*` with `text-tag-*-foreground`), errors (`text-destructive`) and inline code meet 4.5:1.",
      "Input, select and textarea borders stay a light hairline (about 1.4:1) by choice, below WCAG 1.4.11's 3:1. Every field has a visible label, and focus turns the border to the accent.",
      "Never use color as the only signal: pair status colors with text or an icon (`Badge` with a word, `Alert` with a title).",
    ],
  },
  {
    heading: "Focus and keyboard",
    items: [
      "Everything interactive is reachable with Tab in reading order and shows a 2px accent outline, 2px off its edge, on keyboard focus. It comes from one rule in `components/arc/foundation.css`, so a new control gets it as long as it has no `outline-none`; `[--focus-outline-offset:-2px]` draws it inside, for rows in a clipped list. Fields turn their border to the accent (`border-ring`) instead.",
      "Use real `button` and `a` elements (or the components, which do); never a clickable `div`.",
      "Menus, selects, tabs and radio groups move with the arrow keys; Enter or Space activates; Escape closes overlays. The Radix-based components do this already.",
      "Dialogs and sheets trap focus while open and return it to the trigger when they close; always give them a `DialogTitle` / `SheetTitle` (visually hidden with `sr-only` if needed) and a description or `aria-describedby={undefined}`.",
      "Containers that scroll (tables, scroll areas, code) can be focused so the keyboard can scroll them; `Table` and `ScrollArea` do this when their content overflows.",
    ],
  },
  {
    heading: "Motion",
    items: [
      "Respect reduced motion (WCAG 2.3.3): every animation in the components stops under `prefers-reduced-motion`. Give your own the same guard: `motion-reduce:animate-none` or `motion-reduce:transition-none`.",
      "Motion never carries meaning on its own: an invalid field also turns red and says what's wrong, and a copied state also shows a toast.",
      "Nothing flashes more than three times a second, and nothing moves for more than five seconds unless it shows progress (spinners, skeletons).",
    ],
  },
  {
    heading: "Names and structure",
    items: [
      "Every form control has a label: `FieldLabel` / `Label htmlFor`, or `aria-label` when there's no visible text.",
      "Icon-only buttons need `aria-label` (or a `sr-only` span); add a `Tooltip` with the same words for sighted mouse users.",
      "Decorative icons get `aria-hidden`; meaningful images get `alt`.",
      "One `h1` and one `main` per page; headings in order; navigation in `nav` (the sidebar and breadcrumb are already landmarks).",
      "Announce results that appear without a page change (a saved toast, a validation error) with the toast or `FieldError`, which are live regions.",
    ],
  },
  {
    heading: "Touch and pointer",
    items: [
      "Targets are at least 24×24px with a mouse (WCAG 2.5.8); `xs` and `icon-xs` buttons reach it with an invisible margin.",
      "On touch screens controls grow to 36–44px through `pointer-coarse:` variants; checkboxes, radios and switches keep a larger invisible hit area.",
      "Keep 8px or more between neighboring targets in dense rows.",
    ],
  },
  {
    heading: "Language",
    items: [
      "Set `lang` on the page (and on any passage in another language).",
      "Thai text uses the theme's Thai font with a line height of 1.5 or more, so tone marks don't clip.",
    ],
  },
]
