// The examples each page shows after its first ones: sizes, states and other
// uses. Only the page reads them, so the menus and search stay light. The
// name is a file in components/demos.

import type { DemoEntry } from "@/lib/docs/registry"

export const examples: Record<string, DemoEntry[]> = {
  button: [
    { name: "button-states", title: "States", description: "Loading, disabled and full width." },
    {
      name: "button-pill",
      title: "Icon only",
      description: "Four sizes, square or round. Each one needs an `aria-label`.",
    },
    {
      name: "button-shortcut",
      title: "With a shortcut",
      description: "The keys read ⌘ on a Mac and Ctrl elsewhere.",
    },
    {
      name: "button-link",
      title: "As a link",
      description: "`asChild` gives a link the button's looks, and it still opens in a new tab.",
    },
    {
      name: "button-toggle",
      title: "On and off",
      description: "`aria-pressed` says if it's on, so the label can stay the same.",
    },
    {
      name: "button-saving",
      title: "Working, then done",
      description: "A fixed width keeps the things beside it from moving.",
    },
    {
      name: "button-count",
      title: "With a count",
      description: "How much is behind it, or only that there's something new.",
    },
    {
      name: "button-row",
      title: "Order in a row",
      description: "The main action comes last. What can't be undone stands apart.",
    },
    {
      name: "button-phone",
      title: "On a phone",
      description: "Full width and stacked, with the main action on top.",
    },
  ],
  input: [
    {
      name: "input-types",
      title: "Types",
      description: "The keyboard and the browser's own picker follow `type`.",
    },
    {
      name: "input-error",
      title: "With an error",
      description: "The message says how to fix it, not only that it's wrong.",
    },
    {
      name: "input-button",
      title: "With a button",
      description: "For a form with a single question.",
    },
    {
      name: "input-check",
      title: "Checked while typing",
      description: "It waits until the typing stops. Try `acme`, which is taken.",
    },
    {
      name: "input-grouped",
      title: "Easy to type, easy to read",
      description: "Plain digits while typing, grouped once you leave the field.",
    },
    {
      name: "input-widths",
      title: "As wide as the answer",
      description: "The width hints at how much to type.",
    },
    {
      name: "input-readonly",
      title: "Read only",
      description:
        "To copy, not to change. Unlike a disabled one it takes the focus and is sent with the form.",
    },
  ],
  "input-group": [
    {
      name: "input-group-textarea",
      title: "With a textarea",
      description: "Addons can sit above or below the text.",
    },
    { name: "input-group-states", title: "States", description: "Loading, invalid and disabled." },
    {
      name: "input-group-clear",
      title: "Clear and shortcut",
      description: "The keycap makes way for a clear button once there's text.",
    },
    {
      name: "input-group-unit",
      title: "With a menu",
      description: "Choose what the number means, right beside it.",
    },
    {
      name: "input-group-copy",
      title: "A link to copy",
      description: "The button says so once it's copied.",
    },
    {
      name: "input-group-range",
      title: "Two in one",
      description: "One border for a pair that belongs together.",
    },
    {
      name: "input-group-message",
      title: "Message with files",
      description: "Files on top, actions below.",
    },
  ],
  textarea: [
    { name: "textarea-states", title: "States", description: "Filled, invalid and disabled." },
    {
      name: "textarea-counter",
      title: "With a counter",
      description: "Counts while you type and warns past the limit.",
    },
    {
      name: "textarea-grow",
      title: "Grows with the text",
      description: "Up to a height, then it scrolls. No script needed.",
    },
    {
      name: "textarea-send",
      title: "Sent from the keyboard",
      description: "Enter starts a new line; with Ctrl or ⌘ it sends.",
    },
    {
      name: "textarea-replies",
      title: "Starts from a reply",
      description: "Pick one that's close, then change the words.",
    },
  ],
  field: [
    {
      name: "field-choice",
      title: "Choice cards",
      description: "Wrap a `Field` in a `FieldLabel` and the whole card is the target.",
    },
    {
      name: "field-validate",
      title: "Checked on submit",
      description: "The first wrong field gets the focus. Each error leaves as soon as you type.",
    },
    { name: "field-address", title: "Address in Thai", description: "Short answers share a row." },
    {
      name: "field-optional",
      title: "Optional answers",
      description: "Mark the few that can be skipped, not the many that can't.",
    },
    {
      name: "field-responsive",
      title: "Beside, then below",
      description:
        '`orientation="responsive"` puts the control under the label when there\'s no room.',
    },
    {
      name: "field-or",
      title: "One way or another",
      description: "A line with a word splits two ways to do the same.",
    },
  ],
  checkbox: [
    {
      name: "checkbox-group",
      title: "Select all",
      description: "The parent shows a dash while only some are checked.",
    },
    {
      name: "checkbox-states",
      title: "States",
      description: "Off, on, mixed, invalid and disabled.",
    },
    {
      name: "checkbox-agree",
      title: "Agree to continue",
      description: "The button waits for the tick.",
    },
    {
      name: "checkbox-limit",
      title: "Up to three",
      description: "The rest turn off once three are picked, and the count says why.",
    },
    {
      name: "checkbox-tasks",
      title: "A list to tick off",
      description: "Done ones stay, so a wrong tick is easy to take back.",
    },
    {
      name: "checkbox-invalid",
      title: "Not ticked yet",
      description: "The error sits by the box, not at the top of the page.",
    },
  ],
  "radio-group": [
    { name: "radio-group-row", title: "In a row", description: "For two or three short options." },
    {
      name: "radio-group-disabled",
      title: "Disabled",
      description: "One option, or the whole group.",
    },
    {
      name: "radio-group-details",
      title: "With descriptions",
      description: "When the names alone don't say enough.",
    },
    {
      name: "radio-group-other",
      title: "More for one answer",
      description: "Picking the last one asks what it was.",
    },
    {
      name: "radio-group-prices",
      title: "With a price",
      description: "One list, one border, and the whole row can be clicked.",
    },
    {
      name: "radio-group-invalid",
      title: "Nothing picked yet",
      description: "No answer is chosen for people when a wrong guess would cost them.",
    },
  ],
  switch: [
    {
      name: "switch-list",
      title: "Settings list",
      description: "One switch a row, saved as soon as it's flipped.",
    },
    {
      name: "switch-states",
      title: "Sizes and states",
      description: "Both sizes, off, on and disabled.",
    },
    {
      name: "switch-saving",
      title: "Saves by itself",
      description:
        "It moves right away, and goes back if saving fails. The second one always fails.",
    },
    {
      name: "switch-group",
      title: "Turns on a group",
      description: "The ones below only count while the first is on.",
    },
    {
      name: "switch-confirm",
      title: "Asks first",
      description: "Turning it off closes the shop, so it asks. Turning it on doesn't.",
    },
  ],
  select: [
    {
      name: "select-groups",
      title: "Groups and icons",
      description: "Labels name each group, and an option can be off.",
    },
    {
      name: "select-states",
      title: "Sizes and states",
      description: "Default, small, invalid and disabled.",
    },
    {
      name: "select-long",
      title: "Long list",
      description: "Scrolls, and jumps to an option as you type.",
    },
    {
      name: "select-linked",
      title: "One sets the other",
      description: "The second waits for the first, and starts over when it changes.",
    },
    {
      name: "select-people",
      title: "People",
      description: "The picture follows the name into the closed field.",
    },
    {
      name: "select-details",
      title: "With descriptions",
      description: "The menu explains; the closed field shows only the name.",
    },
    {
      name: "select-clear",
      title: "Can be cleared",
      description: "For a filter: a cross appears once something is chosen.",
    },
    {
      name: "select-required",
      title: "In a form",
      description: "`name` sends the value with the form, and `required` asks for one.",
    },
  ],
  "filter-menu": [
    {
      name: "filter-menu-list",
      title: "Over a list",
      description: "Say how many are left, so a short list doesn't look like a mistake.",
    },
    {
      name: "filter-menu-thai",
      title: "In Thai",
      description: "`some` and `clearLabel` in your own language.",
    },
  ],
  label: [
    {
      name: "label-fields",
      title: "With other controls",
      description: "Above a text field, or beside a switch.",
    },
    {
      name: "label-required",
      title: "Required",
      description: "The star is for the eyes. `required` tells the browser and screen readers.",
    },
    {
      name: "label-hint",
      title: "With a hint",
      description: "For a word people may not know. Keep what everyone needs under the field.",
    },
    {
      name: "label-hidden",
      title: "Hidden, but there",
      description: "`sr-only` names a field whose place already says what it is.",
    },
  ],
  badge: [
    {
      name: "badge-icons",
      title: "With icons and counts",
      description: "An icon goes before the text; a count can stand alone.",
    },
    { name: "badge-use", title: "In use", description: "Beside a title, in a tab and in a row." },
    {
      name: "badge-removable",
      title: "Can be removed",
      description: "Each one has its own button, with a name of its own.",
    },
    {
      name: "badge-live",
      title: "Happening now",
      description: "A dot that breathes, for the one thing on the page that's live.",
    },
    {
      name: "badge-long",
      title: "Long names",
      description: "Cut off at a width you choose, with the whole name in `title`.",
    },
    {
      name: "badge-more",
      title: "More than fit",
      description: "The first few, then a count that opens the rest.",
    },
    {
      name: "badge-link",
      title: "As a link",
      description: "`asChild` makes the badge the link itself.",
    },
  ],
  kbd: [
    {
      name: "kbd-menu",
      title: "Shortcut list",
      description: "Label on the left, keys on the right.",
    },
    {
      name: "kbd-sentence",
      title: "In a sentence",
      description: "It sits on the line without pushing the lines apart.",
    },
    {
      name: "kbd-sequence",
      title: "One after the other",
      description: "“Then” tells it apart from keys held together.",
    },
    {
      name: "kbd-button",
      title: "On a button and a field",
      description: "On a filled button the keycaps turn see-through by themselves.",
    },
  ],
  avatar: [
    {
      name: "avatar-status",
      title: "With status",
      description: "The badge sits on the corner and scales with the avatar.",
    },
    {
      name: "avatar-person",
      title: "With a name",
      description: "Name and email beside it, for lists and menus.",
    },
    {
      name: "avatar-square",
      title: "Square",
      description: "For companies, shops and workspaces, so they don't read as people.",
    },
    {
      name: "avatar-colors",
      title: "A color per person",
      description: "Worked out from the name, so it's the same everywhere.",
    },
    {
      name: "avatar-change",
      title: "Change the picture",
      description: "The new picture shows right away, before it's uploaded.",
    },
    {
      name: "avatar-people",
      title: "A stack that opens",
      description: "A few faces and a count; press it for the names.",
    },
  ],
  "icon-tile": [
    {
      name: "icon-tile-choices",
      title: "In cards to pick from",
      description: "Each choice has its own, so people find theirs before they've read them all.",
    },
    {
      name: "icon-tile-thai",
      title: "In Thai",
      description: "A menu to start a document from. What isn't open yet says when it will be.",
    },
  ],
  card: [
    {
      name: "card-list",
      title: "List in a card",
      description: "Rows with a divider, and an action in the header.",
    },
    { name: "card-media", title: "With a cover", description: "Any block can lead the card." },
    {
      name: "card-form",
      title: "A form in a card",
      description: "The buttons sit in the footer, after a line.",
    },
    {
      name: "card-link",
      title: "The whole card is a link",
      description: "One link stretched over the card keeps it a single stop for the keyboard.",
    },
    {
      name: "card-order",
      title: "Order summary",
      description: "Lines, what's added, and the total on its own.",
    },
    {
      name: "card-loading",
      title: "Loading",
      description: "The same size as the real one, so the page doesn't jump.",
    },
    {
      name: "card-scroll",
      title: "A long list inside",
      description: "The title and the button stay while the rows move.",
    },
  ],
  table: [
    {
      name: "table-totals",
      title: "Numbers and a total",
      description: "Numbers align right, and the footer sums them.",
    },
    {
      name: "table-states",
      title: "Loading and empty",
      description: "Keep the header, so the page doesn't jump.",
    },
    {
      name: "table-select",
      title: "Pick rows, then act",
      description: "The bar takes the title's place, so nothing moves when it shows up.",
    },
    {
      name: "table-filter",
      title: "Search, filter, pages",
      description: "The count and the pages follow what's found.",
    },
    {
      name: "table-actions",
      title: "A menu for each row",
      description: "The button's name says which row it's for.",
    },
    {
      name: "table-expand",
      title: "Rows that open",
      description: "The details sit in a row of their own, right below.",
    },
    { name: "table-sticky", title: "The header stays", description: "The rows scroll under it." },
    {
      name: "table-edit",
      title: "Edit in the table",
      description: "The fields look like text until you touch them, and the total follows.",
    },
    {
      name: "table-phone",
      title: "On a phone",
      description: "The same rows as a list, instead of columns too narrow to read.",
    },
  ],
  "data-table": [
    {
      name: "data-table-columns",
      title: "Pick the columns",
      description: "The ones that aren't needed every day can start hidden.",
    },
    {
      name: "data-table-pages",
      title: "A page at a time",
      description: "For more rows than a few screens hold. Sort all of them first, then cut the page out.",
    },
    {
      name: "data-table-grouped",
      title: "Rows under headings",
      description: "For a list that falls into a few parts, such as positions by level. Sorting stays inside each part.",
    },
    {
      name: "data-table-nested",
      title: "Rows inside rows",
      description: "For what's part of something else, such as departments. Sorting stays inside each one, so nothing leaves its place.",
    },
    {
      name: "data-table-sticky",
      title: "The header stays",
      description: "`sticky`, for a list that scrolls in its own space.",
    },
    {
      name: "data-table-thai",
      title: "Thai names",
      description: "`locale=\"th\"` sorts เอมอร by its first consonant, as a Thai dictionary does.",
    },
  ],
  "milestone-timeline": [
    {
      name: "milestone-timeline-split",
      title: "Times on the other side",
      description: "In Thai, with `align=\"split\"`: a schedule that's easy to run down.",
    },
    {
      name: "milestone-timeline-parcel",
      title: "Tracking a parcel",
      description: "In Thai: icons in place of the checks, and the line shows how close it is.",
    },
    {
      name: "milestone-timeline-failed",
      title: "When something goes wrong",
      description: "`status=\"error\"` stops the line. Say what happened and what to do about it.",
    },
    {
      name: "milestone-timeline-small",
      title: "Small, in a card",
      description: "In Thai, with `size=\"sm\"`: where a request for leave is now.",
    },
    {
      name: "milestone-timeline-moves",
      title: "Moving along",
      description: "Change the `status` and the line runs on to the next one. Try the buttons.",
    },
    {
      name: "milestone-timeline-rich",
      title: "Anything inside",
      description: "A person, a card, a badge, or details that open.",
    },
    {
      name: "milestone-timeline-years",
      title: "Many, across the page",
      description: "In Thai: seven years on both sides of the line. What doesn't fit scrolls sideways.",
    },
  ],
  "approval-route": [
    {
      name: "approval-route-group",
      title: "Any one of them",
      description: "Faces that touch share a step: the first to approve moves it on.",
    },
    {
      name: "approval-route-thai",
      title: "In Thai",
      description: "`labels` in Thai, and the current step in words beside it.",
    },
  ],
  alert: [
    {
      name: "alert-action",
      title: "With an action",
      description: "A button on the right for the one thing to do next.",
    },
    {
      name: "alert-short",
      title: "Title only",
      description: "One line is enough for a small notice.",
    },
    {
      name: "alert-dismiss",
      title: "Can be closed",
      description: "For news people only need once. Problems stay until they're solved.",
    },
    {
      name: "alert-errors",
      title: "Errors in a form",
      description: "Each line leads to the field it's about.",
    },
    {
      name: "alert-details",
      title: "With details to open",
      description: "Plain words first. The code is there for whoever has to fix it.",
    },
  ],
  empty: [
    {
      name: "empty-search",
      title: "No results",
      description: "Say what was searched and offer a way back.",
    },
    {
      name: "empty-error",
      title: "Something went wrong",
      description: "Explain what happened and let people retry.",
    },
    {
      name: "empty-first",
      title: "The first time",
      description: "Says what will be here, and the one thing to do now.",
    },
    {
      name: "empty-access",
      title: "No access",
      description: "Says who can help, so it isn't a dead end.",
    },
    {
      name: "empty-card",
      title: "Small, in a card",
      description: "No icon and one line, when the space around it already says what it is.",
    },
    { name: "empty-done", title: "All done", description: "Empty can be good news, so say that." },
  ],
  skeleton: [
    {
      name: "skeleton-card",
      title: "Card and text",
      description: "Match the shape of what's coming.",
    },
    {
      name: "skeleton-table",
      title: "Table rows",
      description: "Different widths look like real text.",
    },
    {
      name: "skeleton-swap",
      title: "Then the real thing",
      description: "The same size before and after, so nothing around it moves.",
    },
    {
      name: "skeleton-chart",
      title: "A chart",
      description: "Bars at rest hint at what's coming.",
    },
  ],
  spinner: [
    { name: "spinner-use", title: "In a panel", description: "Centered while a whole area loads." },
    {
      name: "spinner-over",
      title: "Over what's there",
      description: "While refreshing, the old numbers stay and only step back.",
    },
    {
      name: "spinner-slow",
      title: "When it takes long",
      description: "After a few seconds the words change, so it doesn't look stuck.",
    },
  ],
  separator: [
    {
      name: "separator-text",
      title: "With a word",
      description: "Two lines and a word, for a choice between two ways.",
    },
    {
      name: "separator-card",
      title: "Inside a card",
      description: "Pulled to the edges to part sections, or left inside to part rows.",
    },
    {
      name: "separator-toolbar",
      title: "In a toolbar",
      description: "A short line parts groups of buttons.",
    },
  ],
  breadcrumb: [
    {
      name: "breadcrumb-simple",
      title: "Simple path",
      description: "Links to each parent, and the current page as text.",
    },
    {
      name: "breadcrumb-menu",
      title: "Collapsed into a menu",
      description: "The middle of a long path opens from the dots.",
    },
    {
      name: "breadcrumb-icons",
      title: "With icons",
      description: "One on the first step is enough to find the way home.",
    },
    {
      name: "breadcrumb-siblings",
      title: "Jump to a neighbor",
      description: "A step can open the pages beside it.",
    },
    {
      name: "breadcrumb-long",
      title: "Long names",
      description: "Each step is cut at a width of its own, with the whole name in `title`.",
    },
    {
      name: "breadcrumb-phone",
      title: "On a phone",
      description: "Only the way back; the page's title says the rest.",
    },
  ],
  tabs: [
    { name: "tabs-vertical", title: "Vertical", description: "The list sits beside the content." },
    {
      name: "tabs-counts",
      title: "Counts and disabled",
      description: "A badge for the count; a tab can be off.",
    },
    {
      name: "tabs-icons",
      title: "With icons",
      description: "On a narrow screen the icons can stand alone, if each tab keeps its name.",
    },
    { name: "tabs-full", title: "Full width", description: "Equal shares, for a form or a phone." },
    {
      name: "tabs-many",
      title: "More than fit",
      description: "The row scrolls sideways instead of wrapping.",
    },
    {
      name: "tabs-next",
      title: "Moved from inside",
      description: "Keep the value yourself, and a button in one tab can open the next.",
    },
  ],
  dialog: [
    {
      name: "dialog-icon",
      title: "With an icon",
      description: "An `IconTile` before the title says what it's about at a glance.",
    },
    {
      name: "dialog-scroll",
      title: "Long content",
      description: "The body scrolls; the title and buttons stay.",
    },
    {
      name: "dialog-form",
      title: "Form",
      description: "Submitting closes it once the data is right.",
    },
    {
      name: "dialog-plain",
      title: "Without a close button",
      description: "When people have to pick one of the buttons.",
    },
    {
      name: "dialog-unsaved",
      title: "Unsaved changes",
      description: "Closing asks first, but only when something was typed.",
    },
    {
      name: "dialog-saving",
      title: "Saves, then closes",
      description: "It stays open while saving, so an error has a place to show.",
    },
    {
      name: "dialog-wide",
      title: "Wide, with two sides",
      description: "Settings on the right follow what's picked on the left.",
    },
    {
      name: "dialog-steps",
      title: "In steps",
      description: "One question at a time, with a way back.",
    },
    {
      name: "dialog-phone",
      title: "From the bottom on a phone",
      description:
        "A dialog with a mouse, a sheet under the thumb. Make the window narrow to see it.",
    },
  ],
  "alert-dialog": [
    {
      name: "alert-dialog-default",
      title: "Default size",
      description: "Wider and left-aligned, for a longer explanation.",
    },
    {
      name: "alert-dialog-typed",
      title: "Type to confirm",
      description: "For what can't be undone: the button waits for the name.",
    },
    {
      name: "alert-dialog-pending",
      title: "Waits for the answer",
      description: "It stays until the work is done, so nobody presses twice.",
    },
    {
      name: "alert-dialog-three",
      title: "Three answers",
      description: "When there's more than yes and no, each button says what it does.",
    },
    {
      name: "alert-dialog-list",
      title: "Says what goes",
      description: "Names what will be deleted, not only how many.",
    },
  ],
  "dropdown-menu": [
    {
      name: "dropdown-menu-account",
      title: "With a header",
      description: "Who is signed in, then groups of links.",
    },
    {
      name: "dropdown-menu-sides",
      title: "Sides",
      description: "Opens on any side and flips when there's no room.",
    },
    {
      name: "dropdown-menu-several",
      title: "Pick several",
      description: "It stays open while you choose, and the button counts.",
    },
    {
      name: "dropdown-menu-details",
      title: "With descriptions",
      description: "For choices whose names don't say it all.",
    },
    {
      name: "dropdown-menu-unavailable",
      title: "What can't be done now",
      description: "Turned off, not hidden, with the reason beside it.",
    },
  ],
  popover: [
    {
      name: "popover-sides",
      title: "Sides",
      description: "Top, right, bottom or left of the trigger.",
    },
    {
      name: "popover-form",
      title: "Small form",
      description: "A few settings without leaving the page.",
    },
    {
      name: "popover-filters",
      title: "Filters",
      description: "Nothing changes until Apply; the button then counts what's on.",
    },
    { name: "popover-share", title: "Share", description: "The link, and who can open it." },
    {
      name: "popover-explain",
      title: "Explains a number",
      description: "For what's too long for a tooltip, or has a link in it.",
    },
  ],
  tooltip: [
    { name: "tooltip-sides", title: "Sides", description: "Pick the side that covers the least." },
    {
      name: "tooltip-disabled",
      title: "On a disabled button",
      description: "A disabled button gets no hover, so a wrapper carries the hint.",
    },
    {
      name: "tooltip-toolbar",
      title: "Across a toolbar",
      description: "After the first one, the next show at once.",
    },
    {
      name: "tooltip-long",
      title: "Longer text",
      description: "It wraps at 20rem. More than two lines belongs in a popover.",
    },
    {
      name: "tooltip-cut",
      title: "When text is cut off",
      description: "It only opens if the name doesn't fit.",
    },
  ],
  command: [
    {
      name: "command-states",
      title: "Loading and no results",
      description: "What the list shows while it waits, and when nothing fits.",
    },
    {
      name: "command-steps",
      title: "One thing leads to another",
      description: "Pick “Assign to” and the list turns into people. Backspace goes back.",
    },
    {
      name: "command-create",
      title: "Nothing matches? Make it",
      description: "What was typed becomes the name of the new one.",
    },
    {
      name: "command-popover",
      title: "In a popover",
      description: "A long list to choose one from, behind a button.",
    },
  ],
  "side-panel": [
    {
      name: "side-panel-inset",
      title: "As a card",
      description: "With `variant=\"inset\"` the page and the panel are two cards on the gray.",
    },
    {
      name: "side-panel-thai",
      title: "In Thai",
      description:
        "Who else is away, and who approves it next, beside a request for leave. Its sections fold.",
    },
  ],
  sheet: [
    {
      name: "sheet-sides",
      title: "From each side",
      description: "Left, right, top or bottom, set with `side`.",
    },
    {
      name: "sheet-navigation",
      title: "Navigation",
      description: "A menu from the left, as on phones.",
    },
    {
      name: "sheet-form",
      title: "Form",
      description: "Edit a record beside the page it belongs to.",
    },
    {
      name: "sheet-filters",
      title: "Filters",
      description: "The list behind stays in view, and the button says how many are left.",
    },
    {
      name: "sheet-row",
      title: "Details of a row",
      description: "One sheet for the whole table; the row that's open stays marked.",
    },
    {
      name: "sheet-cart",
      title: "A cart",
      description: "The items scroll; the total and the button stay.",
    },
  ],
  sonner: [
    {
      name: "sonner-undo",
      title: "Undo",
      description: "The ring shows the time left and stands still under the pointer. Undo puts the row back where it was.",
    },
    {
      name: "sonner-shortcut",
      title: "Undo with the keyboard",
      description: "Ctrl+Z, or ⌘Z on a Mac, does it too. It's off unless you ask for it.",
    },
    {
      name: "sonner-details",
      title: "Description and a button",
      description: "More detail, something to do about it and a longer stay.",
    },
    {
      name: "sonner-progress",
      title: "One that updates",
      description: "The same toast goes from working to done, by its `id`.",
    },
    {
      name: "sonner-places",
      title: "Where it shows",
      description: "Keep one place for the whole app; this is only to compare.",
    },
    {
      name: "sonner-many",
      title: "Several at once",
      description: "They stack, open up under the pointer, and can all be closed.",
    },
  ],
  "scroll-area": [
    {
      name: "scroll-area-fade",
      title: "Edges that fade",
      description: "One class, `fade-edges`, on anything that scrolls. An edge fades only while there's more that way.",
    },
    {
      name: "scroll-area-line",
      title: "Under a heading",
      description: "With `variant=\"line\"` a line comes under the heading as soon as something is scrolled, together with the fade.",
    },
    {
      name: "scroll-area-horizontal",
      title: "Sideways",
      description: "For a row of cards or chips wider than the page.",
    },
    {
      name: "scroll-area-groups",
      title: "Headings that stay",
      description: "Each letter stays on top until the next one pushes it off.",
    },
    {
      name: "scroll-area-newest",
      title: "Starts at the newest",
      description: "The list is turned upside down, so the last line shows first.",
    },
    {
      name: "scroll-area-both",
      title: "Both ways",
      description: "A plan of the week that's wider and taller than its box.",
    },
  ],
  collapsible: [
    {
      name: "collapsible-more",
      title: "Show more",
      description: "The first row stays; the button brings the rest.",
    },
    {
      name: "collapsible-advanced",
      title: "Extra settings",
      description: "What few people need stays out of the way.",
    },
    {
      name: "collapsible-row",
      title: "Details of a row",
      description: "The short version stays readable while it's open.",
    },
    {
      name: "collapsible-list",
      title: "Rows of a list",
      description: "An open row and what's in it share a ground, and the others stay as they are.",
    },
  ],
  "action-button": [
    {
      name: "action-button-error",
      title: "When it fails",
      description: "The label comes back, and `onActionError` tells you why.",
    },
    {
      name: "action-button-disabled",
      title: "Disabled",
      description: "While the form still misses something.",
    },
    {
      name: "action-button-changed",
      title: "Only when there's something to save",
      description: "It wakes up with the first change and rests again once it's saved.",
    },
    {
      name: "action-button-words",
      title: "Your own words",
      description: "`resetAfterMs` is how long the tick stays, here 4 seconds.",
    },
    {
      name: "action-button-rows",
      title: "One per row",
      description: "Each keeps its own state, so several can work at once.",
    },
  ],
  "action-swap": [
    {
      name: "action-swap-follow",
      title: "On and off",
      description: "Stays in each state until it's pressed again.",
    },
    { name: "action-swap-sizes", title: "Sizes", description: "Small, medium and large." },
    {
      name: "action-swap-failure",
      title: "When it fails",
      description: "It returns to the first state and offers another try.",
    },
    {
      name: "action-swap-shared",
      title: "Known to the page",
      description: "`value` keeps the state in your hands, so other things can follow it.",
    },
    {
      name: "action-swap-steps",
      title: "Three steps",
      description: "Each press moves an order on. The last one goes back to the first.",
    },
    {
      name: "action-swap-people",
      title: "In a list of people",
      description: "`holdFor` brings the first label back after a moment.",
    },
  ],
  "button-group": [
    {
      name: "button-group-variants",
      title: "Solid and small",
      description: "Solid for the main actions, small for toolbars.",
    },
    {
      name: "button-group-vertical",
      title: "Vertical and icon only",
      description: "A column, such as zoom on a map.",
    },
    {
      name: "button-group-narrow",
      title: "When there's no room",
      description:
        "Labels make way for icons by themselves, or stay with `collapseLabels={false}`.",
    },
    {
      name: "button-group-pages",
      title: "With text in the middle",
      description: "`content` puts anything between two buttons.",
    },
    {
      name: "button-group-links",
      title: "Links",
      description: "With `href` they open like any other link.",
    },
  ],
  "confirm-morph": [
    {
      name: "confirm-morph-hold",
      title: "Hold or wait",
      description: "Hold the confirm button, or let a countdown unlock it.",
    },
    {
      name: "confirm-morph-neutral",
      title: "Not destructive",
      description: "The same steps in a neutral tone.",
    },
    {
      name: "confirm-morph-error",
      title: "When it fails",
      description: "The error stays in place with a retry.",
    },
    {
      name: "confirm-morph-thai",
      title: "In Thai, with a countdown",
      description: "Every word can be changed. The wait is 5 seconds here.",
    },
    {
      name: "confirm-morph-list",
      title: "In a list",
      description: "The row leaves when the message is gone, so there's time to undo.",
    },
    {
      name: "confirm-morph-stays",
      title: "Waits as long as you do",
      description:
        "`confirmTimeout={0}` and `cancelOnOutsidePress={false}` leave the question open until it's answered.",
    },
  ],
  "context-menu": [
    {
      name: "context-menu-checks",
      title: "Checked and disabled items",
      description: "Turn options on where the pointer already is.",
    },
    {
      name: "context-menu-files",
      title: "On each file",
      description: "One menu per row, with a label that says whose it is.",
    },
  ],
  "copy-button": [
    {
      name: "copy-button-field",
      title: "Beside a value",
      description: "The plain, icon-only style sits inside a row.",
    },
    {
      name: "copy-button-variants",
      title: "Plain and disabled",
      description: "Without a border, or while there's nothing to copy.",
    },
    {
      name: "copy-button-table",
      title: "In a table",
      description: "Every row's button names what it copies.",
    },
    {
      name: "copy-button-block",
      title: "Several lines",
      description: "Line breaks are copied too, ready to paste on a label.",
    },
    {
      name: "copy-button-after",
      title: "And then",
      description: "`onCopied` runs once it's on the clipboard, here to say what to do next.",
    },
  ],
  "floating-button-group": [
    {
      name: "floating-button-group-vertical",
      title: "Vertical",
      description: "A tool palette with names on hover.",
    },
    {
      name: "floating-button-group-small",
      title: "Floating and small",
      description: "Lifted off the page, for a selection toolbar.",
    },
    {
      name: "floating-button-group-zoom",
      title: "With a value",
      description: "`reserveLabels` holds the width of the widest one, so nothing moves.",
    },
    {
      name: "floating-button-group-tooltips",
      title: "Names underneath",
      description: "`tooltipSide` turns them away from what's above.",
    },
    {
      name: "floating-button-group-selection",
      title: "Over a selection",
      description: "Floats above the list for as long as something is picked.",
    },
  ],
  "hold-to-confirm": [
    {
      name: "hold-to-confirm-neutral",
      title: "Neutral and disabled",
      description: "For a safe step that still shouldn't happen by accident.",
    },
    {
      name: "hold-to-confirm-durations",
      title: "Shorter or longer",
      description: "The more it costs, the longer the hold.",
    },
    {
      name: "hold-to-confirm-hint",
      title: "Says what to do",
      description: "`onHoldChange` tells when the hold starts and stops.",
    },
    {
      name: "hold-to-confirm-reset",
      title: "Can be used again",
      description: "Keep `confirmed` yourself to set it back.",
    },
  ],
  "icon-morph": [
    { name: "icon-morph-all", title: "All icons", description: "Press one to see it change." },
    {
      name: "icon-morph-label",
      title: "Inside a labeled button",
      description: "The icon and the words change together.",
    },
    {
      name: "icon-morph-sizes",
      title: "Sizes and lines",
      description: "Thinner lines suit large icons, thicker ones small.",
    },
    {
      name: "icon-morph-chevron",
      title: "How far the chevron turns",
      description: "Up and down for a menu, a quarter turn for a list that opens.",
    },
    {
      name: "icon-morph-like",
      title: "With a count",
      description: "The heart fills as the number goes up.",
    },
  ],
  reactions: [
    {
      name: "reactions-empty",
      title: "No reactions yet",
      description: "Only the button to add the first one.",
    },
    {
      name: "reactions-comment",
      title: "Under a comment",
      description: "`label` names whose reactions they are.",
    },
    {
      name: "reactions-kept",
      title: "Kept by you",
      description: "`onValueChange` gives the new list and what changed, to send on.",
    },
  ],
  "split-button": [
    {
      name: "split-button-secondary",
      title: "Secondary with icons",
      description: "For an action that isn't the page's main one.",
    },
    {
      name: "split-button-disabled",
      title: "Disabled",
      description: "Both halves turn off together.",
    },
    {
      name: "split-button-remember",
      title: "Remembers the last one",
      description: "What you picked becomes the main action.",
    },
    {
      name: "split-button-form",
      title: "At the end of a form",
      description: "The usual way to save, and two less common ones.",
    },
  ],
  "swipe-actions": [
    {
      name: "swipe-actions-several",
      title: "Several actions",
      description: "Three on one side, and a full swipe does nothing by itself.",
    },
    {
      name: "swipe-actions-count",
      title: "One tap to change",
      description: "`keepRow` brings the row back, so you can swipe again.",
    },
    {
      name: "swipe-actions-undo",
      title: "With a way back",
      description: "A full swipe is quick, so a toast offers to undo it.",
    },
  ],
  "user-menu": [
    {
      name: "user-menu-avatar",
      title: "Avatar only",
      description: "Without the name, for a narrow header.",
    },
    {
      name: "user-menu-presence",
      title: "Presence dots",
      description: "The same dots on their own, for lists of people.",
    },
    {
      name: "user-menu-status",
      title: "A status you keep",
      description: "So the rest of the page can show it too.",
    },
    {
      name: "user-menu-leaving",
      title: "Signing out takes a moment",
      description:
        "Return a promise and the menu shows that it's working. `signOutKeys` shows the shortcut your app listens for.",
    },
    {
      name: "user-menu-sidebar",
      title: "At the foot of a sidebar",
      description: '`align="start"` opens it over the page, not out of it.',
    },
  ],
  "billing-toggle": [
    {
      name: "billing-toggle-large",
      title: "Large, three periods",
      description: "For the top of a pricing page.",
    },
    {
      name: "billing-toggle-baht",
      title: "In baht",
      description: "`currency` goes before the number, `decimals` says how many to show.",
    },
    {
      name: "billing-toggle-plans",
      title: "Over the plans",
      description: "One switch changes every price below it.",
    },
  ],
  calendar: [
    {
      name: "calendar-today",
      title: "Today and a limited range",
      description: "Marks today, and only the next 30 days can be picked.",
    },
    {
      name: "calendar-thai",
      title: "In Thai",
      description: "Month and day names follow `locale`.",
    },
    {
      name: "calendar-month",
      title: "Moved from outside",
      description: "With `month` and `onMonthChange` your own buttons can turn the page too.",
    },
    {
      name: "calendar-booked",
      title: "Days already taken",
      description: "`disabledDates` can be any rule: here, a list of booked days.",
    },
    {
      name: "calendar-times",
      title: "A day, then a time",
      description: "The times beside it belong to the day that's picked.",
    },
  ],
  "chip-group": [
    {
      name: "chip-group-single",
      title: "One at a time",
      description: "Picking one clears the other.",
    },
    {
      name: "chip-group-filter",
      title: "Filters a list",
      description: "Nothing picked means everything shows.",
    },
    {
      name: "chip-group-clear",
      title: "With a way to clear",
      description: "It shows up once something is picked.",
    },
  ],
  "color-picker": [
    {
      name: "color-picker-format",
      title: "Other formats",
      description: "Opens in OKLCH, and checks contrast on a dark background.",
    },
    {
      name: "color-picker-brand",
      title: "Your own colors",
      description: "People start from your swatches and can keep up to five.",
    },
    {
      name: "color-picker-preview",
      title: "Seen where it's used",
      description: "The tag changes while you drag, before anything is saved.",
    },
  ],
  combobox: [
    {
      name: "combobox-icons",
      title: "Icons, hint and a disabled option",
      description: "An option can carry an icon or be off.",
    },
    {
      name: "combobox-disabled",
      title: "Disabled",
      description: "Keeps showing the choice, but can't be opened.",
    },
    {
      name: "combobox-long",
      title: "A long list",
      description: "Typing finds a province by its Thai or English name.",
    },
    {
      name: "combobox-dependent",
      title: "Fills in the rest",
      description: "Picking a customer brings their phone and address along.",
    },
  ],
  "date-picker": [
    {
      name: "date-picker-limits",
      title: "Limits and closed days",
      description: "Weekdays only, from October 5.",
    },
    {
      name: "date-picker-window",
      title: "Within 30 days",
      description: "The days before today and after the window are off.",
    },
    {
      name: "date-picker-range",
      title: "A start and an end",
      description: "The second one can't go before the first, and moves along with it.",
    },
    {
      name: "date-picker-optional",
      title: "Can be left open",
      description: "Say what an empty field means. The cross takes the date away again.",
    },
    {
      name: "date-picker-formats",
      title: "Format and disabled",
      description: "A Thai date with the weekday, and a field that's off.",
    },
  ],
  "date-range-picker": [
    {
      name: "date-range-picker-presets",
      title: "Your own presets",
      description: "One month, with shortcuts that fit the task.",
    },
    {
      name: "date-range-picker-thai",
      title: "In Thai",
      description: "Years, months and days follow `locale`; the shortcuts are your own words.",
    },
    {
      name: "date-range-picker-limits",
      title: "Between two dates",
      description: "Days outside `minDate` and `maxDate` can't be picked.",
    },
    {
      name: "date-range-picker-days",
      title: "Counts the days",
      description: "What people want to know is often the number, so say it.",
    },
  ],
  "elastic-slider": [
    {
      name: "elastic-slider-marks",
      title: "Marks",
      description: "The thumb clicks into each one.",
    },
    {
      name: "elastic-slider-disabled",
      title: "Disabled",
      description: "Shows the value and stays put.",
    },
    {
      name: "elastic-slider-commit",
      title: "Saves when you let go",
      description: "`onValueCommit` runs once at the end, not at every step.",
    },
    {
      name: "elastic-slider-bare",
      title: "Without the number",
      description: "When what changes is right there to see.",
    },
  ],
  "expanding-search": [
    {
      name: "expanding-search-suggestions",
      title: "Recent items",
      description: "Shows suggestions before anything is typed, and opens from the left.",
    },
    {
      name: "expanding-search-header",
      title: "In a header",
      description: "The title steps aside while the field is open.",
    },
    {
      name: "expanding-search-thai",
      title: "In Thai, three at most",
      description: "`emptyHint` says what to try when nothing is found.",
    },
  ],
  "file-dropzone": [
    {
      name: "file-dropzone-statuses",
      title: "Every file state",
      description: "Uploading, done, and a failure that can be retried.",
    },
    {
      name: "file-dropzone-single",
      title: "One file",
      description: "Takes a single image and keeps it inside the box.",
    },
    {
      name: "file-dropzone-pictures",
      title: "Pictures",
      description: "Each file shows its picture. `dropLabel` greets what's held over it.",
    },
    {
      name: "file-dropzone-compact",
      title: "Makes room for the list",
      description: "From `compactAt` files on, the big target folds into a slim bar.",
    },
    {
      name: "file-dropzone-form",
      title: "Sent with a form",
      description: "`onFilesChange` gives you the files; the button counts them.",
    },
  ],
  "filter-toolbar": [
    {
      name: "filter-toolbar-several",
      title: "Several filters",
      description: "Chips wrap, and one button clears them all.",
    },
    {
      name: "filter-toolbar-table",
      title: "Over a table",
      description: "Pick from the menu and the rows follow. `hint` shows how many there are.",
    },
    {
      name: "filter-toolbar-menu",
      title: "Only the menu",
      description: "`FilterMenu` works alone. What's in `active` is ticked.",
    },
  ],
  "inline-edit": [
    {
      name: "inline-edit-text",
      title: "Longer text",
      description: "Body style, over several lines, with a placeholder.",
    },
    {
      name: "inline-edit-saving",
      title: "Saving and errors",
      description: "Checks the name, then waits for the server.",
    },
    {
      name: "inline-edit-heading",
      title: "The title of a page",
      description: "`as` keeps the right heading, for screen readers and the outline.",
    },
    {
      name: "inline-edit-price",
      title: "A price",
      description: "Only a number gets through, and it's tidied up on saving.",
    },
  ],
  "mention-input": [
    {
      name: "mention-input-large",
      title: "Several lines",
      description: "Starts taller, sends with Enter and shows what was sent.",
    },
    { name: "mention-input-disabled", title: "Disabled", description: "For a closed thread." },
    {
      name: "mention-input-buttons",
      title: "With buttons",
      description:
        "The buttons do what typing `@` or `#` does, for people who don't know the signs.",
    },
    {
      name: "mention-input-value",
      title: "What you get",
      description:
        "The text, and who's in it. `serializeMentions` turns both into one line to store.",
    },
    {
      name: "mention-input-short",
      title: "Up to three lines",
      description:
        "After `maxRows` it scrolls. The suggestions open above, for a box at the bottom of a page.",
    },
  ],
  "money-input": [
    {
      name: "money-input-states",
      title: "Error and limits",
      description: "Shows your message, or keeps the amount in range.",
    },
    { name: "money-input-disabled", title: "Disabled", description: "The amount stays readable." },
    {
      name: "money-input-change",
      title: "Change to give back",
      description: "The chips are the notes people pay with.",
    },
    {
      name: "money-input-currency",
      title: "A currency you keep",
      description: "So a price list or a rate beside it can follow.",
    },
    {
      name: "money-input-rows",
      title: "In a list",
      description: "`hideLabel` keeps the name for screen readers. The arrow keys move by ฿5.",
    },
  ],
  "morph-select": [
    {
      name: "morph-select-icons",
      title: "Icons and search",
      description: "Search shows for long lists, or when you ask for it.",
    },
    { name: "morph-select-disabled", title: "Disabled", description: "Keeps its size and value." },
    {
      name: "morph-select-header",
      title: "In a header",
      description: '`hideLabel` for a tight spot, and `align="end"` so it opens inward.',
    },
    {
      name: "morph-select-scroll",
      title: "Scrolls past a height",
      description: "`maxListHeight` keeps a long list from filling the page.",
    },
  ],
  "multi-select": [
    {
      name: "multi-select-many",
      title: "Many chosen",
      description: "The first ones show as tags, the rest as a count.",
    },
    {
      name: "multi-select-states",
      title: "Empty and disabled",
      description: "Before a choice, and when it's off.",
    },
    {
      name: "multi-select-all",
      title: "All at once",
      description: "A button above saves picking them one by one.",
    },
    {
      name: "multi-select-summary",
      title: "Says what it means",
      description: "A sentence under the field checks the choice for you.",
    },
  ],
  "number-field": [
    { name: "number-field-sizes", title: "Sizes", description: "Small, medium and large." },
    {
      name: "number-field-decimals",
      title: "Units and decimals",
      description: "A prefix or suffix, and steps smaller than one.",
    },
    {
      name: "number-field-cart",
      title: "In a cart",
      description: "The total follows as you press.",
    },
    {
      name: "number-field-limit",
      title: "Says why it stops",
      description: "Press plus twice: `limitHint` answers in your own words.",
    },
    {
      name: "number-field-locale",
      title: "Commas or dots",
      description: "The same number, written the way each country does.",
    },
  ],
  "otp-input": [
    { name: "otp-input-error", title: "Wrong code", description: "The error replaces the hint." },
    {
      name: "otp-input-letters",
      title: "Four letters",
      description: "Another length, with letters allowed.",
    },
    {
      name: "otp-input-checks",
      title: "Checks itself",
      description: "In Thai: the sixth digit sends it. The code is 246810, anything else is wrong.",
    },
    {
      name: "otp-input-again",
      title: "Sends a new code",
      description: "The button waits for the clock before it can be pressed again.",
    },
  ],
  "password-field": [
    {
      name: "password-field-states",
      title: "Hint and disabled",
      description: "A line of help, and a field that's off.",
    },
    {
      name: "password-field-thai",
      title: "In Thai",
      description: "`messages` names the eye button in your own language.",
    },
    {
      name: "password-field-twice",
      title: "Typed twice",
      description: "The button waits until both are the same.",
    },
    {
      name: "password-field-sign-in",
      title: "In a sign-in card",
      description: "Next to an email, a link and a button.",
    },
  ],
  "password-strength": [
    {
      name: "password-strength-rules",
      title: "Your own rules",
      description: "The list and the meter follow the rules you pass.",
    },
    {
      name: "password-strength-thai",
      title: "In Thai",
      description: "`messages` holds every word, and a rule can count what's missing.",
    },
    {
      name: "password-strength-waits",
      title: "Holds the button back",
      description: "`onValueChange` also gives the level, so weak ones can't be sent.",
    },
    {
      name: "password-strength-error",
      title: "Turned down",
      description: "`error` says why the server said no.",
    },
    {
      name: "password-strength-shown",
      title: "A passphrase",
      description: "Shown from the start with `revealed`, and long before it counts.",
    },
  ],
  "phone-input": [
    {
      name: "phone-input-states",
      title: "Error and disabled",
      description: "A number that doesn't fit its country, and a locked one.",
    },
    {
      name: "phone-input-countries",
      title: "A few countries",
      description: "`countries` keeps the list to the places you deliver to.",
    },
    {
      name: "phone-input-value",
      title: "What you get",
      description: "One form for every number, and whether it's complete.",
    },
    {
      name: "phone-input-branch",
      title: "Follows the branch",
      description: "`country` changes from outside, and can still be changed inside.",
    },
    {
      name: "phone-input-code",
      title: "Asks for a code",
      description: "`hideLabel` keeps the name for screen readers only.",
    },
  ],
  "radio-cards": [
    {
      name: "radio-cards-grid",
      title: "Grid with icons",
      description: "Two or more columns, as wide as the space allows.",
    },
    {
      name: "radio-cards-total",
      title: "Changes the total",
      description: "The choice is part of the sum below it.",
    },
    {
      name: "radio-cards-payment",
      title: "In Thai, with icons",
      description: "Payment methods, with the fee at the end of each row.",
    },
    {
      name: "radio-cards-required",
      title: "Has to be picked",
      description: "Nothing is picked for people, and sending without one says so.",
    },
  ],
  "range-histogram-slider": [
    {
      name: "range-histogram-slider-disabled",
      title: "Disabled",
      description: "The chart stays readable while the filter is off.",
    },
    {
      name: "range-histogram-slider-results",
      title: "Counts the results",
      description: "`onValueCommit` waits until you let go, so the search runs once.",
    },
    {
      name: "range-histogram-slider-free",
      title: "Any value",
      description: "`snapToBins` off lets a thumb stop inside a bar, and the two stay 10 apart.",
    },
  ],
  rating: [
    {
      name: "rating-half",
      title: "Half stars and words",
      description: "Half steps, with a word for each score.",
    },
    {
      name: "rating-sizes",
      title: "Sizes, read-only and disabled",
      description: "Read-only shows a score; disabled can't be used yet.",
    },
    {
      name: "rating-ten",
      title: "Out of ten",
      description: "`max` sets how many stars there are.",
    },
    {
      name: "rating-comment",
      title: "Asks for more",
      description: "Three stars or fewer opens a box for what went wrong.",
    },
    {
      name: "rating-summary",
      title: "Reviews at a glance",
      description: "A read-only average beside how many people gave each score.",
    },
    {
      name: "rating-thai",
      title: "Can't be taken back",
      description:
        "With `allowClear` off a second press keeps the stars. The empty words are yours.",
    },
  ],
  "ruler-slider": [
    {
      name: "ruler-slider-decimals",
      title: "Decimals",
      description: "Half-kilo steps, with a label every five marks.",
    },
    {
      name: "ruler-slider-disabled",
      title: "Disabled",
      description: "The ruler fades and can't be dragged.",
    },
    {
      name: "ruler-slider-commit",
      title: "Saves when you let go",
      description: "The number follows the drag; `onValueCommit` runs once at the end.",
    },
    {
      name: "ruler-slider-spacing",
      title: "Close or far apart",
      description: "`spacing` is the room between two lines, in px.",
    },
    {
      name: "ruler-slider-result",
      title: "Two rulers, one answer",
      description: "Both values go into the number at the top.",
    },
  ],
  "scrub-input": [
    {
      name: "scrub-input-sizes",
      title: "Small, wrapping and disabled",
      description: "An angle goes round from 360 to 0.",
    },
    {
      name: "scrub-input-steps",
      title: "Fine and coarse",
      description: "Hold Alt while you drag for `fineStep`, Shift for `coarseStep`.",
    },
    {
      name: "scrub-input-units",
      title: "Changes the unit",
      description: "Type `50%` or `12rem`: `onUnitChange` tells you which one it is now.",
    },
    {
      name: "scrub-input-sums",
      title: "Does the sum",
      description: "`evaluateScrubExpression` reads the same sums in a field of your own.",
    },
    {
      name: "scrub-input-panel",
      title: "In a panel",
      description: "Drag any label and watch the square.",
    },
  ],
  "search-field": [
    {
      name: "search-field-filter",
      title: "Filtering a list",
      description: "Results follow as you type.",
    },
    {
      name: "search-field-table",
      title: "Over a table",
      description: "The rows follow while you type, and an empty result says what to do.",
    },
    {
      name: "search-field-waits",
      title: "Waits for you to stop",
      description: "Half a second after the last key it looks, and shows that it's busy.",
    },
    {
      name: "search-field-key",
      title: "Opened with a key",
      description: "Click the button or press its key, and the field is ready to type in.",
    },
  ],
  "segmented-control": [
    {
      name: "segmented-control-full",
      title: "Full width and counts",
      description: "Fills the row, with a count beside each label.",
    },
    {
      name: "segmented-control-panel",
      title: "Changes what's below",
      description: "One choice, one set of numbers.",
    },
    {
      name: "segmented-control-icons",
      title: "With icons",
      description: "`accessory` sits after the label: an icon, a dot or a count.",
    },
    {
      name: "segmented-control-ahead",
      title: "Loads ahead",
      description:
        "Point at an option: `onOptionIntent` runs before the click, so the data can be there already.",
    },
  ],
  "shortcut-recorder": [
    {
      name: "shortcut-recorder-states",
      title: "Empty, single keys and disabled",
      description: "Nothing recorded yet, a key without a modifier, and locked.",
    },
    {
      name: "shortcut-recorder-list",
      title: "A list to look through",
      description: "`ShortcutList` has its own search. Hold Shift and the rows without it fade.",
    },
    {
      name: "shortcut-recorder-keys",
      title: "Just the keys",
      description: "`ShortcutKeys` writes them the Mac way or the Windows way, in two sizes.",
    },
    {
      name: "shortcut-recorder-settings",
      title: "In a settings list",
      description: "Try a key that's already used: it asks before it takes it.",
    },
  ],
  "signature-pad": [
    {
      name: "signature-pad-ink",
      title: "Blue and bold",
      description: "Choose the ink and the pen to start with.",
    },
    {
      name: "signature-pad-delivery",
      title: "At the end of a form",
      description: "The button waits for ink. Every stroke comes through `onChange`.",
    },
    {
      name: "signature-pad-copy",
      title: "Used somewhere else",
      description: "`signatureToSvg` turns the ink into a picture for a document.",
    },
  ],
  slider: [
    { name: "slider-marks", title: "Marks", description: "Named stops along the track." },
    {
      name: "slider-ends",
      title: "Icons and disabled",
      description: "Icons at the ends, and a slider that's off.",
    },
    {
      name: "slider-commit",
      title: "Saves when you let go",
      description: "`onValueCommit` runs once, not for every pixel of the drag.",
    },
    {
      name: "slider-quiet",
      title: "Without the bubble",
      description: "`bubble={false}`, when the number beside the label is enough.",
    },
    {
      name: "slider-apart",
      title: "Keeps them apart",
      description: "Never closer than two hours, and Page Up jumps by three.",
    },
    {
      name: "slider-loan",
      title: "Works out a result",
      description: "Two sliders and the payment they add up to.",
    },
    {
      name: "slider-picture",
      title: "On a picture",
      description: "What you change shows right away.",
    },
  ],
  "tag-input": [
    { name: "tag-input-empty", title: "Empty", description: "The placeholder says what to add." },
    {
      name: "tag-input-limit",
      title: "Three at most",
      description: "Your own code has the last word on what's kept.",
    },
    {
      name: "tag-input-ideas",
      title: "With ideas",
      description: "Press one below, or type your own.",
    },
    {
      name: "tag-input-emails",
      title: "Only email addresses",
      description: "Anything else is left out, and the line below says which.",
    },
  ],
  "time-picker": [
    {
      name: "time-picker-formats",
      title: "24 hours and disabled",
      description: "Every 15 minutes in 24-hour time, and a locked time.",
    },
    {
      name: "time-picker-hours",
      title: "From and to",
      description: "Two pickers, and the hours between them.",
    },
    {
      name: "time-picker-empty",
      title: "Nothing picked yet",
      description: "`placeholder` holds the place, and the minutes go by five.",
    },
    {
      name: "time-picker-days",
      title: "Opening days",
      description: "Turn a day off and its time goes with it.",
    },
  ],
  "toggle-group": [
    {
      name: "toggle-group-text",
      title: "Text, small and disabled",
      description: "Words instead of icons, and a smaller size.",
    },
    {
      name: "toggle-group-view",
      title: "Changes the view",
      description: "The same three files, as rows or as tiles.",
    },
    {
      name: "toggle-group-days",
      title: "Days of the week",
      description: "`multiple` lets any number be on, and none is fine too.",
    },
    {
      name: "toggle-group-style",
      title: "On real text",
      description: "Every button shows on the sentence below.",
    },
  ],
  accordion: [
    {
      name: "accordion-large",
      title: "Large, all closed",
      description: "Roomier rows for a page of questions.",
    },
    {
      name: "accordion-rich",
      title: "Anything inside",
      description: "A list, a badge or a button works as well as text.",
    },
    {
      name: "accordion-groups",
      title: "In groups",
      description: "In Thai: two lists under their own headings, all closed to start.",
    },
  ],
  "avatar-group": [
    { name: "avatar-group-sizes", title: "Sizes", description: "Small, medium and large." },
    {
      name: "avatar-group-many",
      title: "A big team",
      description: "Past `max`, the rest is a number.",
    },
    {
      name: "avatar-group-rows",
      title: "On every row",
      description: "The small size, at the end of a list of projects.",
    },
    {
      name: "avatar-group-grows",
      title: "Grows as people join",
      description: "The others move over to make room.",
    },
  ],
  "card-stack": [
    {
      name: "card-stack-review",
      title: "Yes or no",
      description: "Your own labels, a tally and a message at the end.",
    },
    {
      name: "card-stack-ending",
      title: "Your own ending",
      description: "`renderEmpty` takes over once the last card is gone. Decide on both to see it.",
    },
    {
      name: "card-stack-products",
      title: "Picks go in a list",
      description: "In Thai: swipe right to order more, and the list below fills up.",
    },
  ],
  carousel: [
    {
      name: "carousel-autoplay",
      title: "Plays by itself",
      description: "Moves on every 4 seconds, and stops while you point at it.",
    },
    {
      name: "carousel-small",
      title: "Smaller slides",
      description: "Set `slideSize` to show more of the next one.",
    },
    {
      name: "carousel-thumbnails",
      title: "Moved by thumbnails",
      description: "`index` and `onIndexChange` keep the small pictures and the big one together.",
    },
    {
      name: "carousel-products",
      title: "Product cards",
      description: "Starts at the second one, and `slideLabel` says the count in Thai.",
    },
  ],
  "chat-thread": [
    {
      name: "chat-thread-rich",
      title: "Typing, reactions and a failed message",
      description: "Everything a message can show.",
    },
    {
      name: "chat-thread-reading",
      title: "Read only",
      description: "Without the box to write in, for an archived chat.",
    },
    {
      name: "chat-thread-answers",
      title: "Answers back",
      description:
        "Send something: `onSend` gets the text, and `typing` shows until the reply is in.",
    },
    {
      name: "chat-thread-thai",
      title: "In Thai",
      description: "`locale` writes the dates, `labels` holds the words.",
    },
    {
      name: "chat-thread-retry",
      title: "Tries again",
      description: "Press Retry: `onRetry` tells you which message, and you set its `status`.",
    },
    {
      name: "chat-thread-composer",
      title: "Only the box to write in",
      description: "`ChatComposer` works on its own, for a comment or a note.",
    },
  ],
  "code-block": [
    {
      name: "code-block-long",
      title: "Long code",
      description: "Shows the first lines, with a button for the rest.",
    },
    {
      name: "code-block-plain",
      title: "Without a file name",
      description: "For a command to copy.",
    },
    {
      name: "code-block-managers",
      title: "One command, four ways",
      description: "The same step for whichever tool people use.",
    },
    {
      name: "code-block-steps",
      title: "Between steps",
      description: "Small blocks inside a guide, each with its own copy button.",
    },
    {
      name: "code-block-wide",
      title: "A very long line",
      description: "It scrolls sideways inside the block; the page stays put.",
    },
  ],
  "expandable-card": [
    {
      name: "expandable-card-open",
      title: "Open from the start",
      description: "When the details matter right away.",
    },
    {
      name: "expandable-card-settings",
      title: "Settings inside",
      description: "The switches stay hidden until someone needs them.",
    },
    {
      name: "expandable-card-stack",
      title: "One under another",
      description: "In Thai: three bills, each opening on its own.",
    },
  ],
  "expandable-text": [
    {
      name: "expandable-text-labels",
      title: "Your own words",
      description: "Other labels, and Thai text.",
    },
    {
      name: "expandable-text-together",
      title: "Opened from outside",
      description: "One button opens every review. Each one can still be closed alone.",
    },
    {
      name: "expandable-text-list",
      title: "More than words",
      description: "Lists, bold text and links fold away the same way.",
    },
  ],
  "image-compare": [
    {
      name: "image-compare-vertical",
      title: "Vertical, without labels",
      description: "Drag up and down.",
    },
    {
      name: "image-compare-buttons",
      title: "Moved from outside",
      description: "`position` puts the line where you want, and dragging still works.",
    },
    {
      name: "image-compare-photo",
      title: "On a picture",
      description: "The same photo before and after, with the names in Thai.",
    },
  ],
  "json-viewer": [
    {
      name: "json-viewer-plain",
      title: "Read only",
      description: "Without search, copy or the path.",
    },
    {
      name: "json-viewer-search",
      title: "Searching",
      description: "Opens the branches where a match is.",
    },
    {
      name: "json-viewer-controls",
      title: "Open and close all",
      description: "`expanded` is a list of paths, so your own buttons can fill it.",
    },
    {
      name: "json-viewer-pick",
      title: "Says what you picked",
      description: "`onSelect` gives the path, the value and its type.",
    },
    {
      name: "json-viewer-long",
      title: "A very long list",
      description: "`pageSize` shows 10 at a time, so 200 lines don't slow it down.",
    },
    {
      name: "json-viewer-query",
      title: "Searched from outside",
      description: "`query` can come from a button, and typing in the box still works.",
    },
  ],
  "metric-card": [
    {
      name: "metric-card-down",
      title: "A fall, and no change",
      description: "With or without the change.",
    },
    {
      name: "metric-card-row",
      title: "Four together",
      description: "Two on a phone, four when there's room.",
    },
    {
      name: "metric-card-period",
      title: "Changes with the period",
      description: "The digits roll to the new number.",
    },
  ],
  "notification-center": [
    {
      name: "notification-center-empty",
      title: "Nothing new",
      description: "What it says when the list is empty.",
    },
    {
      name: "notification-center-arrives",
      title: "A new one comes in",
      description: "The panel keeps its own list, so give it a new `key` when one arrives.",
    },
  ],
  "onboarding-checklist": [
    {
      name: "onboarding-checklist-done",
      title: "All done",
      description: "What shows once every step is finished.",
    },
    {
      name: "onboarding-checklist-fresh",
      title: "Nothing done yet",
      description: "Each step can carry its own button.",
    },
    {
      name: "onboarding-checklist-remembers",
      title: "Keeps track",
      description: "Each finished step comes back through `onCompletedChange`, ready to save.",
    },
    {
      name: "onboarding-checklist-thai",
      title: "In Thai, and it takes a moment",
      description: "An action can return a promise: the step ticks itself once that's finished.",
    },
  ],
  "reorderable-list": [
    {
      name: "reorderable-list-numbered",
      title: "Using the new order",
      description: "The list hands back its new order, written out here below it.",
    },
    {
      name: "reorderable-list-queue",
      title: "The first one is next",
      description: "In Thai: serve a customer and the rest move up.",
    },
    {
      name: "reorderable-list-save",
      title: "Saved with a button",
      description: "The buttons wake up once the order is different.",
    },
  ],
  "resizable-panels": [
    {
      name: "resizable-panels-three",
      title: "Three panels",
      description: "Each divider moves on its own, with a smallest size for each.",
    },
    {
      name: "resizable-panels-sizes",
      title: "Says the sizes",
      description:
        "`onLayoutChange` gives every width, so you can save them. The right side starts closed.",
    },
    {
      name: "resizable-panels-inbox",
      title: "An inbox",
      description: "In Thai: a list on the left and the message on the right.",
    },
  ],
  "sortable-data-table": [
    {
      name: "sortable-data-table-columns",
      title: "Custom cells",
      description: "Numbers, badges and a column that doesn't sort.",
    },
    {
      name: "sortable-data-table-empty",
      title: "Empty",
      description: "The header stays, with a message below.",
    },
    {
      name: "sortable-data-table-bulk",
      title: "Acts on what's picked",
      description: "`selectedKeys` drives the bar above the table.",
    },
    {
      name: "sortable-data-table-pages",
      title: "Many rows, a page at a time",
      description: "48 rows. Sorting works on all of them, not only the page you see.",
    },
    {
      name: "sortable-data-table-rich",
      title: "Pictures, bars and buttons",
      description: "A cell can hold anything, and still sorts by its value.",
    },
  ],
  "status-dot": [
    {
      name: "status-dot-shapes",
      title: "Shapes and tones",
      description: "Your own label and color, with a shape that works without color.",
    },
    { name: "status-dot-sizes", title: "Sizes", description: "With or without the words." },
    {
      name: "status-dot-changes",
      title: "Changes in place",
      description: "The shape turns into the next one, and `announce` reads it out.",
    },
    {
      name: "status-dot-colors",
      title: "Your own colors",
      description: "`color` takes any color when the five tones don't fit.",
    },
    {
      name: "status-dot-services",
      title: "A status page",
      description: "Name on the left, state on the right.",
    },
  ],
  timeline: [
    {
      name: "timeline-open",
      title: "Open details",
      description: "An entry can start open, in another time zone.",
    },
    {
      name: "timeline-thai",
      title: "In Thai",
      description: "`locale` writes the days and `timeZone` the hours.",
    },
    {
      name: "timeline-adding",
      title: "New ones on top",
      description: "Add an event and it slides in; a long list scrolls inside `maxHeight`.",
    },
  ],
  "tree-table": [
    {
      name: "tree-table-loading",
      title: "Loads as it opens",
      description: "Rows are fetched the first time a folder opens.",
    },
    {
      name: "tree-table-controls",
      title: "Open and close all",
      description: "`collectExpandableIds` gives every row that opens.",
    },
    {
      name: "tree-table-picked",
      title: "Adds up what's picked",
      description: "Pick a folder and everything inside it comes along.",
    },
    {
      name: "tree-table-empty",
      title: "Tall, or empty",
      description:
        "`maxHeight` scrolls the rows under the header; `emptyState` fills the gap when there are none.",
    },
  ],
  "tree-view": [
    {
      name: "tree-view-icons",
      title: "With icons",
      description: "Any icon, and the chosen row shown below.",
    },
    {
      name: "tree-view-controls",
      title: "Open and close all",
      description: "`expandedIds` lets your own button open every branch.",
    },
    {
      name: "tree-view-panel",
      title: "Beside its content",
      description: "Pick a page on the left and read it on the right.",
    },
  ],
  "activity-heatmap": [
    {
      name: "activity-heatmap-words",
      title: "Your own words and week",
      description: "Weeks start on Monday, with another unit and steps.",
    },
    {
      name: "activity-heatmap-thai",
      title: "In Thai",
      description: "`locale` writes the months, and `actions` sits beside the title.",
    },
    {
      name: "activity-heatmap-detail",
      title: "Tells about the day",
      description: "Press a square, and the line below says what happened.",
    },
  ],
  "bar-chart": [
    {
      name: "bar-chart-money",
      title: "Money, without the average",
      description: "Other labels and a shorter chart.",
    },
    {
      name: "bar-chart-switch",
      title: "Changes the period",
      description: "The bars move to their new height instead of starting over.",
    },
    {
      name: "bar-chart-hours",
      title: "Many bars",
      description: "24 hours, with a name under every sixth one.",
    },
  ],
  "brush-chart": [
    { name: "brush-chart-empty", title: "Empty", description: "Before there is any data." },
    {
      name: "brush-chart-thai",
      title: "In baht",
      description:
        "`formatTick` writes the scale; `formatValue` and `formatDate` write what you see under the pointer.",
    },
    {
      name: "brush-chart-jumps",
      title: "Jumps to a period",
      description: "Buttons set `range`; drag the small chart for anything in between.",
    },
  ],
  "donut-chart": [
    {
      name: "donut-chart-money",
      title: "Money and small parts",
      description: "Small parts fold into Other, and the legend selects.",
    },
    {
      name: "donut-chart-empty",
      title: "Thin and empty",
      description: "A thinner ring without a legend, and one with no data.",
    },
    {
      name: "donut-chart-list",
      title: "Together with a list",
      description: "Point at a row or at a slice: `activeKey` lights up both.",
    },
    {
      name: "donut-chart-hidden",
      title: "Many parts, one left out",
      description: "`maxSegments` folds the small ones into one. Press a name to bring it back.",
    },
    {
      name: "donut-chart-small",
      title: "Three small ones",
      description: "Thin rings side by side, for one number each.",
    },
  ],
  gauge: [
    {
      name: "gauge-tones",
      title: "Tones",
      description: "One color, or steps that change with the value.",
    },
    {
      name: "gauge-moves",
      title: "Moves with the value",
      description: "Drag the slider. The last 100 litres can't be used, so `min` starts there.",
    },
    {
      name: "gauge-row",
      title: "Side by side",
      description: "The same limits on all three, so the colors mean the same thing.",
    },
  ],
  "line-chart": [
    {
      name: "line-chart-linear",
      title: "Straight lines, one series",
      description: "With a filled area and values in baht.",
    },
    {
      name: "line-chart-states",
      title: "Loading and empty",
      description: "Both keep the chart's size.",
    },
    {
      name: "line-chart-follows",
      title: "The number follows",
      description: "`onActiveChange` gives the point under the pointer. Move across the chart.",
    },
    {
      name: "line-chart-switches",
      title: "Your own switches",
      description: "Three lines, and `hiddenSeries` says which ones are off.",
    },
    {
      name: "line-chart-target",
      title: "Against a target",
      description: "In Thai baht: a dashed line for the plan and a full one for what came in.",
    },
  ],
  ridgeline: [
    {
      name: "ridgeline-tight",
      title: "One picked, less overlap",
      description: "Rows further apart, with one series in focus.",
    },
    {
      name: "ridgeline-pick",
      title: "Picked with buttons",
      description: "`active` brings one row forward, and pointing at a row picks it too.",
    },
    {
      name: "ridgeline-scale",
      title: "A scale of your own",
      description: "`domain` fixes both ends, and a wider `bandwidth` smooths the hills.",
    },
    {
      name: "ridgeline-empty",
      title: "Nothing yet",
      description: "`emptyLabel` holds the place until there's data.",
    },
  ],
  "slope-chart": [
    {
      name: "slope-chart-falls",
      title: "Without ranks",
      description: "Only the lines and the change, in whole numbers.",
    },
    {
      name: "slope-chart-change",
      title: "Says the change your way",
      description: "`formatChange` writes the words at the end of each line.",
    },
    {
      name: "slope-chart-pick",
      title: "Picked from a list",
      description: "`activeKey` lights one line up and quiets the others.",
    },
    {
      name: "slope-chart-empty",
      title: "Nothing to compare",
      description: "It needs two periods; until then it says so.",
    },
  ],
  sparkline: [
    {
      name: "sparkline-tones",
      title: "Tones and a plain line",
      description:
        "The change takes the color of its meaning. Without the area, it fits a tight row.",
    },
    {
      name: "sparkline-table",
      title: "In a table",
      description: "Small enough for a row, with the numbers beside it.",
    },
    {
      name: "sparkline-card",
      title: "On a card",
      description: "Wider, and `formatValue` writes what you see under the pointer.",
    },
  ],
  streamgraph: [
    {
      name: "streamgraph-stacked",
      title: "From a flat base",
      description: '`offset="zero"` stacks from the bottom, so totals can be read.',
    },
    {
      name: "streamgraph-middle",
      title: "Around the middle",
      description: '`offset="silhouette"` spreads it evenly up and down. One topic starts hidden.',
    },
    {
      name: "streamgraph-follows",
      title: "Read out below",
      description: "`onActiveChange` gives the week and the band under the pointer.",
    },
    {
      name: "streamgraph-empty",
      title: "Nothing yet",
      description: "The same height as a full chart, so the page doesn't jump later.",
    },
  ],
  treemap: [
    {
      name: "treemap-plain",
      title: "One level, no colors",
      description: "Sizes only, for a quick comparison.",
    },
    {
      name: "treemap-focus",
      title: "Goes in and comes back",
      description: "`focus` is the box you're inside, so a button can lead back out.",
    },
    {
      name: "treemap-growth",
      title: "Up and down",
      description: "`colorDomain` sets both ends of the color, from falling to growing.",
    },
    {
      name: "treemap-empty",
      title: "Nothing yet",
      description: "One line in the middle of the empty box.",
    },
  ],
  "waffle-chart": [
    {
      name: "waffle-chart-small",
      title: "Smaller grid",
      description: "5 by 10 squares, with another part in the accent color.",
    },
    {
      name: "waffle-chart-years",
      title: "From one year to the next",
      description: "The squares change color one by one. `decimals` shows the small steps.",
    },
    {
      name: "waffle-chart-own",
      title: "A legend of your own",
      description: "In Thai: point at a name, or at a square, and both light up.",
    },
    {
      name: "waffle-chart-empty",
      title: "Nothing yet",
      description: "One line on what's missing, where the squares will be.",
    },
  ],
  pagination: [
    {
      name: "pagination-short",
      title: "Few pages",
      description: "Every number shows when they fit.",
    },
    {
      name: "pagination-list",
      title: "Under a list",
      description: "The rows change with the page, and the text says where you are.",
    },
    {
      name: "pagination-jump",
      title: "Hundreds of pages",
      description: "A field beside it goes straight to a page.",
    },
  ],
  stepper: [
    {
      name: "stepper-vertical",
      title: "Vertical, with an error",
      description: "Room for a description, and a step that needs a fix.",
    },
    {
      name: "stepper-compact",
      title: "Compact and finished",
      description: "A short form for small screens, and every step done.",
    },
    {
      name: "stepper-form",
      title: "Around a form",
      description: "One question at a time, with a way back.",
    },
    {
      name: "stepper-parcel",
      title: "Follows a parcel",
      description: "In Thai: without `onStepSelect` it only shows, nothing to press.",
    },
  ],
  "bottom-sheet": [
    {
      name: "bottom-sheet-sides",
      title: "From the left, right or top",
      description:
        "Bottom Sheet itself only rises from the bottom. For the other edges, use Sheet with `side`.",
    },
    {
      name: "bottom-sheet-heights",
      title: "Three heights",
      description: "Rests at a quarter, half or nearly full, and opens at half.",
    },
    {
      name: "bottom-sheet-actions",
      title: "List of actions",
      description: "One height, for the menu behind a row on a phone.",
    },
    {
      name: "bottom-sheet-form",
      title: "Form",
      description: "Opened from your own state, and closed once it's sent.",
    },
    {
      name: "bottom-sheet-filters",
      title: "Filters on a phone",
      description: "In Thai. Pull it up for more; the text knows how tall it is.",
    },
    {
      name: "bottom-sheet-confirm",
      title: "A quick question",
      description: "One short height, two answers within reach of the thumb.",
    },
  ],
  "hover-card": [
    {
      name: "hover-card-sides",
      title: "Sides and any content",
      description: "Opens on any side, with whatever you put in it.",
    },
    {
      name: "hover-card-profile",
      title: "A full profile",
      description: "Bio, numbers and a last line. `closeDelay` leaves time to move the pointer in.",
    },
    {
      name: "hover-card-product",
      title: "A product in a sentence",
      description: "In Thai: price and stock, without leaving the page.",
    },
  ],
  "announcement-bar": [
    {
      name: "announcement-bar-tones",
      title: "Dark, with a countdown",
      description: "Stands out more, and counts down to a date.",
    },
    {
      name: "announcement-bar-controls",
      title: "With controls",
      description: "People move between messages themselves.",
    },
    {
      name: "announcement-bar-closed",
      title: "Closed, and back again",
      description: "`open` is yours, so a button can bring it back.",
    },
    {
      name: "announcement-bar-picked",
      title: "Follows your own dots",
      description:
        "In Thai: `index` picks the message, and `onAction` knows which button was pressed.",
    },
    {
      name: "announcement-bar-ends",
      title: "When the time is up",
      description: "`onCountdownEnd` changes the message the moment the clock stops.",
    },
  ],
  "cookie-consent": [
    {
      name: "cookie-consent-corner",
      title: "In a corner",
      description: "Sits at the side of a wide page, with your own categories.",
    },
    {
      name: "cookie-consent-thai",
      title: "In Thai",
      description: "Every word comes from `labels`.",
    },
    {
      name: "cookie-consent-choice",
      title: "What people chose",
      description:
        "`onChange` gives every switch, and `preferencesOpen` lets you open the settings.",
    },
  ],
  countdown: [
    {
      name: "countdown-compact",
      title: "Compact and finished",
      description: "One line for a banner, and what shows at zero.",
    },
    {
      name: "countdown-ends",
      title: "When it reaches zero",
      description: "`onComplete` runs once. Start ten seconds and wait.",
    },
    {
      name: "countdown-sale",
      title: "On a sale card",
      description: "In Thai: the short version beside the price, until midnight.",
    },
  ],
  progress: [
    {
      name: "progress-values",
      title: "At each point",
      description: "Empty, halfway, done, and counting something other than percent.",
    },
    {
      name: "progress-files",
      title: "Several at once",
      description: "One line for each file, and the button waits for the last one.",
    },
    {
      name: "progress-goal",
      title: "Toward a goal",
      description: "In Thai baht: `max` is the goal, and the text beside it says how far.",
    },
  ],
  "usage-meter": [
    {
      name: "usage-meter-over",
      title: "Nearly full and over",
      description: "The color changes near the limit and past it.",
    },
    {
      name: "usage-meter-grows",
      title: "Fills up as you add",
      description: "In Thai: past 80% it warns, and past the limit it says by how much.",
    },
    {
      name: "usage-meter-plan",
      title: "On a plan page",
      description: "Three limits together, with the way out underneath.",
    },
  ],
  "animated-counter": [
    {
      name: "animated-counter-formats",
      title: "Decimals and units",
      description: "A suffix, decimals, and starting when it scrolls into view.",
    },
    {
      name: "animated-counter-live",
      title: "Counts while you watch",
      description: "A new order every second or so, until you stop it.",
    },
    {
      name: "animated-counter-locale",
      title: "Written the local way",
      description: "`locale` moves the commas and dots, not the number.",
    },
  ],
  "in-view-title": [
    {
      name: "in-view-title-variants",
      title: "Every style",
      description: "Press one to play it again.",
    },
    {
      name: "in-view-title-again",
      title: "Every time you scroll to it",
      description: "`once={false}` plays it again. Scroll the box down and back up.",
    },
    {
      name: "in-view-title-section",
      title: "At the top of a section",
      description: "In Thai: the title moves, the text and the button hold still.",
    },
  ],
  "slot-text": [
    {
      name: "slot-text-words",
      title: "Words",
      description: "Letters roll too, for a status or a name.",
    },
    {
      name: "slot-text-score",
      title: "A score",
      description: "Two numbers that roll on their own, `align` keeps them close to the line.",
    },
    {
      name: "slot-text-queue",
      title: "Calling a number",
      description: "In Thai: slow and with extra `spins`, like a board in a waiting room.",
    },
  ],
  "text-morph": [
    {
      name: "text-morph-number",
      title: "In a heading",
      description: "Shared letters slide to their new place.",
    },
    {
      name: "text-morph-saving",
      title: "While you write",
      description: "The word beside the title follows what's happening.",
    },
    {
      name: "text-morph-price",
      title: "A price that changes",
      description: "In Thai: only the letters that differ move.",
    },
  ],
  "text-reveal": [
    {
      name: "text-reveal-replay",
      title: "Replay",
      description: "A paragraph, played again when you press.",
    },
    {
      name: "text-reveal-order",
      title: "One after another",
      description: "A bigger `delay` on each line gives them an order.",
    },
    {
      name: "text-reveal-quote",
      title: "A quote in Thai",
      description: "Spaces and line breaks decide which words come in together.",
    },
  ],
  "text-shimmer": [
    {
      name: "text-shimmer-speed",
      title: "Speed and size",
      description: "Slower for long waits, in any text size.",
    },
    {
      name: "text-shimmer-steps",
      title: "Step by step",
      description: "Finished steps go quiet; only the one that's running shines.",
    },
    {
      name: "text-shimmer-answer",
      title: "Before an answer",
      description: "In Thai: it holds the place where the text is going to be.",
    },
  ],
  "wave-text": [
    {
      name: "wave-text-variants",
      title: "Wave and scatter",
      description: "Hover each one to play it.",
    },
    {
      name: "wave-text-played",
      title: "Played from a button",
      description: 'With `trigger="manual"` it waits for `play()`.',
    },
    {
      name: "wave-text-color",
      title: "Another color, a bigger wave",
      description: "`amplitude` is the height and `stagger` the wait between letters. Point at it.",
    },
  ],
  "comparison-table": [
    {
      name: "comparison-table-differences",
      title: "Only what differs",
      description: "Rows where everyone is equal are hidden at first.",
    },
    {
      name: "comparison-table-thai",
      title: "In Thai, and it scrolls",
      description: "`maxHeight` keeps the names of the plans in sight while the rows move.",
    },
    {
      name: "comparison-table-outside",
      title: "Switched from outside",
      description:
        "`differencesOnly` and `compareWith` are yours to keep, in the address bar for example.",
    },
  ],
  "logo-marquee": [
    {
      name: "logo-marquee-mono",
      title: "One color",
      description: "Quieter, so the logos don't compete with the page.",
    },
    {
      name: "logo-marquee-names",
      title: "Names with a mark",
      description:
        "Any single-color drawing works, and `colorIcon` is for a mark with more than one.",
    },
  ],
  "signup-form": [
    {
      name: "signup-form-error",
      title: "Server error",
      description: "What people see when the email is already taken.",
    },
    {
      name: "signup-form-details",
      title: "What it gives you",
      description:
        "`onSubmit` gets everything but asks for it only once; `onProvider` is for the buttons.",
    },
  ],
  "site-footer": [
    {
      name: "site-footer-extras",
      title: "Newsletter and status",
      description: "A sign-up field and a live status at the bottom.",
    },
    {
      name: "site-footer-thai",
      title: "In Thai, with your own links",
      description: "`legal` and `socials` replace the samples, and `onNavigate` hears every click.",
    },
    {
      name: "site-footer-row",
      title: "One row, when something is slow",
      description:
        "`minimal` for the pages of an app, and `status` in another tone with a link to the story.",
    },
  ],
  "cta-section": [
    {
      name: "cta-section-single",
      title: "One button",
      description: "Fewer choices, with your own small print.",
    },
    {
      name: "cta-section-split",
      title: "With a picture beside it",
      description: "`points` are the short reasons and `visual` can be anything you build.",
    },
    {
      name: "cta-section-closes",
      title: "A banner that can be closed",
      description: "`onDismiss` runs when someone closes it, so you can remember that.",
    },
  ],
  "faq-section": [
    {
      name: "faq-section-contact",
      title: "With a way to ask",
      description: "Several answers can stay open, and a contact line closes the list.",
    },
    {
      name: "faq-section-thai",
      title: "In Thai, one already open",
      description: "`defaultValue` lists the questions that start open.",
    },
    {
      name: "faq-section-asked",
      title: "Opened with a question",
      description:
        "`query` and `category` can come from a link, and each change comes back to you.",
    },
  ],
  "stats-band": [
    {
      name: "stats-band-short",
      title: "Two numbers",
      description: "Without charts, for a small section.",
    },
    {
      name: "stats-band-thai",
      title: "In Thai, with a title",
      description: "Three kinds of small charts. `context` shows when you point at a number.",
    },
    {
      name: "stats-band-map",
      title: "With a map",
      description: "A dot for each place, from its longitude and latitude.",
    },
  ],
  "rich-text-editor": [
    {
      name: "rich-text-editor-empty",
      title: "Empty",
      description: "A placeholder first, then / opens the list of blocks.",
    },
    {
      name: "rich-text-editor-reading",
      title: "Read only",
      description: "The same styles without the toolbar, to show what was written.",
    },
    {
      name: "rich-text-editor-count",
      title: "Counts and checks",
      description: "`onChange` gives the plain text too, so a limit is one line.",
    },
    {
      name: "rich-text-editor-output",
      title: "What you get",
      description: "The same text as HTML and as Markdown, ready to save.",
    },
    {
      name: "rich-text-editor-toolbar",
      title: "Your own buttons",
      description: "A `ref` can fill it, undo, redo and clear from outside.",
    },
  ],
  "contact-section": [
    {
      name: "contact-section-thai",
      title: "Only the form, in Thai",
      description: "Your own title and topics. `onSubmit` gets what people wrote.",
    },
    {
      name: "contact-section-channels",
      title: "Your own ways to reach you",
      description: "Each one has a line under its name and a panel beside it.",
    },
    {
      name: "contact-section-branches",
      title: "Branches and their hours",
      description: "Open or closed comes from `hours` and the clock in each place.",
    },
  ],
  "empty-states": [
    {
      name: "empty-states-retry",
      title: "Tries again",
      description: "Built from `Empty`: the button waits, then the list takes its place.",
    },
    {
      name: "empty-states-starts",
      title: "Three ways to start",
      description: "In Thai: when a new shop has nothing yet, each button is a real first step.",
    },
  ],
  "login-centered": [
    {
      name: "login-centered-signed",
      title: "Knows who signed in",
      description: "`onSignIn` gives the email, how they did it, and whether they're new.",
    },
  ],
  "page-header": [
    {
      name: "page-header-parts",
      title: "Built from parts",
      description: "A shorter one from Breadcrumb, Badge and Button, for a page with a single job.",
    },
    {
      name: "page-header-tabs",
      title: "With tabs and a search",
      description: "The search and the tabs both change what's below.",
    },
  ],
  "plan-comparison": [
    {
      name: "plan-comparison-short",
      title: "Two plans, a few lines",
      description: "Built from Table in Thai, when a full comparison is more than people need.",
    },
    {
      name: "plan-comparison-seats",
      title: "Priced by the seat",
      description: "Move the slider, and the plan that costs less is marked.",
    },
  ],

  // From beUI
  "add-to-cart": [
    {
      name: "add-to-cart-product",
      title: "On a product",
      description: "With `morphWidth` off and a width of its own, the card doesn't move. `max` stops at what's in stock.",
    },
  ],
  "click-burst": [
    {
      name: "click-burst-last",
      title: "Only the last one",
      description: "`enabled` picks the clicks that count: here, the tick that finishes the list.",
    },
  ],
  "confetti": [
    {
      name: "confetti-options",
      title: "Smaller, or in your colors",
      description: "`count` and `power` set how big it is, `colors` what it's made of.",
    },
  ],
  "delete-button": [
    {
      name: "delete-button-rows",
      title: "In a list",
      description: "Each bin names its own file. The spinner stays until `onDelete` is done.",
    },
  ],
  "follow-button": [
    {
      name: "follow-button-people",
      title: "In a list of people",
      description: "`name` says who, for people who can't see the row.",
    },
  ],
  "lock-toggle": [
    {
      name: "lock-toggle-field",
      title: "Beside a field",
      description: "Locked, the value can be read and copied but not changed.",
    },
  ],
  "pin-button": [
    {
      name: "pin-button-list",
      title: "In a list",
      description: "What's pinned moves to the top.",
    },
  ],
  "send-button": [
    {
      name: "send-button-fails",
      title: "When it doesn't go",
      description: "If `onSend` throws, the button is ready again. A toast says what happened.",
    },
  ],
  "status-icon": [
    {
      name: "status-icon-row",
      title: "Beside words",
      description: "`decorative` leaves the reading to the text next to it.",
    },
  ],
}
