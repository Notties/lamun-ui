// Motion moves the way UIArc's does (https://uiarc.dev): quick, with springs
// that settle without a bounce. The shared token scale and the structure of
// each transition come from transitions.dev (https://transitions.dev, Jakub
// Antalik; free for commercial use). app/globals.css declares every value below; motion.test.ts
// keeps the two in step. The Motion page and DESIGN.md read this file.

export type MotionToken = {
  name: string
  value: string
  /** What the token is for. Pick a token by this, never by the nearest number. */
  usage: string
  /** The Tailwind utility, when there is one. */
  utility?: string
}

export type MotionTokenGroup = { heading: string; tokens: MotionToken[] }

export const motionTokens: MotionTokenGroup[] = [
  {
    heading: "Durations",
    tokens: [
      { name: "--duration-stagger", value: "40ms", usage: "Per-item stagger offset", utility: "duration-stagger" },
      { name: "--duration-micro", value: "80ms", usage: "Tooltip and path delay, shake segment, large stagger", utility: "duration-micro" },
      { name: "--duration-quick", value: "150ms", usage: "Modal and dropdown close, text swap, tooltip appear", utility: "duration-quick" },
      { name: "--duration-fast", value: "250ms", usage: "Icon swap, dropdown and modal open, tabs sliding, page slide", utility: "duration-fast" },
      { name: "--duration-medium", value: "350ms", usage: "Panel close, toast close", utility: "duration-medium" },
      { name: "--duration-slow", value: "400ms", usage: "Panel open, skeleton content reveal, input clear", utility: "duration-slow" },
      { name: "--duration-very-slow", value: "500ms", usage: "Emphasis moments, badge appear, text reveal, success check", utility: "duration-very-slow" },
    ],
  },
  {
    heading: "Easings",
    tokens: [
      { name: "--ease-smooth-out", value: "cubic-bezier(0.22, 1, 0.36, 1)", usage: "Modal, dropdown and panel open and close, page slide, resize, position change. The default.", utility: "ease-smooth-out" },
      { name: "--ease-spring", value: "linear(0, 0.0739, 0.2235, 0.3849, 0.5305, 0.6508, 0.7452, 0.8168, 0.8699, 0.9084, 0.9361, 0.9557, 0.9694, 0.979, 0.9857, 0.9902, 0.9955, 1)", usage: "Dialogs, tabs, switches and accordions: a spring that settles without a bounce", utility: "ease-spring" },
      { name: "--ease-in-out", value: "ease-in-out", usage: "Icon swap, text swap, text reveal, skeleton reveal", utility: "ease-in-out" },
      { name: "--ease-out", value: "ease-out", usage: "Tooltip open and close", utility: "ease-out" },
      { name: "--ease-linear", value: "linear", usage: "Shimmer, skeleton pulse, spinner", utility: "ease-linear" },
      { name: "--ease-bounce", value: "cubic-bezier(0.34, 1.36, 0.64, 1)", usage: "Badge pop open", utility: "ease-bounce" },
      { name: "--ease-bounce-strong", value: "cubic-bezier(0.34, 3.85, 0.64, 1)", usage: "Bouncy hover-out, such as an avatar returning", utility: "ease-bounce-strong" },
    ],
  },
  {
    heading: "Distances",
    tokens: [
      { name: "--distance-micro", value: "4px", usage: "Text swap" },
      { name: "--distance-small", value: "6px", usage: "Error shake (small segment)" },
      { name: "--distance-base", value: "8px", usage: "Badge reveal, page slide, error shake (large segment)" },
      { name: "--distance-medium", value: "12px", usage: "Text reveal" },
      { name: "--distance-large", value: "30px", usage: "Check badge appear" },
    ],
  },
  {
    heading: "Scales",
    tokens: [
      { name: "--scale-large", value: "0.96", usage: "Modal open and close" },
      { name: "--scale-medium", value: "0.97", usage: "Dropdown open" },
      { name: "--scale-small", value: "0.98", usage: "Tooltip open" },
      { name: "--scale-tiny", value: "0.99", usage: "Dropdown close" },
    ],
  },
  {
    heading: "Blur",
    tokens: [
      { name: "--blur-small", value: "2px", usage: "Panel reveal, icon swap, text swap, skeleton reveal", utility: "blur-in-small" },
      { name: "--blur-medium", value: "3px", usage: "Page slide, text reveal", utility: "blur-in-medium" },
      { name: "--blur-large", value: "8px", usage: "Success check open", utility: "blur-in-large" },
    ],
  },
]

export type MotionRecipe = {
  name: string
  /** The transitions.dev reference its markup follows. */
  source: string
  /** What moves, and how. */
  summary: string
  /** Where it runs. */
  usedBy: string[]
  /** Its tunable values, as declared in app/globals.css. */
  variables: [name: string, value: string][]
}

const smoothOut = "cubic-bezier(0.22, 1, 0.36, 1)"

export const motionRecipes: MotionRecipe[] = [
  {
    name: "Menu dropdown",
    source: "05-menu-dropdown",
    summary:
      "Grows from its trigger: scales up from 97% with a fade over 140ms while it travels 5px off its edge, and shrinks to 98.5% as it fades out over 80ms. In a menu or a select one highlight glides between the rows.",
    usedBy: ["DropdownMenu", "Popover", "Select"],
    variables: [
      ["--dropdown-open-dur", "140ms"],
      ["--dropdown-close-dur", "80ms"],
      ["--dropdown-travel", "5px"],
      ["--dropdown-pre-scale", "0.97"],
      ["--dropdown-closing-scale", "0.985"],
      ["--dropdown-ease", "cubic-bezier(0.16, 1, 0.3, 1)"],
    ],
  },
  {
    name: "Modal open / close",
    source: "06-modal",
    summary:
      "Scales up from 96% with a fade over 240ms on a spring, and leaves over 140ms; the backdrop fades on the same clocks.",
    usedBy: ["Dialog", "AlertDialog", "CommandDialog"],
    variables: [
      ["--modal-open-dur", "240ms"],
      ["--modal-close-dur", "140ms"],
      ["--modal-scale", "0.96"],
      ["--modal-scale-close", "0.98"],
      ["--modal-ease", "var(--ease-spring)"],
    ],
  },
  {
    name: "Panel reveal",
    source: "07-panel-reveal",
    summary:
      "A sheet slides in from its edge over 280ms on a drawer curve and leaves over 180ms. The sidebar slides, peeks and resizes on the same clocks.",
    usedBy: ["Sheet", "Sidebar"],
    variables: [
      ["--panel-open-dur", "280ms"],
      ["--panel-close-dur", "180ms"],
      ["--panel-translate-y", "100%"],
      ["--panel-blur", "0px"],
      ["--panel-ease", "cubic-bezier(0.32, 0.72, 0, 1)"],
    ],
  },
  {
    name: "Tooltip open / close",
    source: "17-tooltip",
    summary:
      "Waits 80ms so a passing pointer doesn't trigger it, fades and scales up from 97% over 160ms, and hides in 120ms. Moving to a neighbouring trigger shows the next one at once.",
    usedBy: ["Tooltip"],
    variables: [
      ["--tt-in-dur", "160ms"],
      ["--tt-out-dur", "120ms"],
      ["--tt-scale", "0.97"],
      ["--tt-delay", "80ms"],
      ["--tt-in-ease", "cubic-bezier(0.2, 0.8, 0.2, 1)"],
      ["--tt-out-ease", "ease-out"],
    ],
  },
  {
    name: "Accordion expand",
    source: "21-accordion",
    summary:
      "Grows and shrinks its height with a fade and a 2px blur over 240ms on a spring, the same both ways; the chevron turns on the same clock.",
    usedBy: ["Collapsible", "Docs sidebar groups"],
    variables: [
      ["--acc-expand", "240ms"],
      ["--acc-collapse", "240ms"],
      ["--acc-chevron", "240ms"],
      ["--acc-ease", "var(--ease-spring)"],
    ],
  },
  {
    name: "Tabs sliding",
    source: "16-tabs-sliding",
    summary: "One indicator, the pill or the underline, slides to the active tab over 240ms on a spring.",
    usedBy: ["Tabs"],
    variables: [
      ["--tabs-dur", "240ms"],
      ["--tabs-ease", "var(--ease-spring)"],
    ],
  },
  {
    name: "Checkbox check",
    source: "25-checkbox-check",
    summary:
      "The box fills over 140ms while the check draws itself over 240ms; unchecking erases it in 140ms.",
    usedBy: ["Checkbox"],
    variables: [
      ["--check-box", "140ms"],
      ["--check-draw", "240ms"],
      ["--check-delay", "0ms"],
      ["--check-uncheck", "140ms"],
      ["--check-ease", smoothOut],
    ],
  },
  {
    name: "Toggle",
    source: "27-toggle",
    summary:
      "The thumb slides over 240ms on a spring that settles without a bounce while the track crossfades. Nothing moves on page load.",
    usedBy: ["Switch"],
    variables: [
      ["--toggle-dur", "240ms"],
      ["--toggle-ov1", "0px"],
      ["--toggle-ov2", "0px"],
      ["--toggle-track", "180ms"],
      ["--toggle-ease", "var(--ease-spring)"],
    ],
  },
  {
    name: "Icon swap",
    source: "09-icon-swap",
    summary:
      "Two icons in one slot cross-fade, the leaving one blurring and shrinking to 25%, over 250ms.",
    usedBy: ["Code block copy button"],
    variables: [
      ["--icon-swap-dur", "250ms"],
      ["--icon-swap-blur", "2px"],
      ["--icon-swap-start-scale", "0.25"],
      ["--icon-swap-ease", "ease-in-out"],
    ],
  },
  {
    name: "Skeleton loader",
    source: "14-skeleton-reveal",
    summary: "Pulses between full and half opacity every 1.8 seconds while content loads.",
    usedBy: ["Skeleton"],
    variables: [
      ["--pulse-dur", "1800ms"],
      ["--pulse-min", "0.52"],
    ],
  },
  {
    name: "Error state shake",
    source: "12-error-state-shake",
    summary:
      "When a field turns invalid, its control shakes right, left and back over 280ms and the error fades in. A field rendered invalid doesn't shake.",
    usedBy: ["Field"],
    variables: [
      ["--shake-distance", "6px"],
      ["--shake-overshoot", "4px"],
      ["--shake-dur-a", "80ms"],
      ["--shake-dur-b", "60ms"],
      ["--shake-ease", smoothOut],
      ["--revert-dur", "280ms"],
    ],
  },
  {
    name: "Texts reveal",
    source: "18-texts-reveal",
    summary:
      "Stacked lines rise 12px into place with a fade and a 3px blur over 500ms, 40ms apart, so the eye lands on the first one.",
    usedBy: ["Empty", "Docs page headers"],
    variables: [
      ["--stagger-dur", "500ms"],
      ["--stagger-distance", "12px"],
      ["--stagger-stagger", "40ms"],
      ["--stagger-blur", "3px"],
      ["--stagger-ease", smoothOut],
    ],
  },
  {
    name: "Learn more hover",
    source: "24-learn-more-hover",
    summary: "A trailing arrow shifts 2px toward the reading direction while its link is hovered.",
    usedBy: ["Docs links in the Theme overview"],
    variables: [
      ["--learn-shift", "2px"],
      ["--learn-in", "350ms"],
      ["--learn-out", "350ms"],
      ["--learn-ease", smoothOut],
    ],
  },
]
