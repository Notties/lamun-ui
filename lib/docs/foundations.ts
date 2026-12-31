// Foundation lists shared by the docs pages and DESIGN.md, so both say the
// same thing.

/** The type scale (Typography page). */
export const typeScale = [
  {
    name: "Display",
    className: "text-display font-heading",
    spec: "40 / 48 · Medium",
    sample: "Untitled page",
    usage: "Page titles",
  },
  {
    name: "Title",
    className: "text-title font-heading",
    spec: "26 / 32 · Medium",
    sample: "Preferences",
    usage: "Screen and settings headers",
  },
  {
    name: "Heading",
    className: "text-base font-medium",
    spec: "16 / 24 · Medium",
    sample: "Appearance",
    usage: "Section headings",
  },
  {
    name: "Body",
    className: "text-base",
    spec: "16 / 24 · Regular",
    sample: "Write, plan and organize in one place.",
    usage: "Page content",
  },
  {
    name: "UI",
    className: "text-sm",
    spec: "13 / 20 · Regular",
    sample: "Choose a theme for this device",
    usage: "Controls, menus, navigation",
  },
  {
    name: "Small",
    className: "text-xs",
    spec: "12 / 16 · Regular",
    sample: "Applies to chat, comments and other input fields.",
    usage: "Descriptions, labels",
  },
  {
    name: "Tiny",
    className: "text-2xs font-medium",
    spec: "11 / 16 · Medium",
    sample: "Beta",
    usage: "Keys and captions",
  },
]

/** Elevation for floating layers (Radius & shadows page). */
export const shadows = [
  {
    className: "shadow-resting",
    usage: "The raised tab and alerts",
  },
  {
    className: "shadow-popover",
    usage: "Menus, selects, popovers, toasts",
  },
  {
    className: "shadow-dialog",
    usage: "Dialogs and sheets, over the overlay",
  },
]

type Units = number | [width: number, height: number]

/**
 * Sizes every component follows, in Tailwind spacing units, so their px
 * follow the theme's spacing (Radius & shadows page, DESIGN.md).
 */
export const sizing: {
  name: string
  className: string
  units: Units
  /** Units on touch screens (`pointer-coarse:`), when they grow. */
  touch?: Units
  usage: string
}[] = [
  { name: "Controls", className: "h-9.5", units: 9.5, touch: 11, usage: "Buttons, inputs, select triggers" },
  { name: "Small controls", className: "h-8", units: 8, touch: 10, usage: "Dense toolbars, inline actions" },
  { name: "Large controls", className: "h-10.5", units: 10.5, touch: 12, usage: "Prominent calls to action" },
  { name: "Sidebar rows", className: "h-7.5", units: 7.5, usage: "Navigation items" },
  { name: "Menu rows", className: "h-7.5", units: 7.5, usage: "Dropdown items; `h-8` in a select, `h-9` in a command list" },
  { name: "Switch", className: "w-10.5 h-6", units: [10.5, 6], usage: "Track with a `size-4.5` thumb" },
  { name: "Checkbox", className: "size-4.5", units: 4.5, touch: 5, usage: "1px border, 5px corners" },
]

/** Spacing units as px at a spacing base: 7 at 4.5px → "31.5px". */
export function sizeAt(units: Units, spacing: number) {
  const px = (value: number) => Math.round(value * spacing * 100) / 100
  return Array.isArray(units) ? `${px(units[0])} × ${px(units[1])}px` : `${px(units)}px`
}

/** A sizing row's use, with its touch size at a spacing base. */
export function sizingUse(entry: (typeof sizing)[number], spacing: number) {
  return entry.touch ? `${entry.usage}; ${sizeAt(entry.touch, spacing)} on touch screens` : entry.usage
}
