// Single source of truth for the docs site: navigation, search, breadcrumbs
// and the component pages are all generated from these entries.

import type { Icon as IconComponent } from "@solar-icons/react/lib/types"
import {
  AltArrowRightIcon,
  BellIcon,
  BoxIcon,
  CalendarDateIcon,
  ChatRoundDotsIcon,
  ChatSquareIcon,
  ChecklistMinimalisticIcon,
  CheckSquareIcon,
  ChevronsUpDownIcon,
  CircleDotIcon,
  CommandIcon,
  CursorSquareIcon,
  DangerTriangleIcon,
  FilterIcon,
  Folder2Icon,
  HistoryIcon,
  HomeIcon,
  KeyboardIcon,
  LayersIcon,
  LightbulbIcon,
  ListDownIcon,
  LoaderIcon,
  MouseIcon,
  PaintBrushIcon,
  PaletteIcon,
  PanelLeftIcon,
  PanelRightIcon,
  PanelTextRightIcon,
  Pip2Icon,
  PlayCircleIcon,
  RectangleIcon,
  RouteIcon,
  RoutingIcon,
  SeparatorHorizontalIcon,
  SparklesIcon,
  SquareDashedIcon,
  StickerSmileSquareIcon,
  TableIcon,
  TablePropertiesIcon,
  TagIcon,
  TextAlignLeftIcon,
  TextFieldFocusIcon,
  TextFieldIcon,
  TextFormatIcon,
  ToggleRightIcon,
  UserCheckRoundedIcon,
  UserCircleIcon,
  VerifiedCheckIcon,
  VolumeLoudIcon,
  WidgetIcon,
} from "@solar-icons/react/linear"

import { arcBlocks, arcComponents } from "@/lib/docs/arc-registry"
import { beuiComponents } from "@/lib/docs/beui-registry"
import type messages from "@/messages/en.json"

export type DemoEntry = {
  /** File name in components/demos. */
  name: string
  title: string
  description?: string
}

export const componentCategories = [
  "Inputs",
  "Display",
  "Navigation",
  "Overlays",
  "Utility",
] as const

export type ComponentCategory = (typeof componentCategories)[number]

/**
 * A badge on the page's row in the sidebar. Set by hand and removed once it's
 * no longer news.
 */
export type DocStatus = "new" | "updated"

/** One part's props, shown in the API reference. */
export type ComponentApi = {
  /** The part, such as "SidebarMenuButton" or "useSidebar()". */
  name: string
  description?: string
  props: [prop: string, type: string, defaultValue: string, description: string][]
}

export type ComponentEntry = {
  slug: string
  /** The file in components/ui, when it isn't called what the page is. */
  file?: string
  title: string
  /** Shown in the sidebar, search results and breadcrumb. */
  icon: IconComponent
  description: string
  category: ComponentCategory
  notes?: string[]
  demos: DemoEntry[]
  /** How the parts nest, as a text tree. */
  anatomy?: string
  api?: ComponentApi[]
  status?: DocStatus
}

/** Its name and description are in messages/*.json, under `pages`. */
export type FoundationEntry = {
  slug: "colors" | "typography" | "icons" | "radius-and-shadows" | "motion" | "sound"
  icon: IconComponent
  status?: DocStatus
}

export const foundations: FoundationEntry[] = [
  { slug: "colors", icon: PaletteIcon },
  { slug: "typography", icon: TextFormatIcon },
  { slug: "icons", icon: SparklesIcon },
  { slug: "radius-and-shadows", icon: LayersIcon },
  { slug: "motion", icon: PlayCircleIcon },
  { slug: "sound", icon: VolumeLoudIcon },
]

export const components: ComponentEntry[] = [
  // Inputs
  {
    slug: "button",
    title: "Button",
    icon: CursorSquareIcon,
    category: "Inputs",
    description:
      "Actions in four sizes and six variants. The accent color is reserved for the primary action on a surface.",
    notes: [
      "The default height is 38px (`h-9.5`). Use `size=\"lg\"` (42px) for prominent calls to action.",
      "`outline` is the quiet bordered style used for select-like triggers.",
      "Mark icons with `data-icon=\"inline-start\"` or `data-icon=\"inline-end\"` so the padding tightens around them.",
    ],
    demos: [
      { name: "button-variants", title: "Variants" },
      { name: "button-sizes", title: "Sizes" },
      { name: "button-icons", title: "With icons" },
    ],
  },
  {
    slug: "input",
    title: "Input",
    icon: TextFieldIcon,
    category: "Inputs",
    description:
      "Single-line text field with a hairline border that takes the accent color on focus.",
    notes: [
      "38px tall. On focus the border takes the accent color; no ring is added.",
      "Wrap it in `Field` for a label, description and error message.",
    ],
    demos: [
      { name: "input-demo", title: "States" },
      { name: "input-field", title: "With label" },
    ],
  },
  {
    slug: "input-group",
    title: "Input Group",
    icon: TextFieldFocusIcon,
    category: "Inputs",
    description:
      "Inputs with leading icons, trailing badges, keyboard hints or inline buttons.",
    notes: [
      "Addons inherit the icon gray. Place `InputGroupAddon` after the input; `align` positions it.",
    ],
    demos: [
      { name: "input-group-search", title: "Search with badge" },
      { name: "input-group-addons", title: "Addons" },
    ],
  },
  {
    slug: "textarea",
    title: "Textarea",
    icon: TextAlignLeftIcon,
    category: "Inputs",
    description: "Multi-line text that grows with its content.",
    demos: [{ name: "textarea-demo", title: "Textarea" }],
  },
  {
    slug: "field",
    title: "Field",
    icon: ChecklistMinimalisticIcon,
    category: "Inputs",
    description:
      "Labels, descriptions and layout for form controls, including settings rows.",
    notes: [
      "`orientation=\"horizontal\"` lays out a settings row: label and description on the left, control on the right.",
      "`FieldLegend` inside a `FieldSet` renders the 16px section heading over a divider.",
    ],
    demos: [
      { name: "field-settings", title: "Settings section" },
      { name: "field-form", title: "Form" },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    icon: CheckSquareIcon,
    category: "Inputs",
    description: "An 18px box that fills with the accent color when checked.",
    demos: [{ name: "checkbox-demo", title: "Checkbox" }],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    icon: CircleDotIcon,
    category: "Inputs",
    description: "Pick exactly one option from a short list.",
    demos: [{ name: "radio-group-demo", title: "Radio group" }],
  },
  {
    slug: "switch",
    title: "Switch",
    icon: ToggleRightIcon,
    category: "Inputs",
    description: "A 42×24px on/off toggle that takes the accent color when on.",
    demos: [{ name: "switch-demo", title: "Switch" }],
  },
  {
    slug: "select",
    title: "Select",
    icon: ChevronsUpDownIcon,
    category: "Inputs",
    description:
      "Choose one value from a menu. The trigger uses the outline button style.",
    demos: [{ name: "select-demo", title: "Select" }],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    icon: CalendarDateIcon,
    category: "Inputs",
    description:
      "Pick a day, a month or a year, or type it. The month and the year on top open all of them at once, so a date long ago is a few presses away.",
    demos: [
      {
        name: "date-picker-demo",
        title: "Example",
        description: "Press the month or the year to jump to another one, or type a date over the one that's there.",
      },
      {
        name: "date-picker-inline",
        title: "Always open",
        description: "`DateCalendar` on its own, where the date is what the page is about.",
      },
      {
        name: "date-picker-birthday",
        title: "Year, month, then day",
        description: "`startWith=\"year\"` for a birthday: it goes on by itself after each one.",
      },
      {
        name: "date-picker-precision",
        title: "Only a month, or only a year",
        description: "`precision` stops at the month or the year.",
      },
      {
        name: "date-picker-thai",
        title: "In Thai",
        description: "Set `locale` to \"th-TH\" for Thai months and Buddhist years. Years typed the other way, such as 1990, are read too.",
      },
    ],
    anatomy: `DatePicker
├─ the field        type here, or press to open
└─ DateCalendar     also on its own in a page
   ├─ month, year   each opens all of them
   ├─ days, months or years
   └─ today, and how to type a date`,
    api: [
      {
        name: "DatePicker",
        description: "The field and its calendar. The field also takes the props of an `Input`, such as `id` for a `FieldLabel`.",
        props: [
          ["value", "Date", "", "The picked date. A month is its first day, a year is January 1."],
          ["onValueChange", "(value: Date | undefined) => void", "", "Called with undefined when the field is emptied, or holds something that isn't a date."],
          ["precision", "\"day\" | \"month\" | \"year\"", "\"day\"", "What gets picked."],
          ["startWith", "\"day\" | \"month\" | \"year\"", "precision", "What it opens with while it's empty."],
          ["min", "Date", "", "The first day that can be picked."],
          ["max", "Date", "", "The last day that can be picked."],
          ["unavailable", "(date: Date) => boolean", "", "Return true for a day that can't be picked, such as a holiday."],
          ["locale", "string", "\"en-US\"", "The language and the count of years. The words of the picker itself come in English and Thai."],
          ["format", "Intl.DateTimeFormatOptions", "{ day: \"numeric\", month: \"short\", year: \"numeric\" }", "How the date is written in the field."],
          ["weekStartsOn", "0 | 1", "0", "Sunday or Monday."],
          ["name", "string", "", "Sends the date with a form as 2026-10-14, 2026-10 or 2026."],
          ["required", "boolean", "", "Takes away the cross that empties the field."],
          ["today", "Date", "", "For a day that isn't the real one, in a demo or a test."],
          ["labels", "Partial<DatePickerLabels>", "", "The words of the picker, for other languages."],
        ],
      },
      {
        name: "DateCalendar",
        description: "The calendar without the field. It takes the same props, except `format`, `name` and `required`.",
        props: [
          ["hint", "ReactNode", "", "At the bottom, beside Today."],
        ],
      },
    ],
    notes: [
      "For a start and an end picked together, use `date-range-picker`.",
      "For times, use `time-picker`, next to this one for a date and a time.",
      "To show what happens on each day, use `calendar`.",
    ],
  },
  {
    slug: "filter-menu",
    title: "Filter Menu",
    icon: FilterIcon,
    category: "Inputs",
    description:
      "One button for each thing to filter a list by. Once something is ticked, the button says what it does and gets a cross to take it off.",
    demos: [
      {
        name: "filter-menu-demo",
        title: "Example",
        description: "Tick a few in a row: the menu stays open until you're done.",
      },
      {
        name: "filter-menu-counts",
        title: "With counts",
        description: "How many each one would leave, before you tick it.",
      },
    ],
    anatomy: `a row of filters
├─ FilterMenu       label, icon, options, value
└─ FilterToggle     on or off, with a count`,
    api: [
      {
        name: "FilterMenu",
        description: "The button and its menu. The menu also takes the props of a `DropdownMenuContent`, such as `align`.",
        props: [
          ["label", "string", "", "What it filters by: \"Status\"."],
          ["options", "{ value: string; label: string; note?: string; about?: string; icon?: ReactNode; count?: number; group?: string }[]", "", "What can be ticked. `note` is a word or two after the label, `about` a line under one that needs explaining. With a `count` of 0 the words turn gray; it can still be ticked. Options with the same `group` go under one heading, once there are two."],
          ["heading", "string", "", "At the top of the menu, for what the label leaves open: \"Month it was updated\"."],
          ["value", "string[]", "", "The ticked ones. None ticked means everything shows."],
          ["onValueChange", "(value: string[]) => void", "", "Called for each tick, and with an empty list by the cross."],
          ["icon", "ReactNode", "", "Before the label while nothing is ticked."],
          ["some", "(count: number) => string", "(count) => `${count} selected`", "Said in place of the names when more than two are ticked."],
          ["clearLabel", "string", "\"Clear \" + label", "What takes it off again: the last row of the menu, and what a screen reader calls the cross."],
        ],
      },
      {
        name: "FilterToggle",
        description: "A filter that's only on or off. It takes the props of a `Button`.",
        props: [
          ["pressed", "boolean", "", "Whether it's on."],
          ["onPressedChange", "(pressed: boolean) => void", "", "Called when it's pressed."],
          ["count", "number", "", "How many it would leave, after the words."],
        ],
      },
    ],
    notes: [
      "To pick one of a few views, such as \"Mine\" and \"Everyone's\", use `tabs` or `segmented-control`.",
      "For one value in a form, use `select`.",
      "Put the filters that are used most first, and at most four in a row.",
      "Give the options the marks they have in the list, such as a status's dot or a person's picture, so they're found by eye.",
    ],
  },
  {
    slug: "label",
    title: "Label",
    icon: TagIcon,
    category: "Inputs",
    description: "An accessible label for a form control.",
    demos: [{ name: "label-demo", title: "Label" }],
  },
  // Display
  {
    slug: "badge",
    title: "Badge",
    icon: VerifiedCheckIcon,
    category: "Display",
    description:
      "Small status chips such as Beta, New and Live, plus the nine tag colors.",
    notes: [
      "Use `BadgeDot` for a status dot; the `success` variant colors it green.",
      "Use `BadgeCount` for how many there are, after the name in a tab or a button.",
    ],
    demos: [
      { name: "badge-status", title: "Status" },
      { name: "badge-tags", title: "Tag colors" },
    ],
  },
  {
    slug: "kbd",
    title: "Kbd",
    icon: KeyboardIcon,
    category: "Display",
    description:
      "Keycaps for keyboard shortcuts, on their own or inside tooltips, inputs and buttons.",
    notes: [
      "Write a shortcut once with `KbdGroup keys`: `keys={[\"mod\", \"K\"]}` shows ⌘ K on a Mac and Ctrl K elsewhere. `ctrl`, `alt` and `shift` use the Mac symbols on a Mac; other keys show as written. The page first renders the Ctrl version, so a Mac switches right after it loads.",
      "Every key gets its own keycap; don't join keys with + in one `Kbd`.",
      "Inside a tooltip the keycap inverts, and on a primary or destructive button it turns translucent.",
    ],
    demos: [{ name: "kbd-demo", title: "Kbd" }],
  },
  {
    slug: "avatar",
    title: "Avatar",
    icon: UserCircleIcon,
    category: "Display",
    description:
      "Round for people, square for workspaces. Children inherit the root radius.",
    demos: [{ name: "avatar-demo", title: "Avatar" }],
  },
  {
    slug: "icon-tile",
    title: "Icon Tile",
    icon: StickerSmileSquareIcon,
    category: "Display",
    description:
      "An icon on a soft square of color, to tell kinds of things apart in a menu, a list or a dialog.",
    notes: [
      "Give each kind of thing one icon and one tone, and keep them wherever it turns up: in the menu that starts it, in the dialog that opens, and in the list it ends up in.",
      "It's decoration, and screen readers skip it. Always write what it stands for beside it.",
      "It works for a few kinds to pick from. When every row is the same kind, use a plain icon, or an `avatar` for people.",
      "Before the title in a `DialogHeader` or a `SheetHeader`, it stands beside the title and the line under it.",
    ],
    demos: [
      { name: "icon-tile-demo", title: "Kinds of things" },
      {
        name: "icon-tile-tones",
        title: "Tones",
        description: "The nine tag colors. Keep red for what's risky or can't be undone.",
      },
      {
        name: "icon-tile-sizes",
        title: "Sizes",
        description: "28, 36 and 40px. The icon inside follows by itself.",
      },
    ],
    api: [
      {
        name: "IconTile",
        description: "A `<span>` with one icon in it.",
        props: [
          [
            "tone",
            '"gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red"',
            '"gray"',
            "Its color. The icon gets the darker shade of the same one.",
          ],
          ["size", '"sm" | "default" | "lg"', '"default"', "28, 36 or 40px square, with a 16, 18 or 20px icon."],
        ],
      },
    ],
  },
  {
    slug: "card",
    title: "Card",
    icon: RectangleIcon,
    category: "Display",
    description: "Bordered containers with 20px corners, 16px padding and no shadow.",
    demos: [
      { name: "card-stats", title: "Stat cards" },
      { name: "card-demo", title: "Composition" },
    ],
  },
  {
    slug: "table",
    title: "Table",
    icon: TableIcon,
    category: "Display",
    description: "Muted 12px headers and hairline row dividers.",
    demos: [{ name: "table-domains", title: "Table" }],
  },
  {
    slug: "data-table",
    title: "Data Table",
    icon: TablePropertiesIcon,
    category: "Display",
    description:
      "A table to sort, tick and open rows in, built on Table. What's sorted, ticked and hidden belongs to the page, so it can go in the address or be remembered.",
    demos: [
      {
        name: "data-table-demo",
        title: "Example",
        description: "Press a heading to sort by it, and a row to open it.",
      },
      {
        name: "data-table-select",
        title: "Tick rows, then act",
        description: "The bar takes the toolbar's place while something is ticked, so nothing moves.",
      },
      {
        name: "data-table-filters",
        title: "With search and filters",
        description: "Filter the rows before you pass them in. `empty` says what to do when none are left.",
      },
    ],
    anatomy: `the page
├─ a toolbar            search, FilterMenu, DataTableColumns
│  └─ DataTableSelection   takes its place while rows are ticked
├─ DataTable            columns, rows, sort, selected
└─ DataTableFooter      how many rows
   └─ DataTablePages       the way through a long list`,
    api: [
      {
        name: "DataTable",
        description: "The table. It holds no state of its own.",
        props: [
          ["columns", "DataTableColumn<Row>[]", "", "The columns, from left to right."],
          ["rows", "Row[]", "", "Your own objects. The table sorts them; you filter them."],
          ["rowKey", "(row: Row) => string", "", "What tells one row from another, such as its number."],
          ["label", "string", "", "What the table is of, for screen readers."],
          ["sort", "{ column: string; descending: boolean }", "", "What it's sorted by now."],
          ["onSortChange", "(sort: DataTableSort) => void", "", "Makes the headings pressable."],
          ["selected", "string[]", "[]", "The keys of the ticked rows."],
          ["onSelectedChange", "(selected: string[]) => void", "", "Gives every row a checkbox, and the header one for all of them."],
          ["onOpen", "(row: Row) => void", "", "Called when a row is pressed anywhere."],
          ["current", "string", "", "The key of the row that's open beside the table. It's scrolled into view."],
          ["group", "{ of: (row: Row) => string; heading: (key: string, rows: Row[]) => ReactNode }", "", "Puts the rows under a heading for each part they're in. The parts come in the order of `rows`, and only the rows inside them are sorted."],
          ["nest", "(row: Row) => DataTableNest | undefined", "", "Where a row is when some are part of others, from `nestRows`. The table then leaves the order alone."],
          ["onNestChange", "(row: Row, open: boolean) => void", "", "Gives each row with others under it an arrow that folds them away."],
          ["hidden", "string[]", "[]", "The ids of the columns that are switched off."],
          ["empty", "ReactNode", "", "Shown under the header when there are no rows."],
          ["sticky", "boolean", "false", "Keeps the header in view. Give the table a height, or `flex-1` in a column."],
          ["locale", "string", "", "The language of the words it sorts, such as \"th\"."],
          ["labels", "{ all?: string; row?: (row: Row) => string; nest?: (row: Row) => string }", "", "What the checkboxes and the arrows are called. English words when left out."],
        ],
      },
      {
        name: "DataTableColumn",
        description: "One column, as an object in `columns`.",
        props: [
          ["id", "string", "", "Its name in `sort` and `hidden`."],
          ["header", "string", "", "The heading, also in the list of columns."],
          ["cell", "(row: Row) => ReactNode", "", "What a cell shows."],
          ["sort", "(row: Row) => string | number | null", "", "What it sorts by. Without it the heading is plain text. Rows without a value stay at the end."],
          ["first", "\"ascending\" | \"descending\"", "\"ascending\"", "Which way the first press goes. `descending` for dates and amounts."],
          ["align", "\"start\" | \"end\"", "\"start\"", "`end` for numbers; their digits line up."],
          ["opens", "boolean", "false", "The cell that names the row. With `onOpen` it holds the row's button."],
          ["fixed", "boolean", "false", "Always there: it can't be switched off."],
          ["icon", "ReactNode", "", "Beside its name in the list of columns."],
        ],
      },
      {
        name: "DataTableColumns",
        description: "A button with a switch for each column. It takes the props of a `Button`.",
        props: [
          ["columns", "DataTableColumn<Row>[]", "", "The same columns as the table's."],
          ["hidden", "string[]", "", "The ids of the columns that are off."],
          ["onHiddenChange", "(hidden: string[]) => void", "", "Called for each switch."],
          ["reset", "string[]", "", "The columns hidden to start with. Adds a button that goes back to them."],
          ["label", "string", "\"Columns\"", "The words on the button."],
          ["resetLabel", "string", "\"Reset columns\"", "The words on the button that goes back."],
        ],
      },
      {
        name: "DataTableSelection",
        description: "Takes the toolbar's place while rows are ticked. It takes the props of a `div`.",
        props: [
          ["children", "ReactNode", "", "How many are ticked, then a button for each thing to do with them."],
          ["aria-label", "string", "", "What's ticked, for screen readers: \"Ticked invoices\"."],
        ],
      },
      {
        name: "DataTableFooter",
        description: "One quiet line under the table. It takes the props of a `div`.",
        props: [["children", "ReactNode", "", "The first goes on the left, such as how many rows there are, and the last on the right."]],
      },
      {
        name: "DataTablePages",
        description: "The pages of a table too long to show at once. It takes the props of a `nav`.",
        props: [
          ["page", "number", "", "The page that's open, from 1."],
          ["pageCount", "number", "", "How many there are."],
          ["onPageChange", "(page: number) => void", "", "Called by a number or an arrow."],
          ["labels", "{ pages?: string; previous?: string; next?: string; page?: (page: number) => string }", "", "What the buttons are called. English when left out."],
        ],
      },
    ],
    notes: [
      "For a few rows that only need reading, use `table`.",
      "On a phone, show the same rows as a list of cards or two-line rows instead.",
      "To sort rows shown in another way, such as that list, call `sortRows(rows, columns, sort, locale)`.",
      "For rows that are part of others, give `nestRows` the parent of each. While searching, keep the parents of what's found, in `text-muted-foreground`, so people see where it is.",
      "Split it into pages when it's longer than about three screens. Say which rows these are, \"51–100 of 361\", and go back to page 1 when the filters or the order change.",
      "The header's checkbox ticks the page. Offer the rest next to how many are ticked: \"Select all 361\".",
    ],
  },
  {
    slug: "milestone-timeline",
    title: "Milestone Timeline",
    icon: RouteIcon,
    category: "Display",
    description:
      "Milestones along a line: what's done, where things are now, and what comes next. Down the page, across it, or on both sides.",
    demos: [
      {
        name: "milestone-timeline-demo",
        title: "Example",
        description: "`progress` fills the line on the way to the next one, here half.",
      },
      {
        name: "milestone-timeline-horizontal",
        title: "Across the page",
        description: "`orientation=\"horizontal\"`. In a narrow space it turns into a list from top to bottom.",
      },
      {
        name: "milestone-timeline-alternate",
        title: "On both sides",
        description: "`align=\"alternate\"`. Without a `status` they're plain events, with any icon.",
      },
    ],
    anatomy: `MilestoneTimeline
└─ Milestone            status, icon, time
   ├─ MilestoneTitle
   ├─ MilestoneDescription
   └─ anything else     a button, a card, a list`,
    api: [
      {
        name: "MilestoneTimeline",
        description: "The list and its line. It also takes the props of an `ol`, such as `aria-label`.",
        props: [
          [
            "orientation",
            "\"vertical\" | \"horizontal\"",
            "\"vertical\"",
            "Down or across the page. Across needs 32rem; in less space it goes down.",
          ],
          [
            "align",
            "\"start\" | \"split\" | \"alternate\"",
            "\"start\"",
            "Where the text goes. `start` puts the time over the title, `split` puts the time on the other side of the line, and `alternate` changes sides with each one.",
          ],
          ["size", "\"default\" | \"sm\"", "\"default\"", "`sm` has small dots without icons, for a card."],
          [
            "labels",
            "{ complete?: string; current?: string; upcoming?: string; error?: string }",
            "",
            "What a screen reader says before each title. English words when left out.",
          ],
        ],
      },
      {
        name: "Milestone",
        description: "One milestone. Put a title, a description or anything else inside.",
        props: [
          [
            "status",
            "\"complete\" | \"current\" | \"upcoming\" | \"error\"",
            "",
            "How far it is. Leave it out for something that simply happened; it gets a gray dot.",
          ],
          ["icon", "ReactNode", "", "Shown in place of the check, dot or cross. An `Avatar` works too."],
          ["time", "ReactNode", "", "When it was or will be, in your own words: \"22 Sep\", \"Q3 2026\"."],
          ["dateTime", "string", "", "The same date for machines, such as \"2026-09-22\"."],
          [
            "progress",
            "number",
            "0",
            "How much of the way to the next one is done, from 0 to 1. Only for the one that's `current`.",
          ],
        ],
      },
    ],
    notes: [
      "For a feed of what people did, newest first and grouped by day, use `timeline`.",
      "For the steps of a form or a checkout that people move through, use `stepper`.",
      "In a row, more milestones than fit scroll sideways, by touch or with the arrow keys.",
      "Set `--milestone-time` for the width of the times in `split`, and `--milestone-space` for the space between milestones.",
    ],
  },
  {
    slug: "approval-route",
    title: "Approval Route",
    icon: UserCheckRoundedIcon,
    category: "Display",
    description:
      "The way a request goes from person to person, as one line of faces: who's done, who has it now, and who comes next.",
    demos: [
      {
        name: "approval-route-demo",
        title: "Example",
        description: "On its way, asked about, sent back, and approved by everyone.",
      },
      {
        name: "approval-route-table",
        title: "In a table",
        description: "It's 24px tall, so it fits a cell. The names show on hover.",
      },
      {
        name: "approval-route-timeline",
        title: "With names and reasons",
        description: "`ApprovalSign` puts the same signs on the faces of a `MilestoneTimeline`.",
      },
    ],
    anatomy: `ApprovalRoute           labels
└─ ApprovalStep         state, name
   └─ Avatar            one, or a few when any of them can approve
      └─ ApprovalSign   only where you draw the face yourself`,
    api: [
      {
        name: "ApprovalRoute",
        description: "The line. It also takes the props of an `ol`, such as `aria-label`.",
        props: [
          [
            "labels",
            "Partial<Record<ApprovalState, string>>",
            "",
            "The words before each name, for screen readers and on hover. English when left out.",
          ],
        ],
      },
      {
        name: "ApprovalStep",
        description: "One step. Put an `Avatar` inside, or a few when any one of them can approve.",
        props: [
          [
            "state",
            "\"sent\" | \"approved\" | \"current\" | \"asked\" | \"returned\" | \"rejected\" | \"upcoming\"",
            "",
            "Where it is. `current` gets a ring, `upcoming` is faded after a dashed line, and the others get a sign on the corner.",
          ],
          ["name", "string", "", "Who it is: \"Sara\", or \"Leo or Sara\"."],
        ],
      },
      {
        name: "ApprovalSign",
        description: "The sign on its own, for the corner of an `Avatar` anywhere else.",
        props: [["state", "ApprovalState", "", "The same states. `sent`, `current` and `upcoming` have no sign."]],
      },
    ],
    notes: [
      "Next to it, say in words who has it now: \"With Sara, step 2 of 3\". Faces alone don't tell a new colleague anything.",
      "When people need the times and the reasons, use `milestone-timeline` with `ApprovalSign`.",
    ],
  },
  {
    slug: "alert",
    title: "Alert",
    icon: LightbulbIcon,
    category: "Display",
    description: "White panels for tips, notices and warnings; only the icon carries the color.",
    demos: [{ name: "alert-callouts", title: "Callouts" }],
  },
  {
    slug: "empty",
    title: "Empty",
    icon: BoxIcon,
    category: "Display",
    description: "What to show when there is nothing to show yet.",
    demos: [{ name: "empty-demo", title: "Empty state" }],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    icon: SquareDashedIcon,
    category: "Display",
    description: "Placeholders that pulse while content loads.",
    demos: [{ name: "skeleton-demo", title: "Skeleton" }],
  },
  {
    slug: "spinner",
    title: "Spinner",
    icon: LoaderIcon,
    category: "Display",
    description: "An indeterminate loading indicator.",
    demos: [{ name: "spinner-demo", title: "Spinner" }],
  },
  {
    slug: "separator",
    title: "Separator",
    icon: SeparatorHorizontalIcon,
    category: "Display",
    description: "A hairline divider between groups of content.",
    demos: [{ name: "separator-demo", title: "Separator" }],
  },
  // Navigation
  {
    slug: "sidebar",
    title: "Sidebar",
    icon: PanelLeftIcon,
    category: "Navigation",
    description:
      "A 240px sidebar for a site or an app, with nested pages, sections that fold, and menus; it slides away or shrinks to icons.",
    notes: [
      "This site's own navigation is built with it. Use `collapsible=\"none\"` to embed a static sidebar inside a panel, as most of these demos do.",
      "It has two looks. `site`, as here, is quiet: the active row only darkens. `app` is for a tool people work in all day, like a back office: 32px rows, and the accent for the page that's open.",
      "In the app look, put what everyone uses at the top as rows, then the rest as a `SidebarSection variant=\"row\"` for each kind of work. Leave the ones used less folded.",
      "For what goes with the page rather than leads to another one, put a `side-panel` on the right.",
      "Ctrl+B (⌘B on a Mac) toggles the sidebar. Only one provider on a page should listen: pass `keyboardShortcut={false}` to the others, as the demos that close do.",
      "To keep it open or closed between visits, control it with `open` and `onOpenChange` and save the value. This site saves it in `localStorage` and applies it before the first paint, so the page doesn't shift.",
      "With `peekOnHover`, a closed sidebar shows over the whole page, header included, while the trigger or the screen edge is hovered. It covers the header's trigger, so put a `SidebarTrigger` inside the sidebar to keep it open; this site shows one while peeking.",
      "Below 768px the sidebar is a sheet that slides over the page; `SidebarTrigger` opens it.",
    ],
    demos: [
      { name: "sidebar-demo", title: "Workspace sidebar" },
      {
        name: "sidebar-app",
        title: "For an app",
        description:
          "Sections fold under their headings. Shrink it to icons, and a section opens beside its own.",
      },
      {
        name: "sidebar-tree",
        title: "Page tree",
        description:
          "Pages nest three levels deep. Hover a top-level page for … and +; + adds a page inside it.",
      },
      {
        name: "sidebar-sections",
        title: "Sections that fold",
        description:
          "In Thai: open the sections you need, or search and only the pages that match show.",
      },
      {
        name: "sidebar-menus",
        title: "Workspace and account menus",
        description:
          "Large two-line buttons open each menu; the links at the bottom use the small size.",
      },
      {
        name: "sidebar-skeleton",
        title: "Loading",
        description: "Placeholder rows, with or without an icon, while pages load.",
      },
      {
        name: "sidebar-playground",
        title: "Playground",
        description:
          "Try both looks, each way it collapses, its variants and both sides. In icon mode, hover an icon for its name.",
      },
      {
        name: "sidebar-peek",
        title: "Peek on hover",
        description:
          "Closed, it covers the page while you hover the button or the left edge.",
      },
    ],
    anatomy: `SidebarProvider
├─ Sidebar
│  ├─ SidebarHeader
│  │  └─ SidebarInput
│  ├─ SidebarContent
│  │  └─ SidebarGroup
│  │     ├─ SidebarGroupLabel (or SidebarSection, which folds what's in it)
│  │     ├─ SidebarGroupAction
│  │     └─ SidebarGroupContent
│  │        └─ SidebarMenu
│  │           └─ SidebarMenuItem
│  │              ├─ SidebarMenuButton (or SidebarMenuSkeleton while loading)
│  │              ├─ SidebarMenuAction
│  │              ├─ SidebarMenuBadge
│  │              └─ SidebarMenuSub
│  │                 └─ SidebarMenuSubItem
│  │                    └─ SidebarMenuSubButton
│  ├─ SidebarSeparator
│  ├─ SidebarFooter
│  └─ SidebarRail
└─ SidebarInset
   └─ SidebarTrigger`,
    api: [
      {
        name: "SidebarProvider",
        description:
          "Holds the open state. Wrap the sidebar and the page beside it.",
        props: [
          ["defaultOpen", "boolean", "true", "Whether it starts open, when `open` isn't set."],
          ["open", "boolean", "", "Whether it's open on desktop, to control it."],
          [
            "onOpenChange",
            "(open: boolean) => void",
            "",
            "Called when it opens or closes. Pair it with `open` to keep the state.",
          ],
          [
            "peekOnHover",
            "boolean",
            "false",
            "While closed on desktop, hovering the trigger or the screen edge shows it over the page, full height.",
          ],
          [
            "keyboardShortcut",
            "boolean",
            "true",
            "Ctrl+B (⌘B on a Mac) toggles it. Turn it off on every other provider on the page.",
          ],
          ["--sidebar-width", "CSS length", "15rem", "Set with `style`. The phone sheet is `18rem`."],
          ["--sidebar-width-icon", "CSS length", "3rem", "The width when shrunk to icons. `3.5rem` in the app look."],
        ],
      },
      {
        name: "Sidebar",
        props: [
          [
            "side",
            '"left" | "right"',
            '"left"',
            "The edge it sits on. Put a right sidebar after `SidebarInset`.",
          ],
          [
            "variant",
            '"sidebar" | "floating" | "inset"',
            '"sidebar"',
            "`floating` is a rounded panel with a shadow; `inset` sets the page in a rounded panel beside it.",
          ],
          [
            "collapsible",
            '"offcanvas" | "icon" | "none"',
            '"offcanvas"',
            "How it closes: slides away, shrinks to icons, or never (a static panel).",
          ],
          [
            "look",
            '"site" | "app"',
            '"site"',
            "How its rows look. `site` is quiet, for reading. `app` is for a tool: taller rows in normal weight, and the accent for the page that's open.",
          ],
        ],
      },
      {
        name: "SidebarSection",
        description:
          "A part that folds under its heading. With the sidebar shrunk to icons, its icon stays and opens what's in it to the side.",
        props: [
          [
            "variant",
            '"label" | "row"',
            '"label"',
            "`label` is a small caption over rows of its own. `row` looks like the rows around it, with its icon, for a folder of pages.",
          ],
          ["title", "string", "", "The heading, and its name beside the icon."],
          [
            "icon",
            "ReactNode",
            "",
            "Before the heading of a `row`. Shrunk to icons, it's all that's left of either.",
          ],
          ["action", "ReactNode", "", "At the end of the heading: a `SidebarGroupAction`, such as + to add to it."],
          [
            "isActive",
            "boolean",
            "false",
            "The page that's open is in it. The heading says so while its rows are out of sight.",
          ],
          ["defaultOpen", "boolean", "true", "Whether it starts unfolded, when `open` isn't set."],
          ["open", "boolean", "", "Whether it's unfolded, to control it."],
          [
            "onOpenChange",
            "(open: boolean) => void",
            "",
            "Called when it folds or unfolds, so you can remember it.",
          ],
        ],
      },
      {
        name: "SidebarMenuButton",
        props: [
          ["asChild", "boolean", "false", "Renders its child, such as a link, instead of a button."],
          ["isActive", "boolean", "false", "Marks the current page: a tinted row with darker text and icon, or the accent in the app look."],
          ["variant", '"default" | "outline"', '"default"', "`outline` adds a border."],
          [
            "size",
            '"default" | "sm" | "lg"',
            '"default"',
            "30px, or 32px in the app look; 28px with 12px text; or 48px, for two lines.",
          ],
          [
            "tooltip",
            "string | TooltipContent props",
            "",
            "Shown on hover while the sidebar is shrunk to icons.",
          ],
        ],
      },
      {
        name: "SidebarMenuAction",
        description: "A 20px button on the right of a row, such as … or +.",
        props: [
          ["asChild", "boolean", "false", "Renders its child instead of a button."],
          [
            "showOnHover",
            "boolean",
            "false",
            "Hidden until its row is hovered or focused, or its menu is open. Always shown below 768px.",
          ],
        ],
      },
      {
        name: "SidebarMenuSubButton",
        props: [
          ["asChild", "boolean", "false", "Renders its child instead of a link."],
          ["size", '"sm" | "md"', '"md"', "13px text, or 12px with `sm`."],
          ["isActive", "boolean", "false", "Marks the current page."],
        ],
      },
      {
        name: "SidebarMenuSkeleton",
        props: [
          [
            "showIcon",
            "boolean",
            "false",
            "Adds an icon placeholder. Text widths vary between 50% and 90%.",
          ],
        ],
      },
      {
        name: "useSidebar()",
        description: "Reads the state of the nearest `SidebarProvider`.",
        props: [
          ["state", '"expanded" | "collapsed"', "", "Also set as `data-state` on the sidebar."],
          ["open", "boolean", "", "Open on desktop."],
          ["setOpen", "(open: boolean) => void", "", "Opens or closes it on desktop."],
          ["openMobile", "boolean", "", "The phone sheet is open."],
          ["setOpenMobile", "(open: boolean) => void", "", "Opens or closes the phone sheet."],
          ["isMobile", "boolean", "", "The screen is narrower than 768px, so it's a sheet."],
          [
            "toggleSidebar",
            "() => void",
            "",
            "Toggles the sheet on phones and the sidebar elsewhere.",
          ],
          ["peekOnHover", "boolean", "", "The provider's `peekOnHover`."],
          ["peek", "boolean", "", "Closed, but showing over the page."],
          [
            "showPeek",
            "() => void",
            "",
            "Starts a peek; only while closed, with `peekOnHover`.",
          ],
          [
            "hidePeek",
            "() => void",
            "",
            "Ends the peek after 250ms, so the pointer can cross a gap.",
          ],
        ],
      },
    ],
  },
  {
    slug: "side-panel",
    title: "Side Panel",
    icon: PanelTextRightIcon,
    category: "Navigation",
    description:
      "A panel on the right for what goes with the page: details, comments, history. It docks beside the page, or opens over it when there's no room.",
    notes: [
      "Use it for what people look at while they work on the page: details of the row they picked, who a request goes through, comments and files, a summary of what they chose, a calendar, or help.",
      "It can be closed, and on a phone it's out of sight, so never put the only way to do something in it. The main menu belongs in `sidebar`, and a long form on a page of its own.",
      "Put the trigger last in the page's header, in the same place on every page. Ctrl+I (⌘I on a Mac) does the same; pass `keyboardShortcut={false}` to every provider but one on a page.",
      "There's no breakpoint to set. It's beside the page while the page keeps `pageMinWidth`, and otherwise opens over it: from the right, or from the bottom on a phone.",
      "Give it the same `variant` as the `sidebar` on the other side: a line between them and the page, or cards on the gray. With lines, make the page's header 56px with a line under it, and one line runs across all of them.",
      "To remember it between visits, control `open` and `width` and save them. When what's in it depends on what's picked, control `sheetOpen` as well, so it opens with the pick on every screen.",
      "For a quick look at one thing with nothing beside the page, use `sheet`. To let people split a page in two themselves, use `resizable-panels`.",
    ],
    demos: [
      {
        name: "side-panel-demo",
        title: "Details of a row",
        description: "Pick an order to see it beside the list. Drag the line between them to make it wider.",
      },
      {
        name: "side-panel-tabs",
        title: "With tabs",
        description: "Comments and history share the panel, one at a time.",
      },
      {
        name: "side-panel-over",
        title: "Without the room",
        description: "This page asks for more than there is, so the panel opens over it. A button of the page's own opens it.",
      },
    ],
    anatomy: `SidePanelProvider
├─ the page                 SidebarInset, or a column that fills the rest
│  └─ SidePanelTrigger      last in its header
└─ SidePanel                right after the page
   ├─ SidePanelHeader
   │  └─ SidePanelTitle     or Tabs
   ├─ SidePanelContent      what scrolls
   │  └─ SidePanelSection   title, note, action; can fold
   └─ SidePanelFooter       what to do with it`,
    api: [
      {
        name: "SidePanelProvider",
        description:
          "Holds the state. It goes around the page and the panel and adds no element of its own, so both stay in the row they were in.",
        props: [
          [
            "defaultOpen",
            "boolean",
            "true",
            "Whether it starts open beside the page, when `open` isn't set. Over the page it always starts closed.",
          ],
          ["open", "boolean", "", "Whether it's open beside the page, to control it."],
          ["onOpenChange", "(open: boolean) => void", "", "Called when it opens or closes beside the page."],
          [
            "sheetOpen",
            "boolean",
            "",
            "Whether it's open over the page. It looks after itself; control it when the panel shows what's picked.",
          ],
          ["onSheetOpenChange", "(open: boolean) => void", "", "Called when it opens or closes over the page."],
          ["defaultWidth", "number", "344", "How wide it starts, in px. A double click on its edge goes back to it."],
          ["width", "number", "", "Its width in px, to control it."],
          ["onWidthChange", "(width: number) => void", "", "Called once it has been resized, not on every move."],
          ["minWidth", "number", "300", "The narrowest it can be, in px."],
          ["maxWidth", "number", "560", "The widest it can be, in px, if the page has the room."],
          [
            "pageMinWidth",
            "number",
            "560",
            "The least the page keeps, in px. With less than this beside the panel, it opens over the page.",
          ],
          ["keyboardShortcut", "boolean", "true", "Ctrl+I (⌘I on a Mac) toggles it."],
        ],
      },
      {
        name: "SidePanel",
        props: [
          [
            "variant",
            '"sidebar" | "inset"',
            '"sidebar"',
            "`sidebar` keeps to the window's edge, with a line beside the page. `inset` is a card on the gray, for beside an inset page.",
          ],
          ["label", "string", "", "What it holds, for screen readers."],
          ["closeLabel", "string", "\"Close\"", "The close button's name. It shows when the panel is over the page."],
          ["resizeLabel", "string", "\"Resize panel\"", "The name of the edge you drag."],
        ],
      },
      {
        name: "SidePanelTrigger",
        description: "The button that opens and closes it. It takes the props of a `Button`.",
        props: [
          [
            "label",
            "string",
            "\"Toggle side panel\"",
            "Name it after what's in the panel: \"Order details\". It can also say what a press will do: \"Open order details\".",
          ],
        ],
      },
      {
        name: "SidePanelSection",
        description: "A part of the panel, with a line between it and the one before.",
        props: [
          ["title", "ReactNode", "", "Its heading."],
          ["note", "ReactNode", "", "After the title, quieter: a count."],
          ["action", "ReactNode", "", "At the other end of the heading: a small button."],
          ["foldable", "boolean", "false", "Its heading folds it away."],
          ["defaultOpen", "boolean", "true", "Whether a foldable one starts unfolded."],
        ],
      },
      {
        name: "useSidePanel()",
        description: "Reads the state of the nearest `SidePanelProvider`, to open the panel from anything on the page.",
        props: [
          ["open", "boolean", "", "It shows now, beside the page or over it."],
          ["setOpen", "(open: boolean) => void", "", "Opens or closes it."],
          ["toggleSidePanel", "() => void", "", "Opens it when it's closed, and the other way around."],
          ["docked", "boolean", "", "There's room for it beside the page."],
        ],
      },
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    icon: RoutingIcon,
    category: "Navigation",
    description: "The page path, with chevrons between the crumbs.",
    demos: [{ name: "breadcrumb-demo", title: "Breadcrumb" }],
  },
  {
    slug: "tabs",
    title: "Tabs",
    icon: Folder2Icon,
    category: "Navigation",
    description: "Switch between views, as a segmented control or an underlined row.",
    demos: [
      { name: "tabs-demo", title: "Segmented" },
      { name: "tabs-line", title: "Line" },
    ],
  },
  // Overlays
  {
    slug: "dialog",
    title: "Dialog",
    icon: Pip2Icon,
    category: "Overlays",
    description:
      "A modal window over a dimmed page, with 24px corners and a soft shadow.",
    demos: [{ name: "dialog-demo", title: "Dialog" }],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    icon: DangerTriangleIcon,
    category: "Overlays",
    description: "Confirm destructive or irreversible actions.",
    demos: [{ name: "alert-dialog-demo", title: "Confirmation" }],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    icon: ListDownIcon,
    category: "Overlays",
    description: "Menus of actions and options, with one highlight that glides between the rows.",
    demos: [
      { name: "dropdown-menu-demo", title: "Actions" },
      { name: "dropdown-menu-options", title: "Options" },
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    icon: ChatSquareIcon,
    category: "Overlays",
    description: "Rich floating content anchored to a trigger.",
    demos: [{ name: "popover-demo", title: "Popover" }],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    icon: ChatRoundDotsIcon,
    category: "Overlays",
    description: "Dark hints for icon buttons, with optional shortcuts.",
    demos: [{ name: "tooltip-demo", title: "Tooltip" }],
  },
  {
    slug: "command",
    title: "Command",
    icon: CommandIcon,
    category: "Overlays",
    description: "Search and quick actions, inline or as a Ctrl+K dialog.",
    demos: [
      { name: "command-demo", title: "Inline" },
      { name: "command-dialog", title: "Dialog" },
    ],
  },
  {
    slug: "sheet",
    title: "Sheet",
    icon: PanelRightIcon,
    category: "Overlays",
    description: "A panel that slides in from the edge of the screen.",
    demos: [{ name: "sheet-demo", title: "Side peek" }],
  },
  {
    slug: "sonner",
    file: "toast",
    title: "Toast",
    icon: BellIcon,
    category: "Overlays",
    description: "Says what just happened without getting in the way, and lets people undo it.",
    demos: [{ name: "sonner-demo", title: "Toast" }],
    api: [
      {
        name: "toast()",
        description: "Shows one from anywhere and gives back its id. Also `toast.success`, `.info`, `.warning`, `.error` and `.loading`, which only differ in the icon and how long they stay.",
        props: [
          ["title", "string", "", "The first argument: what happened, in a few words."],
          ["id", "string", "", "The same id again changes that toast in place instead of adding one."],
          ["description", "string", "", "A line under the title."],
          ["action", "{ label: string; onClick: () => void }", "", "One button. The toast closes after it, unless it puts something else in the same toast."],
          ["duration", "number", "5000", "How long it stays, in ms. Warnings and errors stay 8000, loading stays until it changes. `Infinity` keeps it until it's closed."],
          ["toasterId", "string", "", "Which `Toaster` shows it, on a page with more than one."],
          ["onClose", "() => void", "", "Called once it's gone, by itself or closed."],
        ],
      },
      {
        name: "toast.undo()",
        description: "What was just done, with a countdown to undo it. It takes `id`, `description` and `toasterId` as well.",
        props: [
          ["seconds", "number", "6", "How long there is to undo it."],
          ["onUndo", "() => void", "", "Puts everything back. The toast then says so and leaves."],
          ["onDone", "() => void", "", "It's final: the time ran out, or the toast was closed. Never called after `onUndo`. A good moment to tell the server."],
          ["label", "string", "\"Undo\"", "What the button says."],
          ["undone", "string", "\"Undone\"", "What the toast says after it."],
          ["shortcut", "boolean", "false", "Ctrl+Z, or ⌘Z on a Mac, undoes it too, except in a text field. The button shows the keys."],
        ],
      },
      {
        name: "toast.promise()",
        description: "Loading until the promise settles, then a success or an error in the same toast.",
        props: [
          ["promise", "Promise<T> | (() => Promise<T>)", "", "The first argument."],
          ["loading", "string", "", "What it says meanwhile."],
          ["success", "string | ((value: T) => string)", "", "What it says when it worked."],
          ["error", "string | ((error: unknown) => string)", "", "What it says when it didn't."],
        ],
      },
      {
        name: "toast.dismiss()",
        props: [["id", "string", "", "The one to close. Without it, all of them."]],
      },
      {
        name: "Toaster",
        description: "Where they show. Render it once, in the layout.",
        props: [
          ["position", "\"bottom-right\" | \"bottom-center\" | \"bottom-left\"", "\"bottom-right\"", "On a phone they're always in the middle."],
          ["offset", "number | string", "24px", "How far it is from the bottom."],
          ["id", "string", "", "For a second one on the page. It shows the toasts with this `toasterId`."],
          ["contained", "boolean", "false", "Keeps it inside the nearest positioned parent, for a preview."],
          ["label", "string", "\"Notifications\"", "The name of the region."],
          ["labels", "Partial<ToastLabels>", "", "The words a screen reader says, for other languages."],
        ],
      },
    ],
  },
  // Utility
  {
    slug: "scroll-area",
    title: "Scroll Area",
    icon: MouseIcon,
    category: "Utility",
    description: "Scrollable regions with a slim gray scrollbar and edges that fade.",
    demos: [{ name: "scroll-area-demo", title: "Scroll area" }],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    icon: AltArrowRightIcon,
    category: "Utility",
    description: "Show and hide content, like a toggle list.",
    demos: [{ name: "collapsible-demo", title: "Toggle list" }],
  },
]

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug)
}

export function getComponentsByCategory(category: ComponentCategory) {
  return components.filter((component) => component.category === category)
}

/**
 * The pages with a name of their own in every language (messages/*.json, under
 * `pages`). A component goes by its own name everywhere.
 */
export type NamedPage = keyof typeof messages.pages

/** A page in the navigation; usePageName() names it in the reader's language. */
export type NavLink = { icon: IconComponent; status?: DocStatus } & (
  | { href: NamedPage; title?: undefined }
  | { href: string; title: string }
)

export type DocLink = NavLink & {
  section: "getting-started" | "foundations" | "components" | "blocks"
}

export const gettingStarted: NavLink[] = [
  { href: "/", icon: HomeIcon },
  { href: "/components", icon: WidgetIcon },
  { href: "/theme", icon: PaintBrushIcon },
  { href: "/changelog", icon: HistoryIcon },
]

export const docLinks: DocLink[] = [
  ...gettingStarted.map((link) => ({ ...link, section: "getting-started" as const })),
  ...foundations.map(({ slug, icon }) => ({
    href: `/foundations/${slug}` as const,
    icon,
    section: "foundations" as const,
  })),
  ...[...components, ...arcComponents, ...beuiComponents].map(({ slug, title, icon }) => ({
    href: `/components/${slug}`,
    title,
    icon,
    section: "components" as const,
  })),
  ...arcBlocks.map(({ slug, title, icon }) => ({
    href: `/components/${slug}`,
    title,
    icon,
    section: "blocks" as const,
  })),
]
