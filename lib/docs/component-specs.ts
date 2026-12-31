// Detailed specs for each component, for DESIGN.md (lib/design-doc.ts). Read
// from the components' source; keep in step when a component changes.
// Sizes are at a 4px spacing base (Compact); every spacing utility scales with
// the theme's spacing (Default is 4.5px). DESIGN.md says how to convert.

export type ComponentSpec = {
  /** The registry slug. */
  slug: string
  /** Exported parts, outermost first, as they nest. */
  parts: string[]
  /** Props that pick a look: variant, size, orientation, side, align... */
  options?: {
    prop: string
    /** On which part, when not the root. */
    part?: string
    default?: string
    values: [value: string, description: string][]
  }[]
  /** Measurements as rendered: heights, widths, padding, radius, gaps, icon sizes, text size. One line each, e.g. "Default height 28px (`h-7`), 40px on touch screens". */
  measurements: string[]
  /** How each state looks, with the token or class: hover, focus-visible, disabled, invalid (aria-invalid), checked/open/active, placeholder... */
  states?: [state: string, look: string][]
  /** How it moves: the transition, its timing and its tokens (lib/docs/motion.ts). */
  motion?: string[]
  /** A short, realistic TSX usage (imports included), 5–25 lines, using the parts correctly. Prefer adapting a demo. */
  example: string
  /** When and how to use it. */
  dos: string[]
  /** Mistakes to avoid. */
  donts: string[]
  /** Keyboard, ARIA, labels, focus behavior. */
  accessibility: string[]
}

export const componentSpecs: ComponentSpec[] = [
  // Inputs
  {
    slug: "button",
    parts: ["Button"],
    options: [
      {
        prop: "variant",
        default: "default",
        values: [
          ["default", "Accent fill (`bg-primary text-primary-foreground`), for the one primary action on a surface."],
          ["secondary", "Gray fill (`bg-secondary`)."],
          ["outline", "Hairline `border-border` on `bg-card`; the quiet bordered style used for select-like triggers."],
          ["ghost", "No fill and muted text until hover (`hover:bg-accent hover:text-foreground`); toolbars and icon buttons."],
          ["destructive", "`bg-card` with a hairline border and red text (`text-destructive`), for deleting. The red stays in the words, not the fill."],
          ["link", "Accent text (`text-link`), underlined on hover."],
        ],
      },
      {
        prop: "size",
        default: "default",
        values: [
          ["default", "38px tall (`h-9.5`), 44px on touch screens."],
          ["xs", "24px tall (`h-6`), 12px text, 8px radius; hit area 40px on touch."],
          ["sm", "32px tall (`h-8`), 40px on touch; 14px icons."],
          ["lg", "42px tall (`h-10.5`), 48px on touch; for prominent calls to action."],
          ["icon", "38px square (`size-9.5`), 44px on touch."],
          ["icon-xs", "24px square (`size-6`), 8px radius, 14px icon; hit area 40px on touch."],
          ["icon-sm", "32px square (`size-8`), 40px on touch."],
          ["icon-lg", "42px square (`size-10.5`), 48px on touch; 20px icon."],
        ],
      },
    ],
    measurements: [
      "Default height 38px (`h-9.5`), 44px on touch screens (`pointer-coarse:h-11`); `sm` 32px → 40px, `lg` 42px → 48px.",
      "`xs` and `icon-xs` stay 24px; on touch an invisible `after:` margin makes the hit area 40px.",
      "Side padding: 16px (`px-4`) default, 12px (`px-3`) `sm`, 18px (`px-4.5`) `lg`, 8px (`px-2`) `xs`; the side with a `data-icon` icon is 2px tighter.",
      "Gap between icon and label: 8px (`gap-2`) default and `lg`, 6px (`gap-1.5`) `sm`, 4px (`gap-1`) `xs`.",
      "Icons 16px (`size-4`); 14px (`size-3.5`) on `xs`, `sm` and `icon-xs`; 20px (`size-5`) on `icon-lg`. An icon with its own `size-*` class keeps it.",
      "Text 13px medium (`text-sm font-medium`), no wrapping; `xs` uses 12px (`text-xs`).",
      "Radius 14px (`rounded-md`); 8px (`rounded-sm`) on `xs` and `icon-xs`.",
    ],
    states: [
      ["hover", "`default` → `bg-primary-hover`; `outline` and `destructive` → `bg-control-hover` with a darker border (`border-control-hover-border`); `ghost` → `bg-control-hover` with full `text-foreground`; `secondary` mixes in 6% foreground; `link` underlines."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only; the same on every variant."],
      ["disabled", "No pointer events. `default` and `link` fade to 52%; the others keep full opacity and turn gray (`bg-muted text-faint-foreground`; `destructive` keeps a washed-out red, `ghost` no fill)."],
      ["invalid (aria-invalid)", "`border-destructive` with a 2px `ring-destructive/20`."],
      ["open (aria-haspopup, aria-expanded)", "`default`, `secondary` and `ghost` keep their hover fill while the menu or popover they open is showing; `outline` and `destructive` rest on `bg-muted` with `border-input`. A `Collapsible` trigger doesn't: it would stay lit for as long as its content shows."],
      ["colored variants", "On `default` and `destructive`, icons take the text color; on `default`, `Kbd` keycaps turn translucent."],
    ],
    example: `import { AddIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function PageActions({ saving }: { saving: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost">Share</Button>
      <Button disabled={saving}>
        {saving ? <Spinner data-icon="inline-start" /> : <AddIcon data-icon="inline-start" />}
        New page
      </Button>
    </div>
  )
}`,
    dos: [
      "Give each surface one `default` (accent) button for its primary action; use `outline`, `ghost` or `secondary` for the others.",
      "Mark icons with `data-icon=\"inline-start\"` or `data-icon=\"inline-end\"` so the padding on that side tightens.",
      "Use `asChild` to give a link (`<a>` or Next.js `Link`) the button look.",
      "Show work in progress with `disabled` and a `Spinner` as the leading icon.",
      "Use `size=\"lg\"` for prominent calls to action and `sm`/`icon-sm` in dense toolbars and headers.",
    ],
    donts: [
      "Don't put two accent (`default`) buttons next to each other.",
      "Don't add margins or padding around icons by hand; `data-icon` and the size handle spacing.",
      "Don't make `xs` or `icon-xs` buttons bigger with padding to reach a target size; their hit area already grows.",
      "Don't ship an icon-only button without an `aria-label`.",
    ],
    accessibility: [
      "Renders a native `<button>` (no default `type`): set `type=\"button\"` inside a form unless it submits.",
      "Icon-only sizes need `aria-label`; add a `Tooltip` with the same text for sighted users.",
      "`disabled` takes it out of the tab order; the focus ring shows only on keyboard focus (`focus-visible`).",
    ],
  },
  {
    slug: "input",
    parts: ["Input"],
    measurements: [
      "Height 38px (`h-9.5`), 44px on touch screens (`pointer-coarse:h-11`); full width (`w-full`).",
      "Padding 12px horizontal (`px-3`), 4px vertical (`py-1`).",
      "Radius 14px (`rounded-md`); 1px light hairline border (`border-input`, about 1.4:1) on `bg-input-background`.",
      "Text 16px (`text-base`) below 768px, 13px (`md:text-sm`) from 768px.",
      "File inputs: the file button is 20px tall (`file:h-5`), 13px medium, no border.",
    ],
    states: [
      ["placeholder", "`text-muted-foreground`."],
      ["hover", "The border darkens to `border-faint-foreground`."],
      ["focus-visible", "The border turns `border-ring`, the accent text color. No ring is added."],
      ["invalid (aria-invalid)", "`border-destructive`, no ring."],
      ["disabled", "50% opacity on `bg-muted`, `cursor-not-allowed`, no pointer events."],
    ],
    example: `import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function WorkspaceName({ error }: { error?: string }) {
  return (
    <Field className="max-w-xs" data-invalid={!!error}>
      <FieldLabel htmlFor="workspace-name">Name</FieldLabel>
      <Input id="workspace-name" placeholder="Acme" aria-invalid={!!error} />
      {error ? (
        <FieldError>{error}</FieldError>
      ) : (
        <FieldDescription>Use your company or organization name.</FieldDescription>
      )}
    </Field>
  )
}`,
    dos: [
      "Wrap it in `Field` with a `FieldLabel` (matching `htmlFor`/`id`), plus `FieldDescription` or `FieldError`.",
      "Set `aria-invalid` on the input (and `data-invalid` on the `Field`) when the value is wrong.",
      "Limit its width with the container or a class such as `max-w-xs`; it fills its parent.",
      "Use `InputGroup` for leading icons, suffixes, keycaps or inline buttons.",
    ],
    donts: [
      "Don't darken or thicken the border to make the field stand out; the light hairline is deliberate, the label identifies the field and focus draws the accent edge.",
      "Don't use the placeholder as the only label.",
      "Don't position icons over the input by hand; use `InputGroup`.",
    ],
    accessibility: [
      "Every input needs a label: `FieldLabel htmlFor` or, without visible text, `aria-label`.",
      "`aria-invalid` drives the error style; pair it with `FieldError`, which has `role=\"alert\"`.",
      "Focus turns the border to the accent color (`border-ring`) on `focus-visible`.",
    ],
  },
  {
    slug: "input-group",
    parts: [
      "InputGroup",
      "InputGroupInput",
      "InputGroupTextarea",
      "InputGroupAddon",
      "InputGroupText",
      "InputGroupButton",
    ],
    options: [
      {
        prop: "align",
        part: "InputGroupAddon",
        default: "inline-start",
        values: [
          ["inline-start", "Before the control (`order-first`), 12px from the left edge."],
          ["inline-end", "After the control (`order-last`), 12px from the right edge."],
          ["block-start", "A full-width row above the control; the group grows to fit (`h-auto flex-col`)."],
          ["block-end", "A full-width row below the control; the group grows to fit."],
        ],
      },
      {
        prop: "size",
        part: "InputGroupButton",
        default: "xs",
        values: [
          ["xs", "24px tall (`h-6`), 8px padding, 14px icons, corners concentric with the field."],
          ["sm", "28px tall (`h-7`), 10px padding."],
          ["icon-xs", "24px square (`size-6`), corners concentric with the field."],
          ["icon-sm", "28px square (`size-7`)."],
        ],
      },
    ],
    measurements: [
      "Group height 38px (`h-9.5`), 44px on touch screens (`pointer-coarse:h-11`); with a textarea or a block addon it grows (`h-auto`).",
      "Radius 14px (`rounded-md`), light hairline `border-input` on `bg-input-background`, like `Input`.",
      "Inline addons sit 12px from the edge (`pl-3`/`pr-3`), a button 6px; the input's padding on that side drops to 6px (`pl-1.5`/`pr-1.5`).",
      "Block addons: 12px horizontal padding (`px-3`), 10px from the top or bottom edge.",
      "Addon text 13px medium in `text-icon`; addon icons 16px (`size-4`).",
      "`InputGroupText`: 13px regular `text-muted-foreground`, 16px icons.",
      "`InputGroupButton` is a `ghost` Button that keeps its size on touch screens (24px for `xs` and `icon-xs`, 28px for `sm` and `icon-sm`); the 44px group around it gives the room.",
      "`InputGroupTextarea`: 8px vertical padding (`py-2`), no resize handle.",
    ],
    states: [
      ["hover", "The border turns `border-foreground`."],
      ["focus-visible", "When the control has focus the whole group turns `border-ring` and the icon before it `text-link`."],
      ["invalid (aria-invalid)", "Any part with `aria-invalid=\"true\"` turns the group `border-destructive`."],
      ["disabled", "A disabled control dims the whole group to 50% (`has-disabled:opacity-50`)."],
      ["placeholder", "`text-muted-foreground` (from `Input`)."],
      ["addon click", "Clicking an addon anywhere but on a button focuses the input."],
    ],
    example: `import { CopyIcon, MagnifierIcon } from "@solar-icons/react/linear"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { KbdGroup } from "@/components/ui/kbd"

export function SearchAndLink() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupInput placeholder="Search or ask" aria-label="Search" />
        <InputGroupAddon>
          <MagnifierIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <KbdGroup keys={["mod", "K"]} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="https://acme.example.site" aria-label="Public link" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy link"><CopyIcon /></InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}`,
    dos: [
      "Put `InputGroupAddon` after the input in the markup; `align` decides where it shows.",
      "Use `InputGroupText` for suffixes and prefixes such as `.example.site`, `KbdGroup` for shortcut hints and `Badge` for status.",
      "Use `InputGroupButton` (`icon-xs` for a single icon) for inline actions such as copy or clear.",
      "Set the width on `InputGroup` (for example `max-w-60`); it fills its parent.",
    ],
    donts: [
      "Don't put a plain `Input` inside; `InputGroupInput` drops its own border so the group draws it.",
      "Don't use a regular `Button` in an addon; `InputGroupButton` is sized to fit the field.",
      "Don't darken the hairline border; focus draws the accent edge.",
    ],
    accessibility: [
      "`InputGroup` and each addon have `role=\"group\"`; the input still needs its own label (`aria-label`, or `FieldLabel htmlFor` pointing at the `InputGroupInput` id).",
      "Icon-only `InputGroupButton`s need `aria-label`; they default to `type=\"button\"`, so they never submit a form.",
      "Addon icons are decorative; don't rely on them to explain the field.",
    ],
  },
  {
    slug: "textarea",
    parts: ["Textarea"],
    measurements: [
      "At least 110px tall (`min-h-27.5`) and grows with its content (`field-sizing-content`); full width.",
      "Padding 12px on every side (`px-3 py-3`).",
      "Radius 14px (`rounded-md`); light hairline `border-input` on `bg-input-background`.",
      "Text 16px (`text-base`) below 768px, 13px (`md:text-sm`) from 768px.",
    ],
    states: [
      ["placeholder", "`text-muted-foreground`."],
      ["hover", "The border turns `border-foreground`."],
      ["focus-visible", "The border turns `border-ring`, the accent text color. No ring is added."],
      ["invalid (aria-invalid)", "`border-destructive`, no ring."],
      ["disabled", "60% opacity on `bg-muted`, `cursor-not-allowed`."],
    ],
    example: `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export function FeedbackField() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
      <Textarea id="feedback" placeholder="Tell us what you think…" />
      <FieldDescription>We read every message.</FieldDescription>
    </Field>
  )
}`,
    dos: [
      "Use it for text that may run to several lines, inside a `Field` with a label.",
      "Cap the growth with a `max-h-*` class when long text shouldn't push the layout.",
      "Use `InputGroupTextarea` inside an `InputGroup` when it needs addons such as a send button.",
    ],
    donts: [
      "Don't use it for single-line values; use `Input`.",
      "Don't darken the hairline border; the label and focus edge identify the field.",
    ],
    accessibility: [
      "Label it with `FieldLabel htmlFor` or `aria-label`.",
      "Set `aria-invalid` for errors and show the message in `FieldError`.",
    ],
  },
  {
    slug: "field",
    parts: [
      "FieldSet",
      "FieldLegend",
      "FieldGroup",
      "Field",
      "FieldContent",
      "FieldLabel",
      "FieldTitle",
      "FieldDescription",
      "FieldError",
      "FieldSeparator",
    ],
    options: [
      {
        prop: "orientation",
        part: "Field",
        default: "vertical",
        values: [
          ["vertical", "Label, control and description stacked, 8px apart."],
          ["horizontal", "A settings row: `FieldContent` (label and description) on the left, the control on the right, 12px apart; a leading checkbox or radio aligns to the top."],
          ["responsive", "Stacked until the surrounding `FieldGroup` is 448px wide (`@md`), then a horizontal row."],
        ],
      },
      {
        prop: "variant",
        part: "FieldLegend",
        default: "legend",
        values: [
          ["legend", "Settings section heading: 16px medium over a full-width divider (`border-b`, 12px padding and margin below)."],
          ["label", "13px medium, 6px below; for a small group title such as a radio group's question."],
        ],
      },
    ],
    measurements: [
      "`FieldSet`: 16px between children (`gap-4`), 12px when it holds a checkbox or radio group.",
      "`FieldLegend` (`legend`): 16px medium (`text-base font-medium`), divider below with 12px space each side (`pb-3 mb-3`).",
      "`FieldGroup`: 24px between fields (`gap-6`); a nested `FieldGroup` uses 16px.",
      "`Field`: 8px gap (`gap-2`) vertical, 12px (`gap-3`) horizontal.",
      "`FieldContent`: 2px between label and description (`gap-0.5`).",
      "`FieldLabel` and `FieldTitle`: 13px medium; `FieldDescription`: 12px (`text-xs`) `text-muted-foreground`; `FieldError`: 12px `text-destructive`.",
      "`FieldSeparator`: a 20px tall (`h-5`) hairline row, with optional 12px muted text centered on it.",
      "Choice card: a `FieldLabel` wrapping a `Field` becomes a bordered card with 20px radius (`rounded-lg`) and 16px padding (`p-4`) on the inner field.",
    ],
    states: [
      ["invalid", "`data-invalid` on `Field` turns its text `text-destructive`; also set `aria-invalid` on the control."],
      ["disabled", "`data-disabled` on `Field` dims labels to 50%; a disabled checkbox in the field dims too."],
      ["choice card checked", "`border-primary` with `bg-info`."],
      ["choice card hover / focus", "Hover `bg-muted`; keyboard focus inside draws the focus outline (`outline-focus`) around the card."],
    ],
    motion: [
      "When a field turns invalid (`data-invalid` from false to true), its control shakes right, left and back over 280ms (`--shake-*`). A field rendered invalid doesn't shake.",
      "`FieldError` fades in over 280ms (`--revert-dur`).",
      "Validate on submit and clear the error as the user types, so the next failed submit shakes again.",
    ],
    example: `import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function BillingForm() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="form-name">Name</FieldLabel>
        <Input id="form-name" defaultValue="Acme" />
        <FieldDescription>Shown in the sidebar and in emails.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="form-email">Billing email</FieldLabel>
        <Input id="form-email" defaultValue="finance@" aria-invalid />
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="form-guests" defaultChecked />
        <FieldLabel htmlFor="form-guests" className="font-normal">Allow members to invite guests</FieldLabel>
      </Field>
    </FieldGroup>
  )
}`,
    dos: [
      "Use one `Field` per control, with a `FieldLabel` whose `htmlFor` matches the control's `id`.",
      "Build a settings section as `FieldSet` > `FieldLegend` > `FieldGroup` of `orientation=\"horizontal\"` fields, each with `FieldContent` on the left and a `Switch` or `Select` on the right.",
      "For a checkbox or radio row, put the control first and the label after it; the demos use `className=\"font-normal\"` on a label without a description.",
      "Pass `errors={[{ message }]}` to `FieldError` to show validation messages; duplicates are dropped and several become a list.",
    ],
    donts: [
      "Don't use the `legend` variant for small group titles; use `variant=\"label\"`.",
      "Don't put the description inside the label; use `FieldDescription`.",
      "Don't hand-roll label/description spacing with margins; the gaps come from the parts.",
    ],
    accessibility: [
      "`FieldSet` and `FieldLegend` are a native `<fieldset>` and `<legend>`, so a group of checkboxes or radios gets a name.",
      "`Field` has `role=\"group\"`, except inside a `FieldLabel`: there it's a choice card, and its words are the control's name. `FieldError` has `role=\"alert\"`, so new errors are announced.",
      "Inside a `Field`, the control's `aria-describedby` points at the `FieldDescription` and, while it shows, the `FieldError`, so screen readers read them with the control (`Input`, `Textarea`, `SelectTrigger`, `Checkbox`, `Switch`, `RadioGroup`). Ids you pass are kept first.",
      "`FieldLabel` is a `<label>`: clicking it focuses or toggles the control named by `htmlFor`.",
    ],
  },
  {
    slug: "checkbox",
    parts: ["Checkbox"],
    measurements: [
      "Box 18px (`size-4.5`), 20px on touch screens (`pointer-coarse:size-5`).",
      "Radius 5px; 1px border in `border-input` on `bg-card`.",
      "Check icon 10px (`size-2.5`), stroke 2.5.",
      "Invisible hit area 12px wider each side and 8px taller each side (`after:-inset-x-3 after:-inset-y-2`).",
    ],
    states: [
      ["hover (unchecked)", "The border darkens to `border-muted-foreground`; the box dips to 95% while pressed."],
      ["checked", "`bg-primary` with `border-primary` and a `text-primary-foreground` check; hover changes nothing."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only."],
      ["invalid (aria-invalid)", "`border-destructive` with a 2px `ring-destructive/20`."],
      ["disabled", "50% opacity, `cursor-not-allowed`."],
    ],
    motion: [
      "Checking fills the box over 140ms (`--check-box`) as the check draws itself over 240ms (`--check-draw`); unchecking erases it in 140ms (`--check-uncheck`).",
    ],
    example: `import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"

export function DigestOption() {
  return (
    <Field orientation="horizontal">
      <Checkbox id="email-digest" />
      <FieldContent>
        <FieldLabel htmlFor="email-digest">Email digests</FieldLabel>
        <FieldDescription>A daily summary of updates in pages you follow.</FieldDescription>
      </FieldContent>
    </Field>
  )
}`,
    dos: [
      "Place it first in a horizontal `Field`, followed by its `FieldLabel` or a `FieldContent` with label and description.",
      "Control it with `checked` and `onCheckedChange`, or leave it uncontrolled with `defaultChecked`.",
      "Mark a disabled row with `data-disabled` on the `Field` as well as `disabled` on the checkbox.",
    ],
    donts: [
      "Don't use it for a setting that applies at once; that's a `Switch`.",
      "Don't leave it without a label.",
    ],
    accessibility: [
      "Radix renders a `button` with `role=\"checkbox\"` and `aria-checked`; Space toggles it.",
      "Name it with `FieldLabel htmlFor` (or `aria-label`).",
    ],
  },
  {
    slug: "radio-group",
    parts: ["RadioGroup", "RadioGroupItem"],
    measurements: [
      "Item 18px circle (`size-4.5`), 20px on touch screens; 1px `border-input` on `bg-card`.",
      "Checked dot 7px in `bg-primary-foreground`; it grows in with the fill.",
      "Group is a grid with 10px between items (`gap-2.5`); the demo uses `gap-4` for items with descriptions.",
      "Invisible hit area 12px wider and 8px taller each side, like the checkbox.",
    ],
    states: [
      ["hover (unchecked)", "The border darkens to `border-muted-foreground`; the circle dips to 95% while pressed."],
      ["checked", "`bg-primary` and `border-primary` with a white dot; hover changes nothing."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only."],
      ["invalid (aria-invalid)", "`border-destructive` with a 2px `ring-destructive/20`."],
      ["disabled", "50% opacity, `cursor-not-allowed`."],
    ],
    example: `import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const levels = [
  { value: "edit", label: "Can edit", description: "Edit and comment." },
  { value: "view", label: "Can view", description: "Read only." },
]

export function AccessLevel() {
  return (
    <RadioGroup defaultValue="edit" aria-label="Access level" className="max-w-xs gap-4">
      {levels.map((level) => (
        <Field key={level.value} orientation="horizontal">
          <RadioGroupItem value={level.value} id={"access-" + level.value} />
          <FieldContent>
            <FieldLabel htmlFor={"access-" + level.value}>{level.label}</FieldLabel>
            <FieldDescription>{level.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}`,
    dos: [
      "Use it to pick exactly one of a short list of options that should all stay visible.",
      "Wrap each item in a horizontal `Field` with its label (and description) after it.",
      "Set `defaultValue` or `value` so one option is selected.",
    ],
    donts: [
      "Don't use it for long lists; use `Select`.",
      "Don't use it for on/off choices; use `Switch` or `Checkbox`.",
    ],
    accessibility: [
      "Radix gives the group `role=\"radiogroup\"`; Tab reaches the selected item and the arrow keys move and select.",
      "Name the group with `aria-label`, or put it in a `FieldSet` with a `FieldLegend`.",
      "Label each item with `FieldLabel htmlFor`.",
    ],
  },
  {
    slug: "switch",
    parts: ["Switch"],
    options: [
      {
        prop: "size",
        default: "default",
        values: [
          ["default", "42×24px track (`w-10.5 h-6`) with an 18px thumb, on every screen."],
          ["sm", "32×18px track (`w-8 h-4.5`) with a 12px thumb, on every screen."],
        ],
      },
    ],
    measurements: [
      "Default track 42×24px; `sm` 32×18px. Neither changes on touch screens.",
      "Fully round (`rounded-full`) with a 3px transparent border; the white thumb has a hairline and a soft shadow.",
      "Invisible hit area 4px wider and 12px taller each side (`after:-inset-x-1 after:-inset-y-3`).",
    ],
    states: [
      ["off", "`bg-switch-background`, a step darker on hover (Arc's `#d7d7d7`)."],
      ["on", "`bg-primary`; the thumb sits on the right."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only."],
      ["invalid (aria-invalid)", "2px `ring-destructive/30`."],
      ["disabled", "50% opacity, `cursor-not-allowed`."],
    ],
    motion: [
      "Flipping it slides the thumb over 240ms on a spring that settles without a bounce (`--toggle-dur`, `--toggle-ease`) while the track color crossfades over 180ms (`--toggle-track`). Nothing moves on page load.",
    ],
    example: `import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export function WeekStartSetting() {
  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="week-monday">Start week on Monday</FieldLabel>
        <FieldDescription>Changes how calendars are laid out.</FieldDescription>
      </FieldContent>
      <Switch id="week-monday" />
    </Field>
  )
}`,
    dos: [
      "Use it for settings that take effect immediately, on the right of a horizontal `Field`.",
      "Use `size=\"sm\"` only in dense spots; the default grows on touch screens and `sm` doesn't.",
    ],
    donts: [
      "Don't use it for choices that only apply after a Save button; use `Checkbox`.",
      "Don't add on/off text inside or next to it.",
    ],
    accessibility: [
      "Radix renders a `button` with `role=\"switch\"` and `aria-checked`; Space and Enter toggle it.",
      "Name it with `FieldLabel htmlFor` or `aria-label`.",
    ],
  },
  {
    slug: "select",
    parts: [
      "Select",
      "SelectTrigger",
      "SelectValue",
      "SelectContent",
      "SelectGroup",
      "SelectLabel",
      "SelectItem",
      "SelectSeparator",
      "SelectScrollUpButton",
      "SelectScrollDownButton",
    ],
    options: [
      {
        prop: "size",
        part: "SelectTrigger",
        default: "default",
        values: [
          ["default", "38px tall (`h-9.5`), 44px on touch screens."],
          ["sm", "32px tall (`h-8`), 40px on touch; 10px left and 8px right padding."],
        ],
      },
      {
        prop: "position",
        part: "SelectContent",
        default: "popper",
        values: [
          ["popper", "The list opens 4px below the trigger, edge to edge with it."],
          ["item-aligned", "The list opens over the trigger with the selected item lined up on it."],
        ],
      },
      {
        prop: "align",
        part: "SelectContent",
        default: "start",
        values: [
          ["start", "Aligns the list's start edge with the trigger."],
          ["center", "Centers the list on the trigger."],
          ["end", "Aligns the list's end edge with the trigger; the settings demo uses it for a right-hand control."],
        ],
      },
    ],
    measurements: [
      "Trigger height 38px (`h-9.5`), 44px on touch screens; `sm` 32px, 40px on touch. Width fits the value (`w-fit`); set one such as `w-44` for a stable width.",
      "Trigger padding 12px left, 10px right (`pl-3 pr-2.5`); 8px gap; 13px text; 12px chevron in `text-soft-foreground`.",
      "Trigger radius 14px (`rounded-md`), light hairline `border-input` on `bg-input-background`.",
      "Menu as wide as the trigger, at least 144px; 6px padding (`p-1.5`), radius 20px (`rounded-xl`), `shadow-popover`; scrolls past 320px or the space available.",
      "Items 36px tall (`min-h-9`), 44px on touch screens; 10px left padding and 34px right padding for the 16px check, which sits 10px from the right; corners concentric with the menu (`rounded-(--radius-option)`, 13px); 13px text, icons in `text-muted-foreground`.",
      "`SelectLabel` 12px medium `text-muted-foreground`; `SelectSeparator` a 1px `bg-border/60` line, 4px in from the rows, with 4px above and below.",
    ],
    states: [
      ["placeholder", "`text-muted-foreground` while no value is chosen."],
      ["hover (trigger)", "`bg-muted`."],
      ["focus-visible (trigger)", "The border turns `border-ring`; it stays so while the menu is open, and the chevron turns over. The keyboard also draws the focus outline."],
      ["invalid (aria-invalid)", "`border-destructive`, no ring."],
      ["disabled", "Trigger 50% opacity, `cursor-not-allowed`; disabled items 40%."],
      ["highlighted item", "One `bg-accent` shape (`MenuHighlight`) glides behind the row under the pointer, and jumps for the keyboard; the cursor is a pointer. The selected item sits on an accent tint (`bg-info`) with a `text-link` check on the right."],
    ],
    motion: [
      "The list grows from the trigger: scales up from 97% with a fade over 140ms while it travels 5px off the trigger, and shrinks to 98.5% as it fades out over 80ms (`menu-pop`, `--dropdown-*`). The origin and direction follow the side it opens on. The item-aligned position doesn't animate.",
    ],
    example: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function LanguageSelect() {
  return (
    <Select defaultValue="en">
      <SelectTrigger aria-label="Language" className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Language</SelectLabel>
          <SelectItem value="en">English (US)</SelectItem>
          <SelectItem value="th">ภาษาไทย</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}`,
    dos: [
      "Use it to choose one value from a list too long for a radio group.",
      "Add `align=\"end\"` on `SelectContent` for a control on the right of a settings row.",
      "Give the trigger a `placeholder` through `<SelectValue placeholder=\"…\" />` when there is no default.",
    ],
    donts: [
      "Don't use it for actions; use `DropdownMenu`.",
      "Don't darken the trigger's hairline border.",
    ],
    accessibility: [
      "Name the trigger: put the `FieldLabel htmlFor` id on `SelectTrigger`, or give it `aria-label`.",
      "Radix: Space, Enter or the arrow keys open it; arrows move, typing jumps to a match, Enter selects, Escape closes and focus returns to the trigger.",
    ],
  },
  {
    slug: "filter-menu",
    parts: ["FilterMenu", "FilterToggle"],
    measurements: [
      "The height of a `sm` button: 32px (`h-8`), 40px on touch screens; 13px medium, 8px between filters in a row.",
      "The menu is at least 240px wide (`min-w-60`) with 6px padding; rows are 36px (`min-h-9`), 44px on touch screens, with 10px at the sides and between the box, the icon and the words.",
      "Counts sit at the right edge, 12px `text-muted-foreground` with tabular figures; a `note` is the same size, 6px after the label.",
      "The cross is 24px (`size-6`) with a 14px icon, 36px on touch screens, 4px from the button's right edge.",
      "The ticked names are cut off after 208px (`max-w-52`).",
    ],
    states: [
      ["off", "An outline button: the icon in `text-icon`, the label, and an arrow that turns while the menu is open. Every option shows an empty box."],
      ["on", "`bg-info` with a `border-link/20` hairline; the label in normal weight, then \"·\" and the names in `text-link`; the cross replaces the arrow, and the menu ends in a row that says what the cross does (`clearLabel`)."],
      ["three or more ticked", "\"3 selected\" in place of the names; change the words with `some`."],
      ["an option with a count of 0", "Muted words; it can still be ticked."],
      ["`FilterToggle` pressed", "The same fill with all its words in `text-link`, and `aria-pressed`."],
    ],
    example: `"use client"

import * as React from "react"
import { CheckCircleIcon } from "@solar-icons/react/linear"

import { FilterMenu, FilterToggle } from "@/components/ui/filter-menu"

const statuses = [
  { value: "open", label: "Open" },
  { value: "review", label: "In review" },
  { value: "done", label: "Done" },
]

export function TaskFilters() {
  const [status, setStatus] = React.useState<string[]>([])
  const [mine, setMine] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterMenu
        label="Status"
        icon={<CheckCircleIcon />}
        options={statuses}
        value={status}
        onValueChange={setStatus}
      />
      <FilterToggle pressed={mine} onPressedChange={setMine}>
        Mine
      </FilterToggle>
    </div>
  )
}`,
    dos: [
      "Put the filters that are used most first, and at most four in a row.",
      "Give each option a `count` of what it would leave with the other filters as they are.",
      "Say how many rows are left next to the filters or under the list.",
      "Offer a way back in the empty state: \"Show all tasks\".",
    ],
    donts: [
      "Don't use it for a value in a form; use `Select`.",
      "Don't use it to switch between views of a page; use `Tabs` or `SegmentedControl`.",
      "Don't hide options that would leave nothing; a count of 0 says so.",
    ],
    accessibility: [
      "The button's name is the label and what's ticked: \"Status · Open\". The menu holds `menuitemcheckbox` items and stays open while ticking.",
      "The cross is its own button after it, named \"Clear Status\"; translate it with `clearLabel`.",
      "`FilterToggle` is a button with `aria-pressed`.",
    ],
  },
  {
    slug: "date-picker",
    parts: ["DatePicker", "DateCalendar"],
    options: [
      {
        prop: "precision",
        default: "day",
        values: [
          ["day", "A day. The month and the year on top each open all of them."],
          ["month", "A month, from twelve at once; the value is its first day."],
          ["year", "A year, from a list to scroll; the value is January 1."],
        ],
      },
      {
        prop: "startWith",
        default: "the precision",
        values: [
          ["year", "While it's empty it asks for the year, then the month, then the day; for birthdays."],
          ["month", "The month first, then the day."],
        ],
      },
    ],
    measurements: [
      "The field is an `InputGroup`: 38px tall, 44px on touch screens, a calendar icon at the start and a cross or an arrow at the end.",
      "The calendar is 252px wide (`w-63`) with 12px padding in its popover; its body is always 244px tall, so nothing jumps between days, months and years.",
      "Days are 36px circles (`--date-day`) under a 28px row of weekdays; always six weeks. In a window under 760px high, with a mouse, the days of a `DatePicker` are 32px and its calendar stays on screen.",
      "Months are three to a row, 40px tall; years five to a row, 32px tall, so each column keeps its last digit.",
      "Without `min` and `max` the years go from 100 years back to 20 ahead.",
    ],
    states: [
      ["picked", "`bg-primary text-primary-foreground`, medium."],
      ["today, this month, this year", "Medium, with a 4px dot under it."],
      ["of the month before or after", "`text-muted-foreground`; it can still be picked."],
      ["can't be picked", "`text-faint-foreground` and `aria-disabled`; no hover."],
      ["month or year open", "Its button on top gets `bg-info text-info-foreground` and its arrow turns up."],
      ["not picked yet", "With `startWith`, the buttons on top say \"Month\" and \"Year\" until each is picked."],
      ["can't be read", "What was typed stays, the field turns `aria-invalid`, and a 12px line in `text-destructive` shows how to type it, or says that there's no such day: in the calendar while it's open, under the field after."],
    ],
    motion: [
      "Going from years to months to days zooms in (from 90%), going back zooms out (from 110%), over 220ms with `ease-smooth-out`.",
      "Another month or year slides in 16px from the side it was on.",
      "Nothing moves with reduced motion.",
    ],
    example: `"use client"

import * as React from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldLabel } from "@/components/ui/field"

export function BirthdayField() {
  const [born, setBorn] = React.useState<Date>()

  return (
    <Field>
      <FieldLabel htmlFor="birthday">Date of birth</FieldLabel>
      <DatePicker
        id="birthday"
        name="birthday"
        startWith="year"
        value={born}
        onValueChange={setBorn}
      />
    </Field>
  )
}`,
    dos: [
      "Use `startWith=\"year\"` for a date far from today, such as a birthday.",
      "Set `min` and `max` when only some dates make sense; the list of years gets as short.",
      "Give it the `locale` of the page. Thai shows Buddhist years and reads both counts.",
      "Say in the placeholder what an empty field means: \"No end date\".",
    ],
    donts: [
      "Don't use it for a start and an end picked together; use the `date-range-picker` of `components/arc`.",
      "Don't ask for a whole day when a month or a year is enough; set `precision`.",
      "Don't put a second line about the format under the field; the calendar says how to type it.",
    ],
    accessibility: [
      "The field is a `combobox` that opens a `dialog`; label it with a `FieldLabel` and its `id`. Opening it with the mouse leaves the keys in the field, to type.",
      "Down Arrow opens the calendar and goes into it. Arrows move by one or by a row, Home and End to the ends of a row, Page Up and Page Down by a month (with Shift by a year), by a year between months, and by ten between years.",
      "Enter takes what was typed or the date under the keys; Escape closes and puts back what was there. The keys go back to the field.",
      "Each day is a `gridcell` named with its whole date; today has `aria-current=\"date\"`. Another month is said aloud.",
      "On touch screens the first tap opens the calendar without the keyboard, the second one brings it.",
    ],
  },
  {
    slug: "label",
    parts: ["Label"],
    measurements: [
      "Text 13px medium (`text-sm font-medium`), `leading-snug`, `text-foreground`.",
      "Flex row with 8px gap (`gap-2`) for an inline icon or control.",
    ],
    states: [
      ["disabled", "50% opacity and `cursor-not-allowed` when the control before it is disabled (`peer-disabled`), or inside a `data-disabled` group."],
    ],
    example: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function TermsCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept the terms of service</Label>
    </div>
  )
}`,
    dos: [
      "Inside forms, use `FieldLabel` in a `Field`; reach for `Label` for a standalone pair.",
      "Always set `htmlFor` to the control's `id`.",
    ],
    donts: [
      "Don't use it as a general text style; it's for naming a control.",
    ],
    accessibility: [
      "Radix renders a `<label>`; clicking it focuses or toggles its control.",
      "The disabled style relies on `peer-disabled`, so the control must come before the label in the markup.",
    ],
  },
  // Display
  {
    slug: "badge",
    parts: ["Badge", "BadgeCount", "BadgeDot"],
    options: [
      {
        prop: "variant",
        default: "default",
        values: [
          ["default", "Gray (`bg-muted text-muted-foreground`) with a `border-border` hairline, for labels such as Beta."],
          ["secondary", "`bg-secondary text-secondary-foreground`, no border."],
          ["solid", "Accent fill (`bg-primary text-primary-foreground`), no border, for counts."],
          ["info", "Accent tint (`bg-info text-info-foreground`), for New."],
          ["success", "Green tint (`bg-success text-success-foreground`); colors a `BadgeDot` green. For Live."],
          ["warning", "Amber tint (`bg-warning text-warning-foreground`), for Pending."],
          ["destructive", "`bg-tag-red text-destructive`, for Failed."],
          ["outline", "Hairline `border-input` with `text-muted-foreground`, for Draft."],
          ["gray", "Tag color: `bg-tag-gray text-tag-gray-foreground`."],
          ["brown", "Tag color: `bg-tag-brown text-tag-brown-foreground`."],
          ["orange", "Tag color: `bg-tag-orange text-tag-orange-foreground`."],
          ["yellow", "Tag color: `bg-tag-yellow text-tag-yellow-foreground`."],
          ["green", "Tag color: `bg-tag-green text-tag-green-foreground`."],
          ["blue", "Tag color: `bg-tag-blue text-tag-blue-foreground`."],
          ["purple", "Tag color: `bg-tag-purple text-tag-purple-foreground`."],
          ["pink", "Tag color: `bg-tag-pink text-tag-pink-foreground`."],
          ["red", "Tag color: `bg-tag-red text-tag-red-foreground`."],
        ],
      },
    ],
    measurements: [
      "Height 22px (`h-5.5`); padding 8px (`px-2`), 6px on the side of a `data-icon` icon.",
      "Text 12px medium (`text-xs`).",
      "Fully round (`rounded-full`) with a 1px border at 18% of the text color; 4px gap; icons forced to 14px (`size-3.5!`).",
      "`BadgeCount`: 20px tall and at least as wide, so one digit is a circle; 12px medium digits on the text color at 6%, which shows on gray and on white.",
      "`BadgeDot` 6px circle (`size-1.5`) in the text color.",
    ],
    states: [
      ["link hover", "Rendered as a link with `asChild`, it darkens slightly (`brightness-95`); `outline` gets `bg-accent`."],
      ["`info` in a selected table row", "`bg-card`: the row has the tint already."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only (when it's a link)."],
    ],
    example: `import { Badge, BadgeDot } from "@/components/ui/badge"

export function DomainStatus({ live }: { live: boolean }) {
  return live ? (
    <Badge variant="success">
      <BadgeDot />
      Live
    </Badge>
  ) : (
    <Badge variant="warning">Verifying</Badge>
  )
}`,
    dos: [
      "Use the status variants for state (`info` New, `success` Live, `warning` Pending, `destructive` Failed, `outline` Draft) and the nine tag colors for user-defined tags.",
      "Add `BadgeDot` before the text for a live status.",
      "Use `asChild` to make a badge a link.",
    ],
    donts: [
      "Don't use a badge as a button.",
      "Don't rely on color alone; the text must say the status.",
      "Don't size badges up for headings; they're 22px chips.",
    ],
    accessibility: [
      "A plain `<span>`; screen readers read its text. `BadgeDot` is `aria-hidden`.",
    ],
  },
  {
    slug: "kbd",
    parts: ["KbdGroup", "Kbd"],
    measurements: [
      "Keycap 20px tall (`h-5`), at least 20px wide (`min-w-5`), 4px padding (`px-1`).",
      "Radius 6px; 1px `border-input` border, 2px at the bottom (`border-b-2`); `bg-card`.",
      "Text 11px medium (`text-2xs`) in `text-muted-foreground`, UI font; icons 12px.",
      "`KbdGroup` puts 4px between keycaps (`gap-1`).",
    ],
    states: [
      ["in a tooltip", "Inverts: `border-background/25 bg-background/10 text-background/80`."],
      ["on a default button", "Translucent: border at 30% and fill at 15% of the button's text color."],
    ],
    example: `import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function Shortcuts() {
  return (
    <div className="flex items-center gap-3">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        Search the workspace <KbdGroup keys={["mod", "K"]} />
      </p>
      <Kbd>Esc</Kbd>
      <Button>
        Save
        <KbdGroup keys={["mod", "S"]} />
      </Button>
    </div>
  )
}`,
    dos: [
      "Write shortcuts once with `KbdGroup keys`: `keys={[\"mod\", \"K\"]}` reads ⌘ K on a Mac and Ctrl K elsewhere; `ctrl`, `alt` and `shift` use the Mac symbols on a Mac.",
      "Use a single `Kbd` for one key such as Esc or Enter.",
      "Put keycaps after the label in a `Button`, a `TooltipContent` or an `InputGroupAddon align=\"inline-end\"`.",
    ],
    donts: [
      "Don't join keys with + inside one `Kbd`; each key gets its own keycap.",
      "Don't hard-code ⌘ or Ctrl; use `mod`.",
    ],
    accessibility: [
      "Renders `<kbd>` elements (a group is a `<kbd>` of `<kbd>`s), not focusable and not selectable.",
      "The page first renders the Ctrl version and switches to Mac symbols after it loads.",
      "A shortcut shown only in a tooltip is extra; the button still needs its `aria-label`.",
    ],
  },
  {
    slug: "avatar",
    parts: [
      "AvatarGroup",
      "Avatar",
      "AvatarImage",
      "AvatarFallback",
      "AvatarBadge",
      "AvatarGroupCount",
    ],
    options: [
      {
        prop: "size",
        default: "default",
        values: [
          ["xs", "20px (`size-5`), 11px initials."],
          ["sm", "24px (`size-6`), 12px initials."],
          ["default", "32px (`size-8`), 12px initials."],
          ["lg", "40px (`size-10`), 12px initials."],
        ],
      },
    ],
    measurements: [
      "Sizes 20, 24, 32 and 40px; round (`rounded-full`). `className=\"rounded-sm\"` or `rounded-md` makes a workspace square, and the image and fallback inherit the radius.",
      "A 1px inner hairline (`after:border-foreground/7`) outlines every avatar.",
      "`AvatarFallback`: `bg-muted` with medium `text-foreground` initials.",
      "`AvatarBadge`: a `bg-primary` dot at the bottom right with a 2px `ring-background`: 6px on `xs`, 8px on `sm`, 10px default, 12px on `lg`; an icon inside shows at 8px on default and `lg` only.",
      "`AvatarGroup` overlaps avatars by 6px (`-space-x-1.5`) and rings each with 2px of `ring-background`.",
      "`AvatarGroupCount`: 32px (24px next to `sm` avatars, 40px next to `lg`), 12px medium text on `bg-secondary`.",
    ],
    example: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"

export function Members() {
  return (
    <AvatarGroup>
      <Avatar size="sm">
        <AvatarImage src="/avatars/mk.png" alt="Mia Kim" />
        <AvatarFallback className="bg-tag-blue text-tag-blue-foreground">MK</AvatarFallback>
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback className="bg-tag-green text-tag-green-foreground">JT</AvatarFallback>
      </Avatar>
      <AvatarGroupCount className="text-2xs">+3</AvatarGroupCount>
    </AvatarGroup>
  )
}`,
    dos: [
      "Use round avatars for people and square ones (`rounded-sm` on the root) for workspaces.",
      "Always include an `AvatarFallback` with initials; it shows until the image loads or if it fails.",
      "Color fallbacks with a tag pair (`bg-tag-* text-tag-*-foreground`) to tell people or workspaces apart.",
      "Recolor `AvatarBadge` for presence, e.g. `className=\"bg-success-foreground\"` for online.",
    ],
    donts: [
      "Don't set the radius on `AvatarImage` or `AvatarFallback`; set it on `Avatar`.",
      "Don't use sizes other than the four presets.",
    ],
    accessibility: [
      "Give `AvatarImage` an `alt` with the person's name, or `alt=\"\"` when the name is written next to it.",
      "`AvatarBadge` shows status by color only; say the status in text or a visually hidden label.",
    ],
  },
  {
    slug: "icon-tile",
    parts: ["IconTile"],
    options: [
      {
        prop: "tone",
        default: "gray",
        values: [
          ["gray", "`bg-tag-gray text-tag-gray-foreground`, for what has no color of its own."],
          ["brown", "`bg-tag-brown text-tag-brown-foreground`."],
          ["orange", "`bg-tag-orange text-tag-orange-foreground`."],
          ["yellow", "`bg-tag-yellow text-tag-yellow-foreground`."],
          ["green", "`bg-tag-green text-tag-green-foreground`."],
          ["blue", "`bg-tag-blue text-tag-blue-foreground`."],
          ["purple", "`bg-tag-purple text-tag-purple-foreground`."],
          ["pink", "`bg-tag-pink text-tag-pink-foreground`."],
          ["red", "`bg-tag-red text-tag-red-foreground`, for what's risky or can't be undone."],
        ],
      },
      {
        prop: "size",
        default: "default",
        values: [
          ["sm", "28px square (`size-7`), 8px radius, 16px icon; in a field or a dense list."],
          ["default", "36px square (`size-9`), 10px radius, 18px icon; beside two lines in a menu or a card."],
          ["lg", "40px square (`size-10`), 10px radius, 20px icon; in a dialog's header or a short list."],
        ],
      },
    ],
    measurements: [
      "Square, with the radius of a row (`rounded-(--radius-row)`, 10px), or 8px (`rounded-sm`) on `sm`. No border and no shadow.",
      "The icon is in the middle, in the tone's foreground color, also inside a menu row that colors its icons itself. An icon with its own `size-*` class keeps it.",
      "Leave 12px (`gap-3`) to the text beside it, 10px (`gap-2.5`) in a card.",
    ],
    example: `import { BillIcon, CartIcon } from "@solar-icons/react/bold"

import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { IconTile } from "@/components/ui/icon-tile"

const kinds = [
  { name: "Order", about: "Sell something from stock", icon: CartIcon, tone: "blue" },
  { name: "Invoice", about: "Ask a customer to pay", icon: BillIcon, tone: "green" },
] as const

export function CreateMenu() {
  return (
    <DropdownMenuContent className="w-64">
      {kinds.map((kind) => (
        <DropdownMenuItem key={kind.name} className="gap-3 py-2">
          <IconTile tone={kind.tone}><kind.icon /></IconTile>
          <span>
            <span className="block font-medium">{kind.name}</span>
            <span className="block text-xs text-muted-foreground">{kind.about}</span>
          </span>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  )
}`,
    dos: [
      "Give each kind of thing one icon and one tone, kept in one place in the code, and use both wherever that kind turns up.",
      "Use solid icons (`@solar-icons/react/bold`) where several kinds are listed together, and pick ones with different outlines: a key and a shield are told apart faster than two shields.",
      "Use it for a few kinds to pick from, and before the title of the dialog that opens.",
      "Leave it `gray` when there's nothing to tell apart by color.",
    ],
    donts: [
      "Don't show a status with it; that's a `Badge`, in words.",
      "Don't press it: it isn't a button. Use a `Button` with `size=\"icon\"`.",
      "Don't put one on every row of a long list of the same kind.",
      "Don't use sizes other than the three presets.",
    ],
    accessibility: [
      "It's `aria-hidden`, so what it stands for has to be written beside it.",
      "The nine tones have at least 4.5:1 between the icon and its tile.",
    ],
  },
  {
    slug: "card",
    parts: [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardAction",
      "CardContent",
      "CardFooter",
    ],
    options: [
      {
        prop: "size",
        default: "default",
        values: [
          ["default", "16px padding and gaps (`--card-spacing` = `--spacing(4)`)."],
          ["sm", "12px padding and gaps (`--spacing(3)`)."],
        ],
      },
    ],
    measurements: [
      "Radius 20px (`rounded-lg`); a 1px `ring-1 ring-border` hairline (a ring, so it takes no space) and no shadow; `bg-card`.",
      "16px (`--card-spacing`) top and bottom padding and between sections; header, content and footer each pad 16px left and right.",
      "Text 13px; `CardTitle` 16px medium `leading-snug`; `CardDescription` 13px `text-muted-foreground`; 4px between them (`gap-1`).",
      "`CardAction` sits in the header's top-right corner, across the title and description rows.",
      "`CardFooter` is a row with 8px gaps; `border-t` on it (or `border-b` on the header) adds 16px of padding on that side.",
      "An `<img>` as the first child runs edge to edge with the top padding removed and rounded top corners.",
    ],
    example: `import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function InviteCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invite members</CardTitle>
        <CardDescription>Members can edit pages and invite guests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldLabel htmlFor="invite-email">Email</FieldLabel>
          <Input id="invite-email" placeholder="name@company.com" />
        </Field>
      </CardContent>
      <CardFooter className="justify-end border-t">
        <Button variant="ghost">Cancel</Button>
        <Button>Send invite</Button>
      </CardFooter>
    </Card>
  )
}`,
    dos: [
      "Use it to group related content on a page: forms, settings blocks, stat tiles.",
      "For a stat tile, put `CardDescription` (the label) above `CardTitle` (the number, e.g. `className=\"text-xl font-normal\"`), with a small `secondary` `icon-xs` button in `CardAction`.",
      "Use `CardFooter className=\"justify-end border-t\"` for a row of actions.",
      "Use `size=\"sm\"` for dense grids.",
    ],
    donts: [
      "Don't add a shadow or a heavier border; cards are flat with a hairline.",
      "Don't add your own padding to the card; the parts already pad.",
    ],
    accessibility: [
      "`CardTitle` is a `div`; put a heading element (`<h2>`, `<h3>`) inside it when the card starts a section.",
      "Icon-only buttons in `CardAction` need an `aria-label`.",
    ],
  },
  {
    slug: "table",
    parts: [
      "Table",
      "TableCaption",
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableRow",
      "TableHead",
      "TableCell",
    ],
    measurements: [
      "Full width, 13px text (`text-sm`); the wrapper scrolls sideways when the table is wider (`overflow-x-auto`).",
      "Header cells 36px tall (`h-9`), 12px side padding (`px-3`), 12px medium `text-muted-foreground`, left-aligned.",
      "Body cells 12px by 10px padding (`px-3 py-2.5`), vertically centered; cells don't wrap (`whitespace-nowrap`).",
      "Rows divided by a 1px bottom border (`border-b`, `border-border`); the last body row has none.",
      "`TableFooter`: `bg-muted`, medium weight, top border.",
      "`TableCaption`: 12px `text-muted-foreground`, below the table, 12px above it (`mt-3`).",
      "A cell holding a checkbox drops its right padding.",
    ],
    states: [
      ["row hover", "`bg-muted/60`; also while a menu opened from the row is showing (`has-aria-expanded`)."],
      ["selected row", "`data-state=\"selected\"` → `bg-info`."],
      ["focus-visible (wrapper)", "The focus outline, drawn inside the edge, when the table overflows and the wrapper has keyboard focus."],
    ],
    example: `import { Badge, BadgeDot } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DomainsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Domain</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>acme.example.site</TableCell>
          <TableCell>
            <Badge variant="success"><BadgeDot />Live</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
    dos: [
      "Turn off the header row's hover with `className=\"hover:bg-transparent\"` on its `TableRow`, as the demo does.",
      "Put row actions in a last, narrow column (`className=\"w-10\"` on the head, `text-right` on the cell) as a `ghost` `icon-sm` button opening a `DropdownMenu`.",
      "Use `Badge` for status cells and `text-muted-foreground` for secondary cells.",
    ],
    donts: [
      "Don't add vertical borders or zebra stripes; rows are split by hairlines only.",
      "Don't wrap the table in another scrolling box; it scrolls itself.",
    ],
    accessibility: [
      "Native `<table>` markup; name the table with `TableCaption` or `aria-label`.",
      "An actions column still needs a header: put `<span className=\"sr-only\">Actions</span>` in its `TableHead`.",
      "When the table overflows, its wrapper joins the tab order (`hooks/use-scroll-focus.ts`) so the keyboard can scroll it.",
    ],
  },
  {
    slug: "data-table",
    parts: ["DataTable", "DataTableColumns", "DataTableSelection", "DataTableFooter", "DataTablePages"],
    measurements: [
      "Rows and header cells are those of `Table`: a 36px header, 13px text, cells with 12px by 10px padding. The header stays 36px whatever `className` a column gives its cells.",
      "A heading that sorts is a 28px button (`h-7`, 36px on touch screens) with 8px side padding; its text lines up with the cells below.",
      "The arrow is 14px (`size-3.5`), after the heading, or before it in a column with `align: \"end\"`.",
      "The checkbox column is 32px (`w-8`).",
      "A heading of `group` is 36px tall on `bg-muted`, across the whole table. With `sticky` it stays under the header until the next one comes.",
      "Each level of `nest` is 24px further in, with 1px lines that lead to it from the row it's part of. The arrow is a 24px button (`icon-xs`).",
      "`DataTableSelection` is at least 32px tall (`min-h-8`), as tall as a toolbar with `sm` buttons.",
      "`DataTableFooter` is 44px (`min-h-11`) under a hairline, 12px `text-muted-foreground` with tabular figures.",
      "`DataTablePages` is a row of 32px buttons (`icon-sm`), 2px apart. Past seven pages it names the first, the last and the ones around where it is, always seven in all.",
      "The list of columns is 240px wide (`w-60`), each 34px tall with a small switch.",
    ],
    states: [
      ["heading hover", "`bg-control-hover`, and an arrow in `text-icon` that shows which way a press would sort."],
      ["sorted heading", "`bg-muted text-foreground` with the arrow always there."],
      ["row hover", "`bg-muted/60`, with a pointer cursor when it opens."],
      ["ticked or open row", "`data-state=\"selected\"` → `bg-info`."],
      ["focus-visible (row)", "The focus outline around the whole row, 2px inside its edge."],
      ["open page", "`bg-muted text-foreground`, with `aria-current=\"page\"`."],
      ["first or last page", "The arrow turns `text-faint-foreground` and keeps the focus."],
      ["narrow footer", "Under 512px the numbers become \"2 / 8\" between the arrows."],
      ["no rows", "The header stays, and `empty` sits under it with 40px above and below."],
    ],
    motion: [
      "`DataTableSelection` fades in over 150ms; not for reduced motion.",
      "Rows change places at once when they're sorted: moving them would only slow down reading.",
    ],
    example: `"use client"

import * as React from "react"

import {
  DataTable,
  DataTableFooter,
  type DataTableColumn,
  type DataTableSort,
} from "@/components/ui/data-table"

type Order = { id: string; customer: string; total: number }

const columns: DataTableColumn<Order>[] = [
  { id: "id", header: "Order", cell: ({ id }) => id, sort: ({ id }) => id, opens: true },
  { id: "customer", header: "Customer", cell: ({ customer }) => customer, sort: ({ customer }) => customer },
  {
    id: "total",
    header: "Total",
    cell: ({ total }) => \`฿\${total.toLocaleString("en-US")}\`,
    sort: ({ total }) => total,
    first: "descending",
    align: "end",
  },
]

export function Orders({ orders, onOpen }: { orders: Order[]; onOpen: (order: Order) => void }) {
  const [sort, setSort] = React.useState<DataTableSort>({ column: "id", descending: true })
  return (
    <div>
      <DataTable
        label="Orders"
        columns={columns}
        rows={orders}
        rowKey={({ id }) => id}
        sort={sort}
        onSortChange={setSort}
        onOpen={onOpen}
      />
      <DataTableFooter className="px-3">
        <span>{orders.length} orders</span>
      </DataTableFooter>
    </div>
  )
}`,
    dos: [
      "Sort by what people look for first: the latest, or what's due soonest.",
      "Give the column that names the row `opens`, so the keyboard stops once per row.",
      "Sort a status by how far along it is, not by the alphabet: return its place in the list from `sort`.",
      "Keep `sort` and the filters in the address or in the person's settings, so the table is as they left it.",
      "Put `DataTableSelection` in the toolbar's place, at the same height.",
      "With `group`, say how many rows a part has beside its name, and keep to parts people know by name.",
      "With `nest`, start with everything open when it fits on a screen or two, and offer one button to fold it all.",
    ],
    donts: [
      "Don't use it for a few rows that only need reading; use `Table`.",
      "Don't put more than one or two buttons in a row; open the row, or tick it and use the bar.",
      "Don't squeeze it onto a phone; show the same rows as a list there.",
    ],
    accessibility: [
      "Native `<table>` markup named by `label`; the sorted heading has `aria-sort`, and headings are buttons.",
      "A row that opens holds one button, in its `opens` cell, stretched over the row; the open one has `aria-current`.",
      "Every checkbox is named; say which row with `labels`.",
      "Each part of `group` is a `<tbody>` with its heading in a `<th scope=\"rowgroup\">`.",
      "The arrow of a row with others under it has `aria-expanded`, and pressing it doesn't open the row.",
      "Set `locale` so words sort the way readers of that language expect.",
    ],
  },
  {
    slug: "milestone-timeline",
    parts: ["MilestoneTimeline", "Milestone", "MilestoneTitle", "MilestoneDescription"],
    options: [
      {
        prop: "orientation",
        default: "vertical",
        values: [
          ["vertical", "Down the page."],
          ["horizontal", "Across, each milestone at least 144px wide; under 32rem of its own width it goes down."],
        ],
      },
      {
        prop: "align",
        default: "start",
        values: [
          ["start", "The time over the title, both after the line."],
          ["split", "The time on one side of the line, the text on the other (from 28rem)."],
          ["alternate", "The text changes sides with each milestone, the time opposite (from 36rem)."],
        ],
      },
      {
        prop: "size",
        default: "default",
        values: [
          ["default", "28px markers with a check, a cross or an icon."],
          ["sm", "10px dots, no icons, 14px between milestones; for cards."],
        ],
      },
      {
        prop: "status",
        part: "Milestone",
        values: [
          ["complete", "An accent check, or the icon on a soft accent disc; the line is filled."],
          ["current", "An accent disc with a 4px soft ring; `progress` (0 to 1) fills part of the line."],
          ["upcoming", "A hairline circle and a muted title."],
          ["error", "A red cross on a soft red disc; the line stays gray."],
        ],
      },
    ],
    measurements: [
      "Markers 28px (`--milestone-marker`, `--spacing(7)`) with 16px icons; without a status or an icon, a 10px gray dot.",
      "The line is 2px wide, `bg-border`, filled with `bg-primary`, with a 6px gap at both ends (`--milestone-gap`).",
      "12px between the line and the text; 28px under each milestone (`--milestone-space`), none under the last.",
      "Time 12px `text-muted-foreground` with tabular figures; title 13px medium; description 13px muted.",
      "The first line of text centers on the marker.",
      "In `split` the times get 96px; set `--milestone-time` on the root for another width.",
    ],
    motion: [
      "A marker pops in from 75% and its line draws itself, once, when they scroll into view; nothing moves for reduced motion.",
      "When a milestone is reached, the accent runs along its line over 400ms (`duration-slow ease-smooth-out`).",
    ],
    example: `import {
  Milestone,
  MilestoneDescription,
  MilestoneTimeline,
  MilestoneTitle,
} from "@/components/ui/milestone-timeline"

export function LaunchPlan() {
  return (
    <MilestoneTimeline aria-label="Launch plan">
      <Milestone status="complete" time="22 Sep" dateTime="2026-09-22">
        <MilestoneTitle>Design review</MilestoneTitle>
        <MilestoneDescription>12 screens, two rounds of feedback.</MilestoneDescription>
      </Milestone>
      <Milestone status="current" progress={0.5} time="13 Oct" dateTime="2026-10-13">
        <MilestoneTitle>Beta</MilestoneTitle>
      </Milestone>
      <Milestone status="upcoming" time="2 Nov" dateTime="2026-11-02">
        <MilestoneTitle>Launch</MilestoneTitle>
      </Milestone>
    </MilestoneTimeline>
  )
}`,
    dos: [
      "Use it for a few points that matter: a launch plan, a parcel on its way, a company's story.",
      "Leave `status` out for things that simply happened.",
      "Say what went wrong and what to do next in a milestone with `status=\"error\"`.",
    ],
    donts: [
      "Don't use it for a feed of what people did; use Arc's `Timeline`, which groups by day.",
      "Don't use it to walk through a form or a checkout; use `Stepper`.",
      "Don't mark more than one milestone as `current`.",
    ],
    accessibility: [
      "It's an `ol`; name it with `aria-label`. The current milestone has `aria-current=\"step\"`.",
      "The status is said in words before the title (\"Completed: \"); translate them with `labels`. Markers and lines are `aria-hidden`.",
      "Pass `dateTime` for a real `time` element.",
      "A row that's wider than its space scrolls and takes a place in the tab order, so arrow keys can move it.",
    ],
  },
  {
    slug: "approval-route",
    parts: ["ApprovalRoute", "ApprovalStep", "ApprovalSign"],
    options: [
      {
        prop: "state",
        part: "ApprovalStep",
        values: [
          ["sent", "The person who asked: a plain face at the start."],
          ["approved", "A green check on the corner."],
          ["current", "An accent ring: it's with them now."],
          ["asked", "An amber ring and a question mark: they want to know something first."],
          ["returned", "An amber arrow back: it went back to be fixed."],
          ["rejected", "A red cross: it stopped here."],
          ["upcoming", "Faded, after a dashed line."],
        ],
      },
    ],
    measurements: [
      "As tall as its faces: use `Avatar` in `sm` (24px) in rows and tables, the default 32px on its own.",
      "The line between steps is 12px long (`w-3`) and 1.5px thick, `border-foreground/30`, with 4px on both sides.",
      "Signs are 14px (`size-3.5`), 12px on `sm` and `xs` faces, 4px outside the bottom right corner, with a thin edge in the background color.",
      "Rings are 2px with a 2px gap.",
      "Faces in one step overlap by 6px (`-space-x-1.5`), each with a 2px ring in the background color.",
    ],
    example: `import { ApprovalRoute, ApprovalStep } from "@/components/ui/approval-route"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const way = [
  { name: "Maya", state: "sent" },
  { name: "Leo", state: "approved" },
  { name: "Sara", state: "current" },
  { name: "Tom", state: "upcoming" },
] as const

export function RequestRoute() {
  return (
    <ApprovalRoute aria-label="Who approves the new laptop">
      {way.map(({ name, state }) => (
        <ApprovalStep key={name} name={name} state={state}>
          <Avatar size="sm">
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
        </ApprovalStep>
      ))}
    </ApprovalRoute>
  )
}`,
    dos: [
      "Say in words who has it now, next to it: \"With Sara, step 2 of 3\".",
      "Show the whole way before a request is sent, all `upcoming`, so people know who will see it.",
      "Put a few faces in one step when any one of them can approve, and name them \"Leo or Sara\".",
    ],
    donts: [
      "Don't use it for progress that isn't people; use `MilestoneTimeline` or `Stepper`.",
      "Don't mark more than one step as `current`.",
      "Don't leave the signs to say it alone; a badge or a sentence says \"Sent back\" as well.",
    ],
    accessibility: [
      "It's an `ol`; name it with `aria-label`. The step it's at has `aria-current=\"step\"`.",
      "Each step is read as words, \"Approved Leo\"; translate them with `labels`. Faces and signs are `aria-hidden`.",
      "The same words are the `title`, so they show on hover.",
    ],
  },
  {
    slug: "alert",
    parts: ["Alert", "AlertTitle", "AlertDescription", "AlertAction"],
    options: [
      {
        prop: "variant",
        default: "default",
        values: [
          ["default", "Icon in `text-icon`; tips."],
          ["info", "Icon in the accent color (`text-link`)."],
          ["success", "Icon in green (`text-tag-green-foreground`)."],
          ["warning", "Icon in amber (`text-warning-foreground`)."],
          ["destructive", "The icon and the title turn `text-destructive`."],
        ],
      },
    ],
    measurements: [
      "A `bg-card` panel with a `border-border` hairline and `shadow-resting`: 16px padding (`p-4`), radius 14px (`rounded-md`), full width, 13px text. Only the icon carries the color.",
      "With a leading icon: two columns, 12px apart (`gap-x-3`); the icon is 18px (`size-4.5`), nudged 1px down.",
      "2px between title and description (`gap-0.5`).",
      "`AlertTitle` medium weight in `text-foreground`; `AlertDescription` 13px `text-muted-foreground`, paragraphs 12px apart, links underlined.",
      "`AlertAction` sits 10px from the top right (`top-2.5 right-2.5`); the alert keeps 72px clear on the right for it (`pr-18`).",
    ],
    example: `import { InfoCircleIcon } from "@solar-icons/react/linear"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function PlanNotice() {
  return (
    <Alert variant="info">
      <InfoCircleIcon />
      <AlertTitle>Your workspace is on the free plan</AlertTitle>
      <AlertDescription>Upgrade to publish sites on your own domain.</AlertDescription>
    </Alert>
  )
}`,
    dos: [
      "Start with an icon as the first child: `LightbulbIcon` (default), `InfoCircleIcon` (info), `CheckCircleIcon` (success), `DangerTriangleIcon` (warning), `CloseCircleIcon` (destructive), as in the demo.",
      "Keep the title short and put the detail in `AlertDescription`.",
      "Use `AlertAction` for one small button, such as a dismiss or retry.",
    ],
    donts: [
      "Don't use it for brief feedback after an action; use a toast.",
      "Don't color the description text; only the background and icon carry the variant.",
    ],
    accessibility: [
      "Every alert has `role=\"alert\"`, so screen readers announce it when it appears; render it when the message is news.",
      "The icon is decorative; the title must say what's going on.",
    ],
  },
  {
    slug: "empty",
    parts: [
      "Empty",
      "EmptyHeader",
      "EmptyMedia",
      "EmptyTitle",
      "EmptyDescription",
      "EmptyContent",
    ],
    options: [
      {
        prop: "variant",
        part: "EmptyMedia",
        default: "default",
        values: [
          ["default", "The icon on its own, in `text-icon`."],
          ["icon", "A 20px icon in the accent color (`text-link`), centered in 40px (`size-10`) without a tile."],
        ],
      },
    ],
    measurements: [
      "Padding 24px (`p-6`), 16px between header and content (`gap-4`), centered, radius 20px (`rounded-lg`).",
      "The border style is dashed but has no width: add `className=\"border\"` for a dashed outline, as the demo does.",
      "`EmptyHeader` and `EmptyContent` at most 384px wide (`max-w-sm`); header gap 6px, content gap 10px.",
      "`EmptyMedia` 6px above the title (`mb-1.5`).",
      "`EmptyTitle` 16px medium; `EmptyDescription` 13px `text-muted-foreground` with relaxed line height, links underlined (hover `text-link`).",
    ],
    motion: [
      "Media, title, description and content rise 12px into place with a fade and a 3px blur over 500ms, 40ms apart (`animate-text-reveal`, `--stagger-*`).",
    ],
    example: `import { GlobalIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

export function NoSites() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <GlobalIcon />
        </EmptyMedia>
        <EmptyTitle>No published sites</EmptyTitle>
        <EmptyDescription>Publish a page to the web and it will show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">Publish a page</Button>
      </EmptyContent>
    </Empty>
  )
}`,
    dos: [
      "Say what's missing in the title and how to add it in the description, then offer one action in `EmptyContent`.",
      "Use `EmptyMedia variant=\"icon\"` with an icon that names the content type.",
    ],
    donts: [
      "Don't use an accent `default` button for the action unless it's the page's main action; the demo uses `outline size=\"sm\"`.",
      "Don't show an empty state while data is still loading; use `Skeleton`.",
    ],
    accessibility: [
      "`EmptyTitle` is a `div`; use a heading inside it when the empty state stands in for a page section.",
    ],
  },
  {
    slug: "skeleton",
    parts: ["Skeleton"],
    measurements: [
      "No size of its own: set height and width with classes (e.g. `h-3.5 w-2/3` for a line, `size-5 rounded-sm` for an icon).",
      "Radius 14px (`rounded-md`) by default; `bg-secondary`, pulsing (`animate-skeleton`).",
      "The demo builds 30px rows (`h-7.5`) like sidebar rows: a 20px icon block and a 14px line with varied widths.",
    ],
    motion: [
      "Pulses between full and half opacity every 1.8 seconds (`animate-skeleton`; `--pulse-dur`, `--pulse-min`).",
    ],
    example: `import { Skeleton } from "@/components/ui/skeleton"

const widths = ["w-2/3", "w-1/2", "w-3/4"]

export function PageListLoading() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-1" aria-busy="true">
      {widths.map((width) => (
        <div key={width} className="flex h-7.5 items-center gap-2 px-2">
          <Skeleton className="size-5 rounded-sm" />
          <Skeleton className={"h-3.5 " + width} />
        </div>
      ))}
    </div>
  )
}`,
    dos: [
      "Match the shape and size of the content that will replace it, so the page doesn't shift.",
      "Vary line widths so it reads as text.",
      "In a sidebar, use `SidebarMenuSkeleton` instead.",
    ],
    donts: [
      "Don't give it a color or shadow; it's always `bg-secondary`.",
      "Don't use it for actions that take a moment; use `Spinner`.",
    ],
    accessibility: [
      "A plain `div` with no role; tell assistive tech that content is loading elsewhere, e.g. `aria-busy` on the region.",
    ],
  },
  {
    slug: "spinner",
    parts: ["Spinner"],
    measurements: [
      "16px (`size-4`) by default; resize with `className` (the demo shows 14, 16, 20 and 24px).",
      "Gray (`text-icon`), spinning (`animate-spin`); inside a `default` or `destructive` button it takes the button's text color.",
    ],
    example: `import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function ExportButton({ exporting }: { exporting: boolean }) {
  return (
    <Button variant="outline" disabled={exporting}>
      {exporting && <Spinner data-icon="inline-start" />}
      {exporting ? "Exporting" : "Export"}
    </Button>
  )
}`,
    dos: [
      "Put it in a button as `data-icon=\"inline-start\"` and disable the button while working.",
      "Pair it with short text such as “Loading pages…” in `text-muted-foreground`.",
    ],
    donts: [
      "Don't color it with the accent.",
      "Don't use it for whole pages or lists that have a known shape; use `Skeleton`.",
    ],
    accessibility: [
      "Has `role=\"status\"` and `aria-label=\"Loading\"`; pass your own `aria-label` for another language, or when it can say more.",
    ],
  },
  {
    slug: "separator",
    parts: ["Separator"],
    options: [
      {
        prop: "orientation",
        default: "horizontal",
        values: [
          ["horizontal", "1px tall, full width (`h-px w-full`)."],
          ["vertical", "1px wide, as tall as its row (`w-px self-stretch`)."],
        ],
      },
    ],
    measurements: [
      "1px line in `bg-border`; no margin of its own (the demo adds `my-4`).",
      "A vertical separator needs a row with a height, e.g. `flex h-5 items-center gap-3`.",
    ],
    example: `import { Separator } from "@/components/ui/separator"

export function WorkspaceSection() {
  return (
    <div className="w-full max-w-sm">
      <p className="text-sm font-medium">Workspace</p>
      <p className="text-xs text-muted-foreground">Settings that apply to everyone.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>Members</span>
        <Separator orientation="vertical" />
        <span>Guests</span>
      </div>
    </div>
  )
}`,
    dos: [
      "Use it between groups of content, with spacing from the surrounding layout.",
    ],
    donts: [
      "Don't thicken or darken it; it's a hairline.",
      "Don't stack separators with borders on the same edge.",
    ],
    accessibility: [
      "Decorative by default (`decorative` is `true`), so screen readers skip it; pass `decorative={false}` when it separates meaningful sections.",
    ],
  },
  // Navigation
  {
    slug: "sidebar",
    parts: [
      "SidebarProvider",
      "Sidebar",
      "SidebarHeader",
      "SidebarInput",
      "SidebarContent",
      "SidebarGroup",
      "SidebarGroupLabel",
      "SidebarGroupAction",
      "SidebarGroupContent",
      "SidebarSection",
      "SidebarMenu",
      "SidebarMenuItem",
      "SidebarMenuButton",
      "SidebarMenuSkeleton",
      "SidebarMenuAction",
      "SidebarMenuBadge",
      "SidebarMenuSub",
      "SidebarMenuSubItem",
      "SidebarMenuSubButton",
      "SidebarSeparator",
      "SidebarFooter",
      "SidebarRail",
      "SidebarInset",
      "SidebarTrigger",
    ],
    options: [
      {
        prop: "side",
        part: "Sidebar",
        default: "left",
        values: [
          ["left", "Left edge, with a line on its right."],
          ["right", "Right edge; put it after `SidebarInset`."],
        ],
      },
      {
        prop: "variant",
        part: "Sidebar",
        default: "sidebar",
        values: [
          ["sidebar", "Flush with the screen edge, `bg-sidebar` with a 1px `sidebar-border` line that takes no room."],
          ["floating", "8px inset (`p-2`), rounded 20px panel with `shadow-sm` and a `ring-sidebar-border` ring."],
          ["inset", "8px inset; the page beside it (`SidebarInset`) becomes a rounded 20px panel with `shadow-sm`, as white as a card (`--background` is `--card` in it)."],
        ],
      },
      {
        prop: "collapsible",
        part: "Sidebar",
        default: "offcanvas",
        values: [
          ["offcanvas", "Slides fully off screen when closed."],
          ["icon", "Shrinks to a 48px rail of icons; labels, badges, actions and sub-menus hide. In the app look it's 56px, and a badge stays as a dot."],
          ["none", "Never closes: a static panel, e.g. embedded inside a page."],
        ],
      },
      {
        prop: "look",
        part: "Sidebar",
        default: "site",
        values: [
          ["site", "Quiet, for reading: 30px rows in medium weight with 18px icons; the active row darkens."],
          ["app", "For a tool people work in all day: 32px rows in normal weight with 16px icons, 18px on the rail; the active row is `bg-info text-info-foreground`, its icon and count too."],
        ],
      },
      {
        prop: "variant",
        part: "SidebarSection",
        default: "label",
        values: [
          ["label", "A small caption over rows of its own; its icon shows on the rail only."],
          ["row", "Like the rows around it, icon and all, with a chevron at the far end; for a folder of pages."],
        ],
      },
      {
        prop: "size",
        part: "SidebarMenuButton",
        default: "default",
        values: [
          ["default", "30px row (`h-7.5`), 13px text; 32px (`h-8`) in the app look."],
          ["sm", "28px row (`h-7`), 12px text."],
          ["lg", "48px row (`h-12`), for two lines such as a workspace or account button."],
        ],
      },
      {
        prop: "variant",
        part: "SidebarMenuButton",
        default: "default",
        values: [
          ["default", "No fill until hover."],
          ["outline", "`bg-background` with a 1px `sidebar-border` outline."],
        ],
      },
      {
        prop: "size",
        part: "SidebarMenuSubButton",
        default: "md",
        values: [
          ["md", "28px row, 13px text."],
          ["sm", "28px row, 12px text."],
        ],
      },
    ],
    measurements: [
      "Width 240px (`--sidebar-width: 15rem`); 48px when shrunk to icons (`--sidebar-width-icon: 3rem`); the phone sheet is 288px (`18rem`). These are rem values and don't follow the spacing scale.",
      "Below 768px it becomes a `Sheet` sliding over the page; from 768px it's fixed to the viewport height (`h-svh`) beside the page.",
      "`SidebarHeader`, `SidebarFooter` and `SidebarGroup` pad 8px (`p-2`); header and footer stack children 8px apart.",
      "`SidebarGroupLabel`: 28px tall (`h-7`), 8px padding, 12px medium `text-muted-foreground`.",
      "`SidebarMenu` rows sit 1px apart (`gap-px`). `SidebarMenuButton`: 30px tall (`h-7.5`), 8px horizontal padding, 8px gap, radius 10px (`rounded-(--radius-row)`), 13px medium text, 18px icons (`size-4.5`) in `text-icon`; 32px square (`size-8`) in icon mode.",
      "`SidebarMenuAction` and `SidebarGroupAction`: 20px square (`w-5`), 8px radius, 16px icons, at the row's right; below 768px their hit area grows by 8px each side.",
      "`SidebarMenuBadge`: 20px tall, at least 20px wide, 12px medium `text-muted-foreground` with tabular numbers, at the row's right.",
      "`SidebarMenuSub`: indented 14px (`mx-3.5`) with a 1px `border-sidebar-border` guide on the left, 10px padding, 4px between rows; `SidebarMenuSubButton` 28px tall with 16px icons.",
      "`SidebarInput`: 32px tall (`h-8`), like a small input. `SidebarMenuSkeleton`: a 30px row with an optional 18px icon block and a 16px line 50–90% wide.",
      "App look: rows are 32px tall (40px on touch) in `text-foreground`, with 12px padding, a 10px gap and 16px icons in `text-soft-foreground`; actions are 24px square; the rail is 56px (`3.5rem`), its tiles 40 × 32px with 18px icons. Icons keep to the same line while it folds.",
      "On the rail in the app look, the groups lose their padding and close up into one list, 1px apart like the rows. `railLine` on a `SidebarGroup` draws a 24px line above it there, 8px from the tiles on both sides, where another kind of thing starts.",
      "`SidebarSection` as a `label`: 28px tall (36px on touch), 12px medium `text-muted-foreground`, with a 12px chevron after the words that shows while it's folded, on hover and on touch. As a `row`: as tall as the rows, with a 14px chevron at its right edge.",
      "`SidebarMenuSub` in the app look: 30px rows (`h-7.5`) without icons, beside a 1px guide that comes down from the middle of the icon above; their words line up with the heading's.",
      "Beside the rail, a section opens in a 240px `Popover`, 12px from its icon, with its title at the top.",
      "`SidebarTrigger`: a `ghost` `icon-sm` Button (32px, 40px on touch) in `text-icon`.",
    ],
    states: [
      ["hover", "Rows get `bg-sidebar-accent`; the row stays tinted while one of its actions is hovered or its menu is open."],
      ["active", "`isActive` → `bg-sidebar-accent` with `text-sidebar-accent-foreground` text and icon; `bg-info text-info-foreground` in the app look."],
      ["folded section", "The chevron points right, and down while it's open. With `isActive`, the heading of a folded section takes the color of an active row, and on the rail its icon gets the tile too."],
      ["focus-visible", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only."],
      ["disabled", "`disabled` or `aria-disabled` → 40% opacity, no pointer events."],
      ["showOnHover", "`SidebarMenuAction showOnHover` is hidden from 768px until its row is hovered or focused, or its menu is open."],
      ["collapsed (icon)", "Group labels fade out; actions, badges and sub-menus hide; `tooltip` on `SidebarMenuButton` shows the name to the right."],
      ["peek", "With `peekOnHover`, a closed sidebar shows over the page while the trigger or the screen edge is hovered: the same width, color and hairline edge as when open, full height over the header too (`z-20`), with `shadow-popover`. It covers the header's trigger, so give the sidebar its own `SidebarTrigger` (labelled \"Keep the sidebar open\") to pin it."],
    ],
    motion: [
      "Opens in 280ms and closes in 180ms on a drawer curve (`--panel-*`). The gap, the panel and the group labels read one clock (`--sidebar-duration`), so they stay in step.",
      "A peek slides in on the open clock and out on the close clock.",
      "Sections fold like a `Collapsible`, on the accordion's clock (`--acc-*`).",
    ],
    example: `import { HomeIcon, InboxIcon } from "@solar-icons/react/linear"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <a href="/"><HomeIcon /><span>Home</span></a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/inbox"><InboxIcon /><span>Inbox</span></a>
                </SidebarMenuButton>
                <SidebarMenuBadge>3</SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-11 items-center gap-2 px-3"><SidebarTrigger /></header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}`,
    dos: [
      "Wrap the sidebar and the page in one `SidebarProvider`; put the page in `SidebarInset` and a `SidebarTrigger` in its header.",
      "Wrap each row's label in a `<span>` after the icon, so it truncates.",
      "Use `asChild` on `SidebarMenuButton` to render a link; mark the current page with `isActive`.",
      "Put `SidebarMenuAction`, `SidebarMenuBadge` and `SidebarMenuSub` inside the same `SidebarMenuItem` as the button, after it.",
      "Use `collapsible=\"none\"` to embed a static sidebar in a panel, and `SidebarMenuSkeleton` rows while pages load.",
      "Pass `keyboardShortcut={false}` to every provider but one on a page.",
      "Use `look=\"app\"` with `collapsible=\"icon\"` for a tool; give each kind of work a `SidebarSection variant=\"row\"` with an icon of its own, and a `label` to what changes, such as shortcuts.",
      "Put what goes with the page in a `SidePanel` on the right, not in a second `Sidebar`.",
    ],
    donts: [
      "Don't change the row height or icon size; pick the look that fits instead.",
      "Don't color the active row yourself; `isActive` does it, each look in its own way.",
      "Don't mix the two looks in one product.",
      "Don't put a `SidebarSection` inside another, and don't give the pages in a `SidebarMenuSub` icons in the app look.",
      "Don't render a second `<main>`: when the page already has one, use `<SidebarInset asChild><div>…</div></SidebarInset>`.",
    ],
    accessibility: [
      "`SidebarInset` renders the page's `<main>` landmark; `asChild` renders another element instead.",
      "Ctrl+B (⌘B on a Mac) toggles it. `SidebarTrigger` and `SidebarRail` are called “Toggle Sidebar”; translate that with `label`, which can also say what a press will do. `SidebarRail` is out of the tab order (`tabIndex={-1}`).",
      "`isActive` sets `data-active` and `aria-current=\"page\"`, so screen readers announce the current page.",
      "Icon-only `SidebarMenuAction` and `SidebarGroupAction` need an `aria-label`; in icon mode give buttons a `tooltip`.",
      "A `SidebarSection` heading is a button with `aria-expanded`. On the rail it opens a dialog named after the section: the focus goes in, Escape closes it and gives the focus back.",
      "On phones the sheet has a visually hidden title (“Sidebar”) and traps focus; Escape closes it.",
    ],
  },
  {
    slug: "side-panel",
    parts: [
      "SidePanelProvider",
      "SidePanel",
      "SidePanelHeader",
      "SidePanelTitle",
      "SidePanelContent",
      "SidePanelSection",
      "SidePanelFooter",
      "SidePanelTrigger",
    ],
    options: [
      {
        prop: "variant",
        part: "SidePanel",
        default: "sidebar",
        values: [
          ["sidebar", "Flush with the window's edge and as tall as the page, `bg-background`, with a 1px line (`border-l`) between them."],
          ["inset", "A card of its own beside an inset page: white (`--background` is `--card` in it), radius 20px (`rounded-xl`), `shadow-sm`, 8px from the page and from the window's edges. The canvas behind both is `bg-sidebar`."],
        ],
      },
    ],
    measurements: [
      "344px wide to begin with, between 300 and 560px; the page beside it keeps at least 560px. All four are props, in px.",
      "`SidePanelHeader` is 56px tall (`h-14`) with 20px on both sides, level with the page's header, and the line under it carries on the page's; in an inset panel the line only comes once something in `SidePanelContent` is scrolled under it. Under tabs, which have a line of their own, leave it out with `line={false}`. `SidePanelTitle` is 15px medium.",
      "`SidePanelSection`: 20px in from both sides and 16px above and below, with a hairline between two of them; the heading is 13px medium, 8px above what's under it.",
      "`SidePanelFooter`: 12px above and below, 20px on both sides, a hairline on top; it stays while the rest scrolls.",
      "The line is the handle: 8px wide to grab, and 3px of `bg-input` along it on hover. Beside an inset page it's the gap, with a 4 × 32px grip. On touch a 32px grip always shows.",
      "Over the page it keeps its width and floats 8px from the window's edges (`Sheet`, `side=\"right\"`). On a phone it's a bottom sheet that leaves 56px of the page.",
    ],
    states: [
      ["docked", "There's room beside the page: `data-docked=\"true\"` on the panel, and `docked` from `useSidePanel()`."],
      ["over the page", "`data-docked=\"false\"`: modal, over the overlay, with a close button at the end of its header."],
      ["open", "The trigger turns `bg-info text-info-foreground` (`aria-expanded`)."],
      ["resizing", "The page and the panel follow the pointer. Pushed under half its least width, the panel closes."],
      ["focus-visible on the handle", "The line turns `bg-ring`, 3px wide; an inset panel's grip grows to 56px."],
    ],
    motion: [
      "Opens in 280ms and closes in 180ms on the panel curve (`--panel-*`), like the sidebar. The page makes room and uncovers it; the panel itself doesn't move.",
      "No movement on the first paint, while resizing, or with reduced motion.",
    ],
    example: `import {
  SidePanel,
  SidePanelContent,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  SidePanelTrigger,
} from "@/components/ui/side-panel"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export function OrderPage({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidePanelProvider>
        <SidebarInset>
          <header className="flex h-14 items-center gap-2 border-b px-5">
            <h1 className="flex-1 text-lead font-medium">ORD-1042</h1>
            <SidePanelTrigger aria-label="Order details" />
          </header>
          {children}
        </SidebarInset>
        <SidePanel label="Order details">
          <SidePanelHeader>
            <SidePanelTitle>Details</SidePanelTitle>
          </SidePanelHeader>
          <SidePanelContent>
            <SidePanelSection title="Send to">Nok Srisai</SidePanelSection>
            <SidePanelSection title="In the box" note={2} foldable>…</SidePanelSection>
          </SidePanelContent>
        </SidePanel>
      </SidePanelProvider>
    </SidebarProvider>
  )
}`,
    dos: [
      "Use it for what goes with the page: details of the picked row, a request's route, comments, files, history, a summary, a calendar, help.",
      "Put `SidePanel` right after the page, inside the same `SidePanelProvider`; the page is a flex item that fills the rest, such as `SidebarInset`.",
      "Give it the `variant` of the `Sidebar` on the other side. With `sidebar`, make the page's header `h-14 border-b`, so one line runs across the page and the panel.",
      "Put `SidePanelTrigger` last in the page's header, in the same place on every page, and name it after what's in the panel.",
      "Set `pageMinWidth` to the narrowest the page still works at: about 560px for text, more for a table.",
      "For a panel that shows what's picked, control `open` and `sheetOpen` with the same value.",
      "Use `SidePanelSection` for its parts, or `Tabs` under the header when there are two or three kinds of things. Keep the tab people were on.",
    ],
    donts: [
      "Don't put the only way to do something in it. It can be closed, and on a phone it starts out of sight.",
      "Don't use it for the main menu (`Sidebar`), for a long form (a page), or for a question that has to be answered (`Dialog`).",
      "Don't open one panel from another; go one level deeper in the same one, with a way back in its header.",
      "Don't repeat in it what the page already shows.",
    ],
    accessibility: [
      "Beside the page it's an `aside` (a complementary landmark) named by `label`; closed, it's `inert`. Over the page it's a modal dialog with the same name, and the focus stays in it.",
      "Ctrl+I (⌘I on a Mac) toggles it, on any keyboard layout. Escape closes it from inside, and the focus goes back to what opened it.",
      "The handle is a `separator` with a value: arrow keys resize by 16px, with Shift by 64px, Home and End go to the narrowest and the widest, and Escape while dragging puts it back.",
      "`SidePanelTrigger` has `aria-expanded` and is called “Toggle side panel” until you name it with `label`.",
      "Translate `closeLabel` and `resizeLabel` along with `label`.",
    ],
  },
  {
    slug: "breadcrumb",
    parts: [
      "Breadcrumb",
      "BreadcrumbList",
      "BreadcrumbItem",
      "BreadcrumbLink",
      "BreadcrumbPage",
      "BreadcrumbSeparator",
      "BreadcrumbEllipsis",
    ],
    measurements: [
      "List: 13px `text-muted-foreground`, wraps, 4px between items (`gap-1`); each item 4px gap.",
      "`BreadcrumbLink` and `BreadcrumbPage`: 24px tall (`h-6`), 4px padding (`px-1`); links in `text-soft-foreground`, the current page medium in `text-foreground`; icons 16px in `text-icon`, 6px gap.",
      "`BreadcrumbSeparator`: a 12px chevron in `text-faint-foreground`.",
      "`BreadcrumbEllipsis`: 24px square (`size-6`) with a 16px bold `MenuDotsIcon` in `text-icon`.",
    ],
    states: [
      ["hover (link)", "`text-link-strong` with a soft underline."],
      ["focus-visible (link)", "The 2px focus outline, 2px off its edge (`outline-focus`), for the keyboard only."],
      ["current page", "`BreadcrumbPage`: same text color, regular weight, no hover."],
    ],
    example: `import { FileTextIcon } from "@solar-icons/react/linear"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function PagePath() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Acme</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects"><FileTextIcon />Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>New page</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
    dos: [
      "End with `BreadcrumbPage` for the current page; every earlier crumb is a `BreadcrumbLink`.",
      "Use `asChild` on `BreadcrumbLink` to render a Next.js `Link`.",
      "Shorten long paths with `BreadcrumbEllipsis` in place of the middle crumbs.",
      "Use it in a page header next to `ghost` `sm`/`icon-sm` actions, as the demo does.",
    ],
    donts: [
      "Don't change the “/” separator to chevrons unless the product does so everywhere.",
      "Don't make the current page a link.",
    ],
    accessibility: [
      "`Breadcrumb` is a `<nav aria-label=\"breadcrumb\">` with an ordered list.",
      "`BreadcrumbPage` has `aria-current=\"page\"`; separators and the ellipsis are `aria-hidden`. The ellipsis says “More”; translate it with `label`.",
      "The ellipsis is a hidden `span`; to make it open a menu, put it inside a labelled button (e.g. a `DropdownMenuTrigger`).",
    ],
  },
  {
    slug: "tabs",
    parts: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    options: [
      {
        prop: "variant",
        part: "TabsList",
        default: "default",
        values: [
          ["default", "Segmented control: a bordered gray track (`bg-muted`, 2px padding, radius 14px); the active tab is a white raised segment with accent text."],
          ["line", "An underlined row: no track, a bottom border, 4px between tabs; the active tab gets a 2px `bg-primary` underline and accent text."],
        ],
      },
      {
        prop: "orientation",
        default: "horizontal",
        values: [
          ["horizontal", "List above the content."],
          ["vertical", "The list stacks; triggers are full width and left-aligned; the `line` indicator sits on the right."],
        ],
      },
    ],
    measurements: [
      "Horizontal list 38px tall (`h-9.5`), 44px on touch screens; triggers fill its height.",
      "Trigger padding 12px (`px-3`), 6px on the side of a `data-icon` icon; 6px gap; 13px medium text; 16px icons; radius 11px, concentric with the track.",
      "Default track: 2px padding (`p-0.5`), 1px `border-border`, radius 14px (`rounded-md`); the list fits its tabs (`w-fit`).",
      "`Tabs` puts 8px between list and content (`gap-2`); the demos use `gap-3` (segmented) and `gap-4` (line).",
      "`TabsContent` 13px text.",
    ],
    states: [
      ["inactive", "`text-soft-foreground`; hover `text-foreground`."],
      ["active (default)", "`bg-card` with a hairline and `shadow-resting`; the text turns `text-link`."],
      ["active (line)", "`text-link` with a 2px `bg-primary` underline on the list's border."],
      ["focus-visible", "The 2px focus outline (`outline-focus`), for the keyboard only; a click never draws it. It sits 2px off a segment's edge, and inside a `line` tab, whose row may scroll and cut it. `TabsContent` shows it as well."],
      ["disabled", "40% opacity, no pointer events."],
    ],
    motion: [
      "One indicator, the pill or the underline, slides to the active tab over 240ms on a spring without a bounce (`--tabs-dur`, `--tabs-ease`); the tab text colors change on the same clock. Resizes move it without a transition.",
    ],
    example: `import { BellIcon, ChatSquareIcon } from "@solar-icons/react/linear"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ActivityTabs() {
  return (
    <Tabs defaultValue="updates" className="w-full max-w-sm gap-4">
      <TabsList variant="line">
        <TabsTrigger value="updates"><BellIcon data-icon="inline-start" />Updates</TabsTrigger>
        <TabsTrigger value="comments"><ChatSquareIcon data-icon="inline-start" />Comments</TabsTrigger>
      </TabsList>
      <TabsContent value="updates" className="text-muted-foreground">
        No new updates in the pages you follow.
      </TabsContent>
      <TabsContent value="comments" className="text-muted-foreground">
        Comments you are mentioned in show up here.
      </TabsContent>
    </Tabs>
  )
}`,
    dos: [
      "Use the segmented (`default`) list for a few short, equal views; use `line` for page-level sections or tabs with icons.",
      "Mark trigger icons with `data-icon=\"inline-start\"`.",
      "Set `defaultValue` (or `value` with `onValueChange`) to one of the triggers' values.",
    ],
    donts: [
      "Don't use tabs to step through a sequence; tabs are views of the same thing.",
      "Don't stretch the segmented list full width with many tabs; it's sized for a few.",
    ],
    accessibility: [
      "Radix wires `tablist`, `tab` and `tabpanel` roles; Left and Right arrows move between tabs (Up and Down when vertical), Home and End jump to the ends.",
      "The panel joins the tab order after the list but has `outline-none`, so it shows no focus ring.",
    ],
  },
  // Overlays
  {
    slug: "dialog",
    parts: [
      "Dialog",
      "DialogTrigger",
      "DialogPortal",
      "DialogOverlay",
      "DialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogFooter",
      "DialogClose",
    ],
    options: [
      {
        prop: "showCloseButton",
        part: "DialogContent",
        default: "true",
        values: [
          ["true", "An × button in the top-right corner."],
          ["false", "No corner button."],
        ],
      },
      {
        prop: "showCloseButton",
        part: "DialogFooter",
        default: "false",
        values: [
          ["true", "Adds an `outline` “Close” button at the end of the footer."],
          ["false", "Only the buttons you pass."],
        ],
      },
    ],
    measurements: [
      "Centered; full width minus 32px (`max-w-[calc(100%-2rem)]`), at most 448px from 640px (`sm:max-w-md`). Override with a `sm:max-w-*` class.",
      "Padding 24px (`p-6`), 16px between children (`gap-4`), radius 24px (`rounded-2xl`), `shadow-dialog`, `bg-popover`, 13px text.",
      "Overlay: `bg-overlay` (near-black at 22%) over the whole page.",
      "Close button: `ghost` `icon-sm` (32px, 40px on touch), 12px from the top and right (`top-3 right-3`), × in `text-icon`, `text-foreground` on hover.",
      "`DialogHeader`: 4px gap, 32px right padding (`pr-8`) to clear the close button. `DialogTitle` 15px medium (`text-lead`), `DialogDescription` 13px `text-muted-foreground`.",
      "With an `IconTile` before the title, the header is a grid: the tile stands beside both lines, 12px (`gap-x-3`) from them.",
      "`DialogFooter`: buttons stacked in reverse order on phones; from 640px a right-aligned row, 8px apart.",
    ],
    motion: [
      "Opens over 240ms, scaling up from 96% with a fade on a spring without a bounce, and closes over 140ms to 98% (`--modal-*`). The backdrop fades on the same clocks.",
    ],
    example: `import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export function RenameDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Rename page</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename page</DialogTitle>
          <DialogDescription>The title appears in the sidebar, in search and in links.</DialogDescription>
        </DialogHeader>
        <Input defaultValue="Product roadmap" aria-label="Page title" />
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    dos: [
      "Always include a `DialogTitle` in `DialogHeader`, and a `DialogDescription` when there's more to say.",
      "When several things on a page open a form, put an `IconTile size=\"lg\"` before the title, with the icon and tone of the row or button that opened it.",
      "Open it from a `DialogTrigger asChild` wrapping a `Button`; close it with `DialogClose asChild` on Cancel.",
      "Put the primary action last in `DialogFooter` (it ends up on the right) and Cancel as `ghost` before it.",
      "Use it for short focused tasks such as renaming or a small form.",
    ],
    donts: [
      "Don't add your own overlay or portal; `DialogContent` renders both.",
      "Don't use it to confirm a destructive action; use `AlertDialog`.",
      "Don't put long, scrolling content in it; use a `Sheet` or a page.",
    ],
    accessibility: [
      "Radix: modal, focus moves into the dialog and is trapped there, and returns to the trigger on close.",
      "Escape and a click on the overlay close it.",
      "`DialogTitle` names the dialog (Radix warns without one); hide it with `className=\"sr-only\"` if it shouldn't show.",
      "The corner button has the visually hidden label “Close”; translate it with `closeLabel`.",
    ],
  },
  {
    slug: "alert-dialog",
    parts: [
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogPortal",
      "AlertDialogOverlay",
      "AlertDialogContent",
      "AlertDialogHeader",
      "AlertDialogMedia",
      "AlertDialogTitle",
      "AlertDialogDescription",
      "AlertDialogFooter",
      "AlertDialogCancel",
      "AlertDialogAction",
    ],
    options: [
      {
        prop: "size",
        part: "AlertDialogContent",
        default: "default",
        values: [
          ["default", "At most 384px from 640px (`sm:max-w-sm`); from 640px the header is left-aligned and the buttons sit in a right-aligned row."],
          ["sm", "At most 320px (`max-w-xs`); centered header and full-width stacked buttons."],
        ],
      },
      {
        prop: "variant",
        part: "AlertDialogAction",
        default: "default",
        values: [
          ["default", "Accent button."],
          ["destructive", "Red button, for deleting; any Button variant works."],
        ],
      },
      {
        prop: "variant",
        part: "AlertDialogCancel",
        default: "outline",
        values: [["outline", "Bordered button; any Button variant works."]],
      },
    ],
    measurements: [
      "Centered; full width minus 32px; max 384px (`default`) or 320px (`sm`).",
      "Padding 24px (`p-6`), 16px gap, radius 24px (`rounded-2xl`), `shadow-dialog`, over `bg-overlay`. No close button.",
      "`AlertDialogMedia`: a 40px tile (`size-10`, `rounded-lg`, `bg-secondary`, `text-icon`) with a 20px icon, 8px below; on `default` from 640px it sits left of the title and description, 16px apart.",
      "`AlertDialogTitle` 15px medium (`text-lead`); `AlertDialogDescription` 13px `text-muted-foreground`; header gap 6px.",
      "Footer buttons 8px apart, stacked in reverse order on phones (Cancel below the action).",
    ],
    motion: [
      "Opens over 240ms, scaling up from 96% with a fade on a spring without a bounce, and closes over 140ms to 98% (`--modal-*`). The backdrop fades on the same clocks.",
    ],
    example: `import { TrashBinTrashIcon } from "@solar-icons/react/linear"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function DeleteDomain({ onDelete }: { onDelete: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline">Delete domain</Button></AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-tag-red text-tag-red-foreground"><TrashBinTrashIcon /></AlertDialogMedia>
          <AlertDialogTitle>Delete this domain?</AlertDialogTitle>
          <AlertDialogDescription>Pages published to acme.example.site will stop loading.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onDelete}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
    dos: [
      "Use it to confirm destructive or irreversible actions; ask a question in the title and say the consequence in the description.",
      "Use `variant=\"destructive\"` on `AlertDialogAction` and name the action (“Delete”), not “OK”.",
      "Tint the media for danger with `className=\"bg-tag-red text-tag-red-foreground\"`, as the demo does.",
    ],
    donts: [
      "Don't use it for forms or information; use `Dialog`.",
      "Don't leave out `AlertDialogCancel`.",
    ],
    accessibility: [
      "Radix renders `role=\"alertdialog\"`; focus is trapped and starts on Cancel, and returns to the trigger on close.",
      "Escape closes it as a cancel; clicking the overlay does not.",
      "`AlertDialogTitle` is required to name it; `AlertDialogDescription` is read as its description.",
    ],
  },
  {
    slug: "dropdown-menu",
    parts: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuPortal",
      "DropdownMenuContent",
      "DropdownMenuLabel",
      "DropdownMenuGroup",
      "DropdownMenuItem",
      "DropdownMenuShortcut",
      "DropdownMenuCheckboxItem",
      "DropdownMenuSwitchItem",
      "DropdownMenuRadioGroup",
      "DropdownMenuRadioItem",
      "DropdownMenuSeparator",
      "DropdownMenuSub",
      "DropdownMenuSubTrigger",
      "DropdownMenuSubContent",
    ],
    options: [
      {
        prop: "align",
        part: "DropdownMenuContent",
        default: "start",
        values: [
          ["start", "Lines up with the trigger's start edge."],
          ["center", "Centered on the trigger."],
          ["end", "Lines up with the trigger's end edge; use for `…` buttons on the right."],
        ],
      },
      {
        prop: "variant",
        part: "DropdownMenuItem",
        default: "default",
        values: [
          ["default", "Regular item."],
          ["destructive", "`text-destructive`, icon included, with a red-tinted highlight (`bg-destructive/8`)."],
        ],
      },
      {
        prop: "inset",
        part: "DropdownMenuItem",
        values: [["true", "32px left padding (`pl-8`), to line up with items that have an icon; also on labels, sub triggers and radio items."]],
      },
    ],
    measurements: [
      "Menu at least 192px wide (`min-w-48`) and as wide as its trigger; the demos set `w-56` or `w-60`. 6px from the trigger (`sideOffset={6}`).",
      "Padding 4px (`p-1`), radius 20px (`rounded-xl`), `shadow-popover`, `bg-popover`; scrolls when taller than the space available.",
      "Items 30px tall (`min-h-7.5`), 44px on touch screens, 8px padding (`px-2`), 8px gap, corners concentric with the menu (`rounded-(--radius-item)`, 16px), 13px text, 16px icons in `text-muted-foreground`.",
      "Checkbox items: a 16px box (20px on touch screens) before the words, there whether it's ticked or not, so the words line up with items that have an icon. Radio items: 32px right padding with a 16px check 8px from the right.",
      "`DropdownMenuLabel` 12px medium `text-muted-foreground` (`pt-1.5 pb-1`); `DropdownMenuSeparator` a 1px line inset 4px, with 4px above and below.",
      "`DropdownMenuShortcut` 12px `text-muted-foreground`, pushed right (`ml-auto`).",
      "`DropdownMenuSubTrigger` ends in a 14px chevron in `text-icon`; `DropdownMenuSubContent` at least 160px wide (`min-w-40`).",
    ],
    states: [
      ["highlighted", "Hover or keyboard: one `bg-accent` shape behind the rows; on destructive items it turns `bg-destructive/8`."],
      ["disabled", "40% opacity, no pointer events; a disabled destructive item turns `text-foreground`."],
      ["sub-menu open", "The sub trigger keeps `bg-accent`."],
      ["checked", "A checkbox item's box fills with `bg-primary` and draws its check. The chosen radio item is tinted `bg-info`, with a check in `text-link` on the right, as in `Select`."],
      ["trigger open", "A `ghost`, `outline` or `secondary` Button trigger keeps its hover fill (`aria-expanded`)."],
    ],
    motion: [
      "Grows from its trigger: scales up from 97% with a fade over 140ms while it travels 5px off the trigger, and shrinks to 98.5% as it fades out over 80ms (`menu-pop`, `--dropdown-*`). The origin and direction follow the side it opens on.",
    ],
    example: `import { MenuDotsIcon } from "@solar-icons/react/bold"
import { LinkIcon, PenIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function PageActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Page actions" className="text-icon">
          <MenuDotsIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuItem><LinkIcon />Copy link<DropdownMenuShortcut>Alt+Shift+L</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem><PenIcon />Rename</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive"><TrashBinTrashIcon />Move to Trash</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`,
    dos: [
      "Open it from a `DropdownMenuTrigger asChild` wrapping a `Button` (often `ghost` `icon` with a bold `MenuDotsIcon`).",
      "Start items with a 16px icon; group related items with `DropdownMenuGroup`, `DropdownMenuLabel` and separators.",
      "Put the destructive item last, after a separator, with `variant=\"destructive\"`.",
      "Use `DropdownMenuCheckboxItem` and `DropdownMenuRadioGroup` for view options, controlled with `checked`/`onCheckedChange` and `value`/`onValueChange`.",
      "Use `DropdownMenuSwitchItem` for a setting that's on or off by itself; the menu stays open.",
    ],
    donts: [
      "Don't use it to pick a form value; use `Select`.",
      "Don't nest more than one level of sub-menus.",
    ],
    accessibility: [
      "Radix menu: Enter, Space or ArrowDown on the trigger opens it and focuses the first item; arrows move, Home/End jump, typing jumps to a match.",
      "ArrowRight opens a sub-menu and ArrowLeft closes it; Escape closes the menu and returns focus to the trigger.",
      "An icon-only trigger needs `aria-label`.",
    ],
  },
  {
    slug: "popover",
    parts: [
      "Popover",
      "PopoverTrigger",
      "PopoverAnchor",
      "PopoverContent",
      "PopoverHeader",
      "PopoverTitle",
      "PopoverDescription",
    ],
    options: [
      {
        prop: "align",
        part: "PopoverContent",
        default: "center",
        values: [
          ["start", "Lines up with the trigger's start edge."],
          ["center", "Centered on the trigger."],
          ["end", "Lines up with the trigger's end edge; the share demo uses it for a header button."],
        ],
      },
    ],
    measurements: [
      "Width 288px (`w-72`); the share demo widens it to 320px (`w-80`). 6px from the trigger (`sideOffset={6}`).",
      "Padding 16px (`p-4`), children stacked 10px apart (`gap-2.5`), radius 20px (`rounded-xl`), `shadow-popover`, `bg-popover`, 13px text.",
      "`PopoverHeader` 2px gap; `PopoverTitle` 13px medium; `PopoverDescription` 12px `text-muted-foreground`.",
      "No close button.",
    ],
    motion: [
      "Grows from its trigger: scales up from 97% with a fade over 140ms while it travels 5px off the trigger, and shrinks to 98.5% as it fades out over 80ms (`menu-pop`, `--dropdown-*`). The origin and direction follow the side it opens on.",
    ],
    example: `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export function SharePopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80" aria-labelledby="share-title">
        <PopoverHeader>
          <PopoverTitle id="share-title">Share this page</PopoverTitle>
          <PopoverDescription>Invite people by email or copy the link.</PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input placeholder="Email or group" aria-label="Email or group" />
          <Button>Invite</Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
    dos: [
      "Use it for small interactive panels anchored to a button: sharing, filters, quick settings.",
      "Set the width with a class (`w-80`) when the content needs more room.",
      "Use `PopoverAnchor` when it should point at something other than the trigger.",
    ],
    donts: [
      "Don't use it for plain hints; use `Tooltip`.",
      "Don't use it for a list of actions; use `DropdownMenu`.",
      "Don't put long forms in it; use a `Dialog` or `Sheet`.",
    ],
    accessibility: [
      "Radix: the content has `role=\"dialog\"` and the trigger gets `aria-expanded`; focus moves into the content on open and back to the trigger on close.",
      "Escape or a click outside closes it. It is not modal: focus isn't trapped.",
      "`PopoverTitle` is a plain `div`, so it doesn't name the popover; point `aria-labelledby` at it (or set `aria-label`).",
    ],
  },
  {
    slug: "tooltip",
    parts: ["TooltipProvider", "Tooltip", "TooltipTrigger", "TooltipContent"],
    measurements: [
      "A dark chip: `bg-foreground` with `text-background`, 12px regular (`text-xs`), `shadow-popover`.",
      "Padding 12px by 6px (`px-3 py-1.5`), 6px on the right when it ends in a keycap (`pr-1.5`); 6px gap; radius 12px at most.",
      "At most 320px wide (`max-w-xs`); 6px from the trigger (`sideOffset={6}`).",
      "Opens after 80ms (`TooltipProvider` `delayDuration={80}`).",
    ],
    motion: [
      "Waits 80ms so a passing pointer doesn't open it, then fades and scales up from 97% over 160ms; hides in 120ms (`--tt-*`). Moving to a neighbouring trigger while one shows opens the next at once.",
    ],
    example: `import { AddIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function NewPageButton() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="New page" className="text-icon hover:text-foreground">
          <AddIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        New page
        <KbdGroup keys={["mod", "N"]} />
      </TooltipContent>
    </Tooltip>
  )
}`,
    dos: [
      "Give icon-only buttons a tooltip with the same words as their `aria-label`, plus a `KbdGroup` when there's a shortcut.",
      "Keep the text to a few words.",
      "Render one `TooltipProvider` near the root (this site's root layout does); `Tooltip` doesn't add its own.",
    ],
    donts: [
      "Don't put links, buttons or other interactive content in a tooltip; use `Popover`.",
      "Don't put information only in a tooltip; it doesn't show on touch screens.",
    ],
    accessibility: [
      "Radix: opens on hover after the delay and right away on keyboard focus; Escape closes it.",
      "The content describes the trigger (`aria-describedby`); it doesn't name it, so the trigger still needs `aria-label`.",
    ],
  },
  {
    slug: "command",
    parts: [
      "CommandDialog",
      "Command",
      "CommandInput",
      "CommandList",
      "CommandEmpty",
      "CommandGroup",
      "CommandItem",
      "CommandShortcut",
      "CommandSeparator",
    ],
    measurements: [
      "`Command`: radius 20px (`rounded-xl`), `bg-popover`, no shadow (the inline demo adds `shadow-popover` and `max-w-md`).",
      "Input row 48px tall (`h-12`), 16px side padding (`px-4`), 10px gap, an 18px search icon in `text-icon`, 13px text (16px below 768px), divider below.",
      "`CommandList`: at most 320px tall (`max-h-80`), then scrolls; 4px padding.",
      "Group headings 12px medium `text-muted-foreground` (`px-2.5 pt-2 pb-1`).",
      "Items at least 36px tall (`min-h-9`), 10px by 4px padding, 10px gap, corners concentric with the panel (`rounded-(--radius-item)`), 13px text, 16px icons in `text-icon`.",
      "`CommandShortcut` 12px `text-muted-foreground`, pushed right; `CommandEmpty` 32px vertical padding, centered, 13px muted.",
      "`CommandDialog`: a `Dialog` 18% from the top (`top-[18%]`), at most 576px wide from 640px (`sm:max-w-xl`), no padding, no close button by default.",
    ],
    states: [
      ["selected", "The item under the keyboard or pointer: an accent tint, `bg-info text-info-foreground`, icon included."],
      ["disabled", "40% opacity, no pointer events."],
      ["checked", "For choosing a value, pass `data-checked` to every item, true or false. The true one is tinted `bg-info` with a check in `text-link` on the right (hidden when it has a `CommandShortcut`), and the item under the keyboard or pointer is gray, `bg-accent`, so it doesn't look chosen."],
      ["placeholder", "`text-muted-foreground`."],
    ],
    motion: [
      "`CommandDialog` opens and closes like `Dialog`.",
    ],
    example: `"use client"

import * as React from "react"
import { AddIcon, FileTextIcon } from "@solar-icons/react/linear"

import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"

export function QuickFind() {
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])
  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <Command>
        <CommandInput placeholder="Search or ask…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => setOpen(false)}><FileTextIcon />Product roadmap</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}><AddIcon />New page<CommandShortcut>Ctrl+N</CommandShortcut></CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}`,
    dos: [
      "Use it inline for searchable lists, or in `CommandDialog` as a quick-find palette opened with a mod+K listener of your own.",
      "Put a `Command` inside `CommandDialog`, then `CommandInput`, `CommandList` with `CommandEmpty` and `CommandGroup`s.",
      "Close the dialog in each item's `onSelect`.",
      "Show the shortcut on the button that opens it with `KbdGroup keys={[\"mod\", \"K\"]}`.",
    ],
    donts: [
      "Don't put `Dialog` parts around it yourself; `CommandDialog` already renders the dialog and a hidden title.",
      "Don't use it for a short, fixed list; use `DropdownMenu` or `Select`.",
    ],
    accessibility: [
      "cmdk: typing filters, ArrowUp/ArrowDown move the selection, Enter runs the item's `onSelect`.",
      "`CommandDialog` adds a visually hidden `DialogTitle` (“Command Palette”) and description; set `title` and `description` to fit.",
      "In the dialog, focus is trapped, Escape closes it and focus returns to where it was.",
      "`CommandSeparator` is `aria-hidden`, since a list of options can't hold a separator.",
    ],
  },
  {
    slug: "sheet",
    parts: [
      "Sheet",
      "SheetTrigger",
      "SheetContent",
      "SheetHeader",
      "SheetTitle",
      "SheetDescription",
      "SheetFooter",
      "SheetClose",
    ],
    options: [
      {
        prop: "side",
        part: "SheetContent",
        default: "right",
        values: [
          ["right", "Full height on the right, 75% wide (`w-3/4`), at most 384px from 640px (`sm:max-w-sm`)."],
          ["left", "Same, on the left."],
          ["top", "Full width at the top; height fits its content."],
          ["bottom", "Full width at the bottom; height fits its content."],
        ],
      },
      {
        prop: "showCloseButton",
        part: "SheetContent",
        default: "true",
        values: [
          ["true", "An × button in the top-right corner."],
          ["false", "No corner button."],
        ],
      },
    ],
    measurements: [
      "Left and right sheets: full height, 75% wide, at most 384px from 640px; the side-peek demo widens it to 448px (`sm:max-w-md`).",
      "`bg-popover`, `shadow-dialog`, 24px radius on the corners facing the page (`rounded-l-2xl` on a right sheet), 13px text; children stacked 16px apart (`gap-4`); the content itself has no padding.",
      "`SheetHeader` 20px padding (`p-5`), 4px gap; `SheetTitle` 15px medium (`text-lead`); `SheetDescription` 13px `text-muted-foreground`. An `IconTile` before the title stands beside both lines.",
      "`SheetFooter` 20px padding, pinned to the bottom (`mt-auto`), buttons stacked 8px apart.",
      "Body content needs its own 20px side padding (`px-5`) to line up with the header.",
      "Close button: `ghost` `icon-sm` (32px, 40px on touch), 12px from the top and right.",
      "Slides in from its edge, over a `bg-overlay` backdrop.",
    ],
    motion: [
      "Slides in from its edge over 280ms on a drawer curve and leaves over 180ms (`--panel-*`). The backdrop fades on the same clocks.",
    ],
    example: `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function SidePeek() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open in side peek</Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Product roadmap</SheetTitle>
          <SheetDescription>Last edited by Alex.</SheetDescription>
        </SheetHeader>
        <dl className="grid grid-cols-[7rem_1fr] items-center gap-y-3 px-4 text-sm">
          <dt className="text-muted-foreground">Status</dt>
          <dd><Badge variant="blue" className="text-xs">In progress</Badge></dd>
        </dl>
        <SheetFooter>
          <Button>Open as full page</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
    dos: [
      "Use it for a side peek of a record, details or filters that keep the page's context.",
      "Always include a `SheetTitle` in `SheetHeader`.",
      "Pad the body with `px-5` so it lines up with the header and footer.",
    ],
    donts: [
      "Don't use it for a short confirmation; use `AlertDialog`.",
      "Don't round its corners or add borders.",
    ],
    accessibility: [
      "Built on Radix Dialog: modal, focus trapped inside and returned to the trigger; Escape and a click on the overlay close it.",
      "`SheetTitle` names it; hide it with `sr-only` if it shouldn't show.",
      "The corner button has the visually hidden label “Close”; translate it with `closeLabel`.",
    ],
  },
  {
    slug: "sonner",
    parts: ["Toaster", "toast"],
    measurements: [
      "360px wide, 372px with a countdown, narrower on a phone, where it's 12px from the edges. Bottom right, 24px from the edges.",
      "`bg-popover` with `text-popover-foreground`, radius 20px (`--radius-xl`), `shadow-popover`. Padding 12px, 16px on the left; 12px between the parts.",
      "Line icon 18px; title 13px medium, description 13px in `text-muted-foreground`; a 32px outline button, then a ghost button that closes it. In one narrower than 336px the button drops under the text.",
      "With a countdown: 54px high with one line, a 24px ring with a 2px line in `stroke-primary` on `stroke-input`, and the seconds inside at 12px medium.",
      "Up to 3 show. Each one behind is 14px higher and 5% smaller; open there are 12px between them.",
    ],
    states: [
      ["success", "Check in `text-success-foreground`."],
      ["info", "An i in a circle, in `text-info-foreground`."],
      ["warning", "Triangle in `text-warning-foreground`."],
      ["error", "Cross in `text-destructive`."],
      ["loading", "Spinning loader in `text-icon`. It stays until it changes."],
      ["undo", "A ring that runs out around the seconds left; after undoing, a green check."],
    ],
    motion: [
      "A toast rises from the bottom on a spring of 240ms and fades out in 120ms. An update swaps the icon and the words in place while the height follows.",
      "The ring and the seconds run on one linear value. Pointing at the stack, tabbing into it, dragging one and leaving the tab stop them exactly where they are.",
      "With reduced motion nothing moves, it only fades. The countdown still runs, since it says how long there is.",
    ],
    example: `"use client"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export function MoveToTrash({ onMove, onRestore }: { onMove: () => void; onRestore: () => void }) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        onMove()
        toast.undo("Page moved to Trash", { onUndo: onRestore, undone: "Page restored" })
      }}
    >
      Move to Trash
    </Button>
  )
}`,
    dos: [
      "Render `<Toaster />` once in the root layout (this site does) and call `toast()` anywhere.",
      "Use `toast.undo` for what can be put back, instead of asking \"are you sure?\" first.",
      "Use `toast.success`, `toast.info`, `toast.warning` and `toast.error` for the matching icon; `toast.promise` for work in progress.",
      "Keep the message to one short sentence; put extra detail in `description`.",
    ],
    donts: [
      "Don't use a toast for errors the person must act on, or for confirmations; use `Alert` or `AlertDialog`.",
      "Don't use `toast.undo` for what can't be put back, such as an e-mail that was sent.",
      "Don't give the whole app more than one `Toaster`; a second one is for a part with a place of its own.",
    ],
    accessibility: [
      "They're in a region labelled “Notifications”. Each one is read out once, politely, with how long there is to undo it but never the seconds as they go; the ring is hidden from screen readers.",
      "Escape closes the one with the focus. Closing it with the keyboard moves on to the next, and from the last one back to where you were.",
      "Time stands still while the focus is inside, so there's no rush to read or to press.",
      "On touch screens the buttons are 44px, a tap opens the stack and a swipe to the right throws one away.",
      "The first Tab after an undo toast comes up goes to its button, however long the page is, and the next goes back to where the person was. The time stands still meanwhile.",
      "Toasts disappear on their own, so never put the only copy of important information in one.",
    ],
  },
  // Utility
  {
    slug: "scroll-area",
    parts: ["ScrollArea", "ScrollBar"],
    options: [
      {
        prop: "variant",
        default: "fade",
        values: [
          ["fade", "The edges fade out while there's more past them."],
          ["line", "The same, with a line along the top once something is scrolled under it. For under a heading that stays."],
        ],
      },
    ],
    measurements: [
      "Takes the size you give it (the demo: `h-64 w-60`); the viewport follows its radius.",
      "Vertical scrollbar 10px wide (`w-2.5`) with 2px padding; the thumb is fully round in `bg-scrollbar`.",
      "Only a vertical scrollbar is rendered.",
      "What's cut off fades out over 24px at each edge that has more past it, up, down and sideways (`--fade-size`).",
      "`fade-edges` does the same for a scroller of your own: `overflow-y-auto fade-edges`. It's a mask from `app/globals.css`, and the scrollbar stays whole. The side panel, the sidebar, tables, menus, selects and the command list have it already.",
      "The scroller gets the color of the last `bg-*` around it, which keeps its text sharp on Windows. On a box that gets its color another way, say which: `[--surface:var(--card)]`, or `[--surface:transparent]` over a picture or a gradient.",
      "`fade-line` next to it adds the line: `overflow-y-auto fade-edges fade-line`. It's 1px of `border` that comes in over the first 8px of scrolling, and its room is always there, so nothing moves.",
      "Under a header that sticks, say how tall that is, so it stays whole: `[--fade-under:2.25rem]`, and `[--fade-beside:15rem]` for a first column that sticks.",
    ],
    states: [
      ["focus-visible", "When its content overflows, the viewport joins the tab order and shows the focus outline inside its edge on keyboard focus. The edges don't fade meanwhile."],
      ["at an end", "That edge no longer fades, so the first and the last line are always clear. Back at the top the line of `line` is gone too."],
    ],
    motion: [
      "The fade follows the scrolling itself, not time (`animation-timeline: scroll()`), and nothing renders again. A browser that doesn't know it shows plain edges.",
    ],
    example: `import { FileTextIcon } from "@solar-icons/react/linear"

import { ScrollArea } from "@/components/ui/scroll-area"

export function AllPages({ pages }: { pages: string[] }) {
  return (
    <ScrollArea className="h-64 w-60 rounded-lg bg-sidebar ring-1 ring-sidebar-border">
      <div className="p-1">
        {pages.map((page) => (
          <div key={page} className="flex h-7.5 items-center gap-2 rounded-md px-2 text-sm font-medium">
            <FileTextIcon className="size-5 text-icon" />
            <span className="truncate">{page}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
    dos: [
      "Give it a fixed height (or a parent with one); it only scrolls inside a bounded box.",
      "Pad the content inside it, not the `ScrollArea` itself.",
      "Put a background on a box around what has `fade-edges`; on the same element it would fade too.",
    ],
    donts: [
      "Don't nest scroll areas in the same direction.",
      "Don't use `line` under tabs or a table's header; those have a line that's always there.",
      "Don't wrap a `Table` in it for sideways scrolling; the table scrolls itself.",
    ],
    accessibility: [
      "When the content overflows, the viewport gets `tabIndex=0` (`hooks/use-scroll-focus.ts`), so arrow keys can scroll it; it leaves the tab order again when everything fits.",
    ],
  },
  {
    slug: "collapsible",
    parts: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    options: [
      {
        prop: "variant",
        part: "Collapsible",
        default: "plain",
        values: [
          ["plain", "No styles of its own; the trigger and content take whatever you render."],
          ["row", "One of the rows of a list. Open, the row and its content are on one `bg-muted` ground with rounded corners, 2px clear of the rows around it."],
        ],
      },
    ],
    measurements: [
      "On the ground of an open `row`, what's `bg-muted` or on a gray `IconTile` turns white, so it isn't lost in it.",
      "The toggle-list demo: a `ghost` `sm` Button trigger with a 14px chevron (`size-3.5 text-icon`) that turns 90° when open (`[&[data-state=open]>svg]:rotate-90`).",
    ],
    states: [
      ["open / closed", "`data-state=\"open\"` or `\"closed\"` on the trigger and content; style from those."],
      ["disabled", "`disabled` on `Collapsible` stops it from toggling."],
    ],
    motion: [
      "The content grows and shrinks with a fade and a 2px blur over 240ms, the same both ways, on a spring without a bounce (`--acc-*`). Content that starts open doesn't animate.",
      "Turn the trigger's chevron on the same clock: `transition-transform duration-(--acc-chevron) ease-(--acc-ease)`.",
      "Put the space above the content inside it: a child's margin moves with the content (`CollapsibleContent` is `flow-root`), but padding on `CollapsibleContent` itself stays until the end and then jumps.",
    ],
    example: `import { AltArrowRightIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function ProjectIdeas({ ideas }: { ideas: string[] }) {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="-ml-2 text-base font-medium [&[data-state=open]>svg]:rotate-90">
          <AltArrowRightIcon data-icon="inline-start" className="size-3.5 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none" />
          Project ideas
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="mt-1 flex list-disc flex-col gap-1 pl-10 text-base marker:text-faint-foreground">
          {ideas.map((idea) => <li key={idea}>{idea}</li>)}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}`,
    dos: [
      "Use `CollapsibleTrigger asChild` around a `Button` so the trigger is a real button with the system's focus outline.",
      "Rotate a right-pointing chevron 90° when open, like a toggle list.",
      "In a list, use `variant=\"row\"` and let more than one stay open. Closing a row above moves the one that was just pressed.",
      "In a sidebar page tree, wrap `SidebarMenuItem` in `Collapsible asChild` and use a `SidebarMenuAction` as the trigger.",
    ],
    donts: [
      "Don't hide essential content in a collapsed section.",
      "Don't use it for a set of mutually exclusive panels; use `Tabs`.",
    ],
    accessibility: [
      "Radix sets `aria-expanded` and `aria-controls` on the trigger; Enter and Space toggle it.",
      "Closed content is removed from the page, so screen readers and Tab skip it.",
    ],
  },
]
