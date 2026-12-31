import type { SoundName } from "@/lib/interface-sounds"
import type messages from "@/messages/en.json"

// Which component plays what: on each component's page, and all of them on the
// Sound page. It describes, it doesn't decide: lib/interface-sounds.ts reads
// most of it from the states of the controls, `data-sound` in a component says
// the rest, and beUI's play their own (scripts/sync-beui.ts).

/** What just happened, by its name in `sound.moments` of the messages. */
export type SoundMoment = keyof (typeof messages)["sound"]["moments"]

export type SoundMatch = [moment: SoundMoment, sound: SoundName]

/** Why a component has no sound, by its name in `sound.quiet` of the messages. */
export type QuietReason = keyof (typeof messages)["sound"]["quiet"]["reasons"]

const picks: SoundMatch[] = [["picked", "select"]]
const opensAndPicks: SoundMatch[] = [["opened", "open"], ["picked", "select"]]
const opensAndCloses: SoundMatch[] = [["opened", "open"], ["closed", "close"]]
const folds: SoundMatch[] = [["unfolded", "expand"], ["folded", "collapse"]]
const presses: SoundMatch[] = [["on", "select"], ["off", "tap"]]
const switches: SoundMatch[] = [["on", "toggleOn"], ["off", "toggleOff"]]
const ticks: SoundMatch[] = [["ticked", "check"], ["unticked", "tap"]]
const steps: SoundMatch[] = [["step", "tick"]]
const reveals: SoundMatch[] = [["shown", "reveal"], ["hidden", "tap"]]
const dates: SoundMatch[] = [["month", "tick"], ["picked", "select"]]

export const componentSounds: Record<string, SoundMatch[]> = {
  // components/ui
  checkbox: ticks,
  "radio-group": picks,
  switch: switches,
  select: opensAndPicks,
  "date-picker": [["opened", "open"], ...dates],
  "filter-menu": [["opened", "open"], ...ticks],
  "data-table": [["picked", "select"], ["sorted", "switch"], ...ticks, ...folds],
  sidebar: [["page", "navigate"], ...folds],
  "side-panel": opensAndCloses,
  tabs: picks,
  dialog: opensAndCloses,
  "alert-dialog": opensAndCloses,
  "dropdown-menu": opensAndPicks,
  popover: [["opened", "open"]],
  command: [["opened", "open"], ["picked", "select"], ["closed", "close"]],
  sheet: opensAndCloses,
  sonner: [["done", "success"], ["failed", "error"], ["warned", "warning"], ["informed", "notify"], ["other", "pop"], ["undone", "tap"]],
  field: [["failed", "error"]],
  collapsible: folds,

  // components/arc
  "action-swap": [["pressed", "tap"], ["failed", "error"]],
  "confirm-morph": [["asked", "tap"], ["removed", "delete"], ["failed", "error"]],
  "context-menu": opensAndPicks,
  "copy-button": [["copied", "copy"]],
  "floating-button-group": presses,
  "hold-to-confirm": [["done", "success"]],
  "icon-morph": [...presses, ...folds],
  reactions: [["opened", "open"], ["reacted", "pop"], ["undone", "tap"]],
  "split-button": opensAndPicks,
  "swipe-actions": [["swiped", "swipe"], ["opened", "open"], ["picked", "select"], ["removed", "delete"]],
  "user-menu": opensAndPicks,
  "billing-toggle": picks,
  calendar: dates,
  "chip-group": [...presses, ...folds],
  "color-picker": opensAndPicks,
  combobox: opensAndPicks,
  "date-range-picker": [["opened", "open"], ...dates],
  "elastic-slider": steps,
  "expanding-search": picks,
  "file-dropzone": [["filed", "drop"], ["removed", "delete"]],
  "inline-edit": [["saved", "success"], ["failed", "error"]],
  "mention-input": picks,
  "money-input": [...steps, ...opensAndPicks],
  "morph-select": opensAndPicks,
  "multi-select": opensAndPicks,
  "number-field": steps,
  "otp-input": [["refused", "buzz"]],
  "password-field": reveals,
  "password-strength": reveals,
  "phone-input": opensAndPicks,
  "radio-cards": picks,
  "range-histogram-slider": steps,
  rating: [["rated", "star"]],
  "rich-text-editor": [...presses, ["picked", "select"]],
  "ruler-slider": steps,
  "scrub-input": steps,
  "segmented-control": picks,
  "shortcut-recorder": [["pressed", "select"]],
  "signature-pad": picks,
  slider: steps,
  "tag-input": [["added", "pop"], ["removed", "delete"]],
  "time-picker": opensAndPicks,
  "toggle-group": presses,
  "card-stack": [["swiped", "swipe"]],
  carousel: [["swiped", "swipe"]],
  "chat-thread": [["sent", "send"], ["opened", "open"], ["reacted", "pop"], ["undone", "tap"]],
  "code-block": [["copied", "copy"], ...folds],
  "filter-toolbar": opensAndPicks,
  "json-viewer": [["copied", "copy"], ...folds],
  "reorderable-list": [["lifted", "lift"], ["placed", "drop"]],
  "sortable-data-table": [["sorted", "switch"], ...ticks],
  timeline: folds,
  "tree-table": [["sorted", "switch"], ...ticks, ...folds],
  "tree-view": folds,
  // Of the charts, those whose legend picks a series.
  "activity-heatmap": presses,
  "donut-chart": presses,
  "line-chart": presses,
  streamgraph: presses,
  "waffle-chart": presses,
  pagination: [["page", "navigate"]],
  stepper: [["stage", "navigate"]],
  "bottom-sheet": opensAndCloses,
  "announcement-bar": [["swiped", "swipe"], ["dismissed", "dismiss"]],
  "cookie-consent": [["opened", "open"], ...switches, ["picked", "select"]],
  "usage-meter": presses,
  "onboarding-checklist": [["ticked", "check"], ...folds, ["finished", "chime"]],
  "expandable-text": folds,
  accordion: folds,
  "expandable-card": folds,

  // components/beui
  "add-to-cart": [["added", "drop"], ["step", "tick"], ["removed", "delete"]],
  "back-to-top": [["pressed", "lift"]],
  "bookmark-button": [["saved", "drop"], ["undone", "tap"]],
  "clap-button": [["pressed", "pop"]],
  "click-burst": [["pressed", "burst"]],
  confetti: [["pressed", "burst"]],
  "delete-button": [["asked", "tap"], ["removed", "delete"], ["cancelled", "close"]],
  "download-button": [["pressed", "tap"], ["done", "success"]],
  "follow-button": [["pressed", "select"]],
  "like-button": [["liked", "heart"], ["undone", "tap"]],
  "lock-toggle": [["locked", "lock"], ["unlocked", "unlock"]],
  "mute-toggle": [["on", "toggleOn"], ["off", "toggleOff"]],
  "notification-bell": [["informed", "notify"], ["cleared", "tap"]],
  "pin-button": [["pinned", "snap"], ["undone", "lift"]],
  "poll-vote": picks,
  "refresh-button": [["pressed", "tap"], ["done", "refresh"]],
  "resend-button": [["sent", "send"], ["ready", "ping"]],
  "send-button": [["pressed", "send"], ["done", "success"]],
  "share-button": [...opensAndCloses, ["done", "success"]],
  "task-check": ticks,
  "upvote-button": switches,
}

/** The rest, and why. A page is either here or above; component-sounds.test.ts sees to it. */
export const quietComponents: Record<QuietReason, string[]> = {
  press: ["button", "action-button", "button-group"],
  typing: ["input", "input-group", "textarea", "label", "search-field"],
  shows: [
    "badge", "kbd", "avatar", "icon-tile", "card", "table", "milestone-timeline", "approval-route", "alert", "empty",
    "separator", "breadcrumb", "tooltip", "scroll-area", "avatar-group", "image-compare", "metric-card", "status-dot",
    "hover-card", "resizable-panels",
  ],
  itself: [
    "skeleton", "spinner", "countdown", "progress", "animated-counter", "in-view-title", "slot-text", "text-morph",
    "text-reveal", "text-shimmer", "wave-text", "message-status", "status-icon",
  ],
  charts: [
    "bar-chart", "brush-chart", "gauge", "ridgeline", "slope-chart", "sparkline", "treemap",
  ],
  parts: [
    "comparison-table", "contact-section", "cta-section", "empty-states", "faq-section", "login-centered",
    "logo-marquee", "notification-center", "page-header", "plan-comparison", "signup-form", "site-footer", "stats-band",
  ],
}
