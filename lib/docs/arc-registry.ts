// The components vendored from UIArc (components/arc): navigation, search and
// their pages come from these entries. Props, usage and accessibility notes are
// in arc-api.json, which only the page reads, so the menus stay light. After
// `bun run sync:arc` brings a new component, add it here with a demo.

import {
  BanknoteIcon,
  BellIcon,
  BracesIcon,
  CalendarIcon,
  CalendarRangeIcon,
  CardIcon,
  Chart2Icon,
  ChartAreaIcon,
  ChartSquare2Icon,
  ChartSquareIcon,
  ChatRoundLineIcon,
  CheckerboardIcon,
  ChecklistMinimalisticIcon,
  ChevronsUpDownIcon,
  ClockCircleIcon,
  CodeIcon,
  Columns2Icon,
  Columns3Icon,
  CookieIcon,
  CopyIcon,
  CourseUpIcon,
  CursorClickIcon,
  DatabaseIcon,
  DiagramUpIcon,
  DollarMinimalisticIcon,
  DoubleAltArrowRightIcon,
  EyeIcon,
  FilterIcon,
  FolderTreeIcon,
  GraphNewUpIcon,
  GraphUpIcon,
  GripIcon,
  HamburgerMenuIcon,
  HandIcon,
  HashtagIcon,
  HistoryIcon,
  HourglassIcon,
  InboxIcon,
  InfiniteIcon,
  KeyboardIcon,
  LetterIcon,
  ListArrowDownIcon,
  ListCheckIcon,
  ListCollapseIcon,
  ListDownIcon,
  ListVerticalIcon,
  LockIcon,
  LoginIcon,
  MagicWand3Icon,
  MagicWandIcon,
  MagnifierIcon,
  MaximizeSquareMinimalisticIcon,
  MegaphoneIcon,
  MentionCircleIcon,
  MirrorLeftIcon,
  MountainsIcon,
  MoveHorizontalIcon,
  PaletteIcon,
  PanelBottomIcon,
  PanelBottomOpenIcon,
  PanelTopIcon,
  PasswordMinimalisticInputIcon,
  PenIcon,
  PenNewSquareIcon,
  PenToolIcon,
  PhoneIcon,
  PieChartIcon,
  PlaneIcon,
  PostsCarouselHorizontalIcon,
  PulseIcon,
  QuestionCircleIcon,
  RocketIcon,
  RoundGraphIcon,
  RoutingIcon,
  RulerIcon,
  SeparatorVerticalIcon,
  SheetIcon,
  ShieldCheckIcon,
  SliderMinimalisticHorizontalIcon,
  SmileCircleIcon,
  SortAlphabeticallyIcon,
  SoundwaveIcon,
  SpeedometerMiddleIcon,
  SquareAltArrowDownIcon,
  StarIcon,
  StarsIcon,
  StopwatchIcon,
  TagHorizontalIcon,
  TagIcon,
  TagPriceIcon,
  TextAlignLeftIcon,
  TextBoldIcon,
  TextFormatIcon,
  ToggleRightIcon,
  TransferHorizontalIcon,
  TrashBinTrashIcon,
  Tuning2Icon,
  UploadMinimalisticIcon,
  UserCircleIcon,
  UserIdIcon,
  UserPlusIcon,
  UsersGroupRoundedIcon,
  VolumeSmallIcon,
  WaterIcon,
  Widget4Icon,
} from "@solar-icons/react/linear"

import type { ComponentEntry } from "@/lib/docs/registry"

/** Every part of a UIArc page that isn't in arc-api.json. */
export type ArcEntry = Omit<ComponentEntry, "category" | "notes" | "anatomy" | "api"> & {
  category: ArcCategory | BlockCategory | typeof INTERACTIONS
  /** Where its file is, from the root of this repository. */
  source: string
  /** Its page on UIArc. */
  page: string
}

export const arcCategories = [
  "Actions",
  "Inputs",
  "Display",
  "Charts",
  "Navigation",
  "Overlays",
  "Feedback",
  "Text effects",
  "Utility",
] as const

export type ArcCategory = (typeof arcCategories)[number]

/** What beUI's entries are: a kind of their own, beside components and blocks. */
export const INTERACTIONS = "Micro interactions"

export const blockCategories = ["App", "Marketing"] as const

export type BlockCategory = (typeof blockCategories)[number]

const entry = (
  slug: string,
  title: string,
  icon: ArcEntry["icon"],
  category: ArcCategory,
  description: string
): ArcEntry => ({
  slug,
  title,
  icon,
  category,
  description,
  demos: [{ name: `${slug}-demo`, title: "Example" }],
  source: `components/arc/${slug}/${slug}.tsx`,
  page: `https://uiarc.dev/components/${slug}`,
})

const block = (
  slug: string,
  title: string,
  icon: ArcEntry["icon"],
  category: BlockCategory,
  description: string,
  /** Blocks can share a page on UIArc. */
  page = slug
): ArcEntry => ({
  slug,
  title,
  icon,
  category,
  description,
  demos: [{ name: `${slug}-demo`, title: "Example" }],
  source: `components/arc/blocks/${slug}/${slug}.tsx`,
  page: `https://uiarc.dev/components/blocks/${page}`,
})

export const arcComponents: ArcEntry[] = [
  // Actions
  entry(
    "action-button",
    "Action Button",
    PlaneIcon,
    "Actions",
    "A compact button for frequent toolbar actions."
  ),
  entry(
    "action-swap",
    "Action Swap",
    TransferHorizontalIcon,
    "Actions",
    "Swap an action label while preserving its place and intent."
  ),
  entry(
    "button-group",
    "Button Group",
    Columns2Icon,
    "Actions",
    "Related actions joined into one surface with hairline dividers: a hover highlight glides between segments, the pressed one answers in place, and an attached menu can close the row."
  ),
  entry(
    "confirm-morph",
    "Confirm Morph",
    TrashBinTrashIcon,
    "Actions",
    "A destructive button that morphs into an inline confirmation, a spinner, and a result with undo."
  ),
  entry(
    "context-menu",
    "Context Menu",
    CursorClickIcon,
    "Actions",
    "Secondary actions kept close to the selected object."
  ),
  entry(
    "copy-button",
    "Copy Button",
    CopyIcon,
    "Actions",
    "Copy a value with immediate confirmation."
  ),
  entry(
    "floating-button-group",
    "Floating Button Group",
    MagicWand3Icon,
    "Actions",
    "Separate soft buttons in a quiet tray, with one shared highlight that morphs from button to button as you move, and a pressed state that settles in place."
  ),
  entry(
    "hold-to-confirm",
    "Hold to Confirm",
    HourglassIcon,
    "Actions",
    "Confirm a destructive action by holding, not tapping."
  ),
  entry(
    "icon-morph",
    "Icon Morph",
    HamburgerMenuIcon,
    "Actions",
    "Icons that morph between states: menu to close, play to pause, copy to check, and more."
  ),
  entry(
    "reactions",
    "Reactions",
    SmileCircleIcon,
    "Actions",
    "Acknowledge a post in one tap, with counts that roll."
  ),
  entry(
    "split-button",
    "Split Button",
    SquareAltArrowDownIcon,
    "Actions",
    "A primary action with a menu of nearby alternatives."
  ),
  entry(
    "swipe-actions",
    "Swipe Actions",
    HandIcon,
    "Actions",
    "Reveal row actions with a swipe, or from the same actions in a menu."
  ),
  entry(
    "user-menu",
    "User Menu",
    UserCircleIcon,
    "Actions",
    "Your account, settings, theme, and sign out behind the avatar. Opens as a bottom sheet on phones."
  ),

  // Inputs
  entry(
    "billing-toggle",
    "Billing Toggle",
    ToggleRightIcon,
    "Inputs",
    "A monthly and yearly switch with a savings badge and prices that roll to the new amount."
  ),
  entry(
    "calendar",
    "Calendar",
    CalendarIcon,
    "Inputs",
    "Browse dates in a clear, compact month view."
  ),
  entry(
    "chip-group",
    "Chip Group",
    TagIcon,
    "Inputs",
    "Filter by a few facets with chips that morph as you pick them."
  ),
  entry(
    "color-picker",
    "Color Picker",
    PaletteIcon,
    "Inputs",
    "A swatch that grows into a picker with format morphing, eyedropper, saved swatches, and contrast readout."
  ),
  entry(
    "combobox",
    "Combobox",
    ListDownIcon,
    "Inputs",
    "Search and select from a list without leaving the field."
  ),
  entry(
    "date-range-picker",
    "Date Range Picker",
    CalendarRangeIcon,
    "Inputs",
    "A range picker that grows from its trigger into two months with presets and a stretching range highlight."
  ),
  entry(
    "elastic-slider",
    "Elastic Slider",
    VolumeSmallIcon,
    "Inputs",
    "A slider that stretches like rubber past its ends, with a swaying value tag and detents the thumb clicks into."
  ),
  entry(
    "expanding-search",
    "Expanding Search",
    MagnifierIcon,
    "Inputs",
    "An icon that morphs into a search field with results beneath it."
  ),
  entry(
    "file-dropzone",
    "File Dropzone",
    UploadMinimalisticIcon,
    "Inputs",
    "A generous target for dropping one or more files."
  ),
  entry(
    "inline-edit",
    "Inline Edit",
    PenIcon,
    "Inputs",
    "Rename in place: the text becomes a field without moving."
  ),
  entry(
    "mention-input",
    "Mention Input",
    MentionCircleIcon,
    "Inputs",
    "A textarea with @people and #channel mentions that act as single tokens, with suggestions at the caret."
  ),
  entry(
    "money-input",
    "Money Input",
    BanknoteIcon,
    "Inputs",
    "A currency field with live grouping, stable width, rolling digits, and minor-unit output."
  ),
  entry(
    "morph-select",
    "Morph Select",
    ChevronsUpDownIcon,
    "Inputs",
    "A select whose trigger grows into the list, with a gliding highlight and type-ahead."
  ),
  entry(
    "multi-select",
    "Multi-select",
    ChecklistMinimalisticIcon,
    "Inputs",
    "Select several values while keeping the field readable."
  ),
  entry(
    "number-field",
    "Number Field",
    HashtagIcon,
    "Inputs",
    "Enter a bounded number with clear increment controls."
  ),
  entry(
    "password-field",
    "Password Field",
    LockIcon,
    "Inputs",
    "Capture sensitive text with a visible reveal control."
  ),
  entry(
    "password-strength",
    "Password Strength",
    ShieldCheckIcon,
    "Inputs",
    "Show how strong a new password is while it is typed."
  ),
  entry(
    "phone-input",
    "Phone Input",
    PhoneIcon,
    "Inputs",
    "A phone field with a country picker, formatting as you type, and E.164 output."
  ),
  entry(
    "radio-cards",
    "Radio Cards",
    CardIcon,
    "Inputs",
    "Selectable option cards with a sliding selection ring, price and description slots, and radio keyboard behavior."
  ),
  entry(
    "range-histogram-slider",
    "Range Histogram Slider",
    ChartSquare2Icon,
    "Inputs",
    "A price range over a live histogram of the data, lighting the bars inside the range and settling on bar edges."
  ),
  entry(
    "rating",
    "Rating",
    StarIcon,
    "Inputs",
    "A simple, accessible way to capture a numeric opinion."
  ),
  entry(
    "rich-text-editor",
    "Rich Text Editor",
    PenNewSquareIcon,
    "Inputs",
    "A lightweight editor with markdown shortcuts, a floating toolbar, a slash menu, and HTML and markdown output."
  ),
  entry(
    "ruler-slider",
    "Ruler Slider",
    RulerIcon,
    "Inputs",
    "A tape of ticks that slides under a fixed needle, with momentum, snapping, and a rolling readout."
  ),
  entry(
    "scrub-input",
    "Scrub Input",
    MoveHorizontalIcon,
    "Inputs",
    "A Figma-style number field: drag the label to scrub, or type values, units, and arithmetic."
  ),
  entry(
    "search-field",
    "Search Field",
    MagnifierIcon,
    "Inputs",
    "A recognizable search entry point with clear affordances."
  ),
  entry(
    "segmented-control",
    "Segmented Control",
    Columns3Icon,
    "Inputs",
    "Switch between a small set of related views."
  ),
  entry(
    "shortcut-recorder",
    "Shortcut Recorder",
    KeyboardIcon,
    "Inputs",
    "Record key combinations into key caps, with conflict warnings, Kbd, and a searchable cheatsheet."
  ),
  entry(
    "signature-pad",
    "Signature Pad",
    PenToolIcon,
    "Inputs",
    "Smooth ink that thins with speed, with undo, replay, and PNG or SVG export."
  ),
  entry(
    "slider",
    "Slider",
    Tuning2Icon,
    "Inputs",
    "Pick a value or a range on a track that follows your finger."
  ),
  entry(
    "tag-input",
    "Tag Input",
    TagHorizontalIcon,
    "Inputs",
    "Turn short text values into removable tags."
  ),
  entry(
    "time-picker",
    "Time Picker",
    ClockCircleIcon,
    "Inputs",
    "Choose a time with sensible keyboard behavior."
  ),
  entry(
    "toggle-group",
    "Toggle Group",
    TextBoldIcon,
    "Inputs",
    "A row of icon or text toggles, single or multiple: one pressed fill glides between options, or each fades in on its own and neighbours join, as in a formatting toolbar."
  ),

  // Display
  entry(
    "avatar-group",
    "Avatar Group",
    UsersGroupRoundedIcon,
    "Display",
    "Show a team or set of contributors in a small space."
  ),
  entry(
    "card-stack",
    "Card Stack",
    SliderMinimalisticHorizontalIcon,
    "Display",
    "Review a deck one card at a time, with a throw and an undo."
  ),
  entry(
    "carousel",
    "Carousel",
    PostsCarouselHorizontalIcon,
    "Display",
    "Browse a row of slides by dragging, flicking, or arrowing through them."
  ),
  entry(
    "chat-thread",
    "Chat Thread",
    ChatRoundLineIcon,
    "Display",
    "A chat thread with grouped messages, reactions, read receipts, typing, and a composer with attachments."
  ),
  entry(
    "code-block",
    "Code Block",
    CodeIcon,
    "Display",
    "Present code with legible hierarchy and copy access."
  ),
  entry(
    "filter-toolbar",
    "Filter Toolbar",
    FilterIcon,
    "Display",
    "Keep collection filters close and easy to reset."
  ),
  entry(
    "image-compare",
    "Image Compare",
    MirrorLeftIcon,
    "Display",
    "Drag a divider across two images to see what changed."
  ),
  entry(
    "json-viewer",
    "JSON Viewer",
    BracesIcon,
    "Display",
    "A collapsible JSON tree with search, paging for long arrays, and copy value or path."
  ),
  entry(
    "metric-card",
    "Metric Card",
    ChartSquareIcon,
    "Display",
    "A compact summary for a number that needs context."
  ),
  entry(
    "reorderable-list",
    "Reorderable List",
    ListVerticalIcon,
    "Display",
    "Organize items with direct drag and drop."
  ),
  entry(
    "sortable-data-table",
    "Sortable Data Table",
    SheetIcon,
    "Display",
    "Compare structured records with sortable columns."
  ),
  entry(
    "status-dot",
    "Status Dot",
    PulseIcon,
    "Display",
    "A small status mark for online, busy, away, degraded or offline, each with its own shape, a calm pulse while live and a label that morphs without a width jump."
  ),
  entry(
    "timeline",
    "Timeline",
    HistoryIcon,
    "Display",
    "Follow what happened, newest first, grouped by day."
  ),
  entry(
    "tree-table",
    "Tree Table",
    ListCollapseIcon,
    "Display",
    "A table with nested rows, tri-state selection, hierarchy-preserving sort, and lazy-loaded children."
  ),
  entry(
    "tree-view",
    "Tree View",
    FolderTreeIcon,
    "Display",
    "Navigate nested folders and structured content."
  ),

  // Charts
  entry(
    "activity-heatmap",
    "Activity Heatmap",
    GripIcon,
    "Charts",
    "See a year of activity at a glance, one square per day."
  ),
  entry(
    "bar-chart",
    "Bar Chart",
    Chart2Icon,
    "Charts",
    "Compare one measure across days and scrub any bar for its value."
  ),
  entry(
    "brush-chart",
    "Brush Chart",
    ChartAreaIcon,
    "Charts",
    "A dense time series with an overview strip: drag a window to zoom, resize it by its handles, and read events in place."
  ),
  entry(
    "donut-chart",
    "Donut Chart",
    PieChartIcon,
    "Charts",
    "A donut whose arcs morph between datasets, with the active value rolling into the center."
  ),
  entry(
    "gauge",
    "Gauge",
    SpeedometerMiddleIcon,
    "Charts",
    "Show a value against a known range."
  ),
  entry(
    "line-chart",
    "Line Chart",
    DiagramUpIcon,
    "Charts",
    "A multi-series line chart with a gliding crosshair, legend toggles, and paths that morph between ranges."
  ),
  entry(
    "ridgeline",
    "Ridgeline",
    MountainsIcon,
    "Charts",
    "Overlapping distributions, one ridge per group: hover to lift a ridge and read its quartiles, switch datasets and every curve morphs."
  ),
  entry(
    "slope-chart",
    "Slope Chart",
    GraphUpIcon,
    "Charts",
    "Before and after on two axes: lines draw in, rank moves sit beside each value, and switching datasets slides every line to its new slope."
  ),
  entry(
    "sparkline",
    "Sparkline",
    CourseUpIcon,
    "Charts",
    "Show a compact trend beside a value."
  ),
  entry(
    "streamgraph",
    "Streamgraph",
    WaterIcon,
    "Charts",
    "Layered streams on a wiggle baseline that morph between ranges, with a layer you can isolate and read week by week."
  ),
  entry(
    "treemap",
    "Treemap",
    Widget4Icon,
    "Charts",
    "A squarified treemap: click to drill and the tiles grow to fill the view, with a breadcrumb back and metrics that morph every tile."
  ),
  entry(
    "waffle-chart",
    "Waffle Chart",
    CheckerboardIcon,
    "Charts",
    "A ten by ten unit chart where every cell is one percent, and cells fly to their new group when the data changes."
  ),

  // Navigation
  entry(
    "pagination",
    "Pagination",
    DoubleAltArrowRightIcon,
    "Navigation",
    "Move through a long collection with clear bounds."
  ),
  entry(
    "stepper",
    "Stepper",
    RoutingIcon,
    "Navigation",
    "Show where a person is in a multi-step flow and what is done."
  ),

  // Overlays
  entry(
    "bottom-sheet",
    "Bottom Sheet",
    PanelBottomOpenIcon,
    "Overlays",
    "A sheet that rests at a peek or full height and follows your finger."
  ),
  entry(
    "hover-card",
    "Hover Card",
    UserIdIcon,
    "Overlays",
    "Preview a person or link on hover or focus without leaving the page."
  ),

  // Feedback
  entry(
    "announcement-bar",
    "Announcement Bar",
    MegaphoneIcon,
    "Feedback",
    "A top banner that rotates messages, counts down, and collapses smoothly when dismissed."
  ),
  entry(
    "cookie-consent",
    "Cookie Consent",
    CookieIcon,
    "Feedback",
    "A consent bar that morphs into preferences and folds into a reopen button."
  ),
  entry(
    "countdown",
    "Countdown",
    StopwatchIcon,
    "Feedback",
    "A launch countdown with rolling digits that morphs into a live state at zero."
  ),
  entry(
    "onboarding-checklist",
    "Onboarding Checklist",
    ListCheckIcon,
    "Feedback",
    "Guide a new workspace through setup, one step at a time."
  ),
  entry(
    "progress",
    "Progress",
    RoundGraphIcon,
    "Feedback",
    "Show how much of a known task is complete."
  ),
  entry(
    "usage-meter",
    "Usage Meter",
    DatabaseIcon,
    "Feedback",
    "Show what fills an allowance and how close it is to the limit."
  ),

  // Text effects
  entry(
    "animated-counter",
    "Animated Counter",
    DollarMinimalisticIcon,
    "Text effects",
    "Give changing totals a clear sense of movement."
  ),
  entry(
    "expandable-text",
    "Expandable Text",
    TextAlignLeftIcon,
    "Text effects",
    "Long text clamped to a few lines with a soft fade that glides open with Read more and closes with Show less, shown only when the text overflows."
  ),
  entry(
    "in-view-title",
    "In-view Title",
    EyeIcon,
    "Text effects",
    "Bring a section title in as it scrolls into view."
  ),
  entry(
    "slot-text",
    "Slot Text",
    SortAlphabeticallyIcon,
    "Text effects",
    "Text and numbers that spin into their new value on staggered slot machine reels."
  ),
  entry(
    "text-morph",
    "Text Morph",
    TextFormatIcon,
    "Text effects",
    "Morph a label into its next state, letter by letter."
  ),
  entry(
    "text-reveal",
    "Text Reveal",
    StarsIcon,
    "Text effects",
    "Reveal a short piece of content with restrained motion."
  ),
  entry(
    "text-shimmer",
    "Text Shimmer",
    MagicWandIcon,
    "Text effects",
    "Show ongoing work with a calm light across the words."
  ),
  entry(
    "wave-text",
    "Wave Text",
    SoundwaveIcon,
    "Text effects",
    "Letters ride a springy travelling wave on hover or in view, with wave, bounce, and scatter variants."
  ),

  // Utility
  entry(
    "accordion",
    "Accordion",
    ListArrowDownIcon,
    "Utility",
    "Progressively reveal supporting information in place."
  ),
  entry(
    "expandable-card",
    "Expandable Card",
    MaximizeSquareMinimalisticIcon,
    "Utility",
    "Give a dense card more room when requested."
  ),
  entry(
    "resizable-panels",
    "Resizable Panels",
    SeparatorVerticalIcon,
    "Utility",
    "Trade space between panes by dragging the divider between them."
  ),
]

/** Bigger pieces built from the components, ready to place on a page. */
export const arcBlocks: ArcEntry[] = [
  block(
    "comparison-table",
    "Comparison Table",
    Columns3Icon,
    "Marketing",
    "Your product against the alternatives, with a sticky header and a highlighted column."
  ),
  block(
    "contact-section",
    "Contact Section",
    LetterIcon,
    "Marketing",
    "A validated contact form, support channels, or office cards with local times."
  ),
  block(
    "cta-section",
    "CTA Section",
    RocketIcon,
    "Marketing",
    "A call to action as a closing section, a split beside a setup card, or a banner."
  ),
  block(
    "empty-states",
    "Empty States",
    InboxIcon,
    "App",
    "Four empty states in one illustration whose shapes morph as you switch tabs."
  ),
  block(
    "faq-section",
    "FAQ Section",
    QuestionCircleIcon,
    "Marketing",
    "Questions as an accordion, by topic, or in a searchable list."
  ),
  block(
    "login-centered",
    "Login",
    LoginIcon,
    "App",
    "A passkey-first login card that morphs through email and code.",
    "login"
  ),
  block(
    "logo-marquee",
    "Logo Marquee",
    InfiniteIcon,
    "Marketing",
    "A quiet, continuously moving row of brand marks with a pause control."
  ),
  {
    ...entry(
      "notification-center",
      "Notification Center",
      BellIcon,
      "Overlays",
      "A home for updates with read state, grouped information, and animated disclosure."
    ),
    category: "App",
  },
  {
    ...entry(
      "otp-input",
      "OTP Input",
      PasswordMinimalisticInputIcon,
      "Inputs",
      "A six digit verification flow with paste support and keyboard navigation."
    ),
    category: "App",
  },
  block(
    "page-header",
    "Page Header",
    PanelTopIcon,
    "App",
    "A project header that folds into a compact bar as you scroll."
  ),
  block(
    "plan-comparison",
    "Plan Comparison",
    TagPriceIcon,
    "Marketing",
    "The meaningful differences between plans and billing periods."
  ),
  block(
    "signup-form",
    "Sign Up Form",
    UserPlusIcon,
    "App",
    "Account creation with field validation, password strength, and a clear end state.",
    "login"
  ),
  block(
    "site-footer",
    "Site Footer",
    PanelBottomIcon,
    "Marketing",
    "A website footer with link columns and a newsletter, or one minimal row."
  ),
  block(
    "stats-band",
    "Stats Band",
    GraphNewUpIcon,
    "Marketing",
    "Headline numbers that count up in view, each with a tiny chart that backs it."
  ),
]

export function getArcComponent(slug: string) {
  return [...arcComponents, ...arcBlocks].find((component) => component.slug === slug)
}
