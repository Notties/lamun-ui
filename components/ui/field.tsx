"use client"

import * as React from "react"
import { useMemo } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { joinIds } from "@/lib/aria"
import { setRefs } from "@/lib/refs"
import { parseDuration, shakeKeyframes } from "@/lib/shake"
import { lessMotion } from "@/lib/less-motion"

// A Field knows the ids of its description and error while they're shown, so
// its control can point at them with aria-describedby and screen readers
// read them with the control.
type FieldPart = "description" | "error"

function createFieldStore(baseId: string) {
  const shown = new Map<FieldPart, string>()
  const listeners = new Set<() => void>()
  let ids = ""
  const update = () => {
    ids = (["description", "error"] as const).flatMap((part) => shown.get(part) ?? []).join(" ")
    listeners.forEach((listener) => listener())
  }
  return {
    idFor: (part: FieldPart) => `${baseId}-${part}`,
    show(part: FieldPart, id: string) {
      shown.set(part, id)
      update()
      return () => {
        shown.delete(part)
        update()
      }
    },
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    ids: () => ids,
  }
}

type FieldStore = ReturnType<typeof createFieldStore>

const FieldContext = React.createContext<FieldStore | null>(null)

// A field inside a label is a choice card, and the card's words are its
// control's name. As a group of its own it would keep them to itself.
const LabelContext = React.createContext(false)

const noSubscribe = () => () => {}
const noIds = () => ""

/**
 * The control's aria-describedby inside a Field: its own ids, then the
 * Field's description and error while they're shown.
 */
function useFieldDescribedBy(own?: string) {
  const store = React.use(FieldContext)
  const ids = React.useSyncExternalStore(store?.subscribe ?? noSubscribe, store?.ids ?? noIds, noIds)
  return joinIds(own, ids)
}

/** Shows `part` with `id` in its Field while mounted. */
function useFieldPart(part: FieldPart, id: string | undefined) {
  const store = React.use(FieldContext)
  React.useEffect(() => (store && id ? store.show(part, id) : undefined), [store, part, id])
}

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...props}
    />
  )
}

// The "legend" variant is the settings section heading: 16px medium over a divider.
function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-1.5 font-medium text-foreground data-[variant=label]:text-sm data-[variant=legend]:mb-3 data-[variant=legend]:w-full data-[variant=legend]:border-b data-[variant=legend]:pb-3 data-[variant=legend]:text-base",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-6 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        // Settings row: label + description on the left, control on the right.
        horizontal:
          "flex-row items-center gap-3 *:data-[slot=field-content]:flex-auto *:data-[slot=field-label]:flex-auto has-[>[role=checkbox]:first-child]:items-start has-[>[role=radio]:first-child]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
        responsive:
          "flex-col @max-md/field-group:*:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:*:data-[slot=field-content]:flex-auto @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

// The control that owns the field's border, which is what shakes.
const shakeTarget =
  '[data-slot="input-group"], [data-slot="input"], [data-slot="textarea"], [data-slot="select-trigger"]'

/**
 * transitions.dev's error state shake (12): when a field turns invalid, its
 * control shakes right, left and back. A field rendered invalid doesn't, and
 * the error stays until the value is fixed: the form owns it, so there's no
 * auto-revert. The timing comes from the --shake-* tokens.
 */
function useShakeWhenInvalid(ref: React.RefObject<HTMLDivElement | null>, invalid: boolean) {
  const wasInvalid = React.useRef(invalid)

  React.useEffect(() => {
    const field = ref.current
    const turnedInvalid = invalid && !wasInvalid.current
    wasInvalid.current = invalid
    if (!turnedInvalid || !field || lessMotion()) {
      return
    }
    const control = field.querySelector<HTMLElement>(shakeTarget)
    if (!control) {
      return
    }
    const style = getComputedStyle(field)
    const token = (name: string) => style.getPropertyValue(name)
    const px = (name: string, fallback: number) => {
      const value = parseFloat(token(name))
      return Number.isFinite(value) ? value : fallback
    }
    const { keyframes, duration } = shakeKeyframes({
      distance: px("--shake-distance", 6),
      overshoot: px("--shake-overshoot", 4),
      swing: parseDuration(token("--shake-dur-a"), 80),
      settle: parseDuration(token("--shake-dur-b"), 60),
      ease: token("--shake-ease").trim() || "cubic-bezier(0.22, 1, 0.36, 1)",
    })
    control.animate(keyframes, { duration })
  }, [ref, invalid])
}

function Field({
  className,
  orientation = "vertical",
  ref,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof fieldVariants> & { "data-invalid"?: boolean | "true" | "false" }) {
  const baseId = React.useId()
  const [store] = React.useState(() => createFieldStore(baseId))
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const invalid = props["data-invalid"] === true || props["data-invalid"] === "true"
  const inLabel = React.use(LabelContext)
  useShakeWhenInvalid(fieldRef, invalid)

  return (
    <FieldContext value={store}>
      <div
        ref={setRefs(fieldRef, ref)}
        role={inLabel ? undefined : "group"}
        data-slot="field"
        data-orientation={orientation}
        className={cn(fieldVariants({ orientation }), className)}
        {...props}
      />
    </FieldContext>
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <LabelContext value={true}>
      <Label
        data-slot="field-label"
        className={cn(
          "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary has-data-checked:bg-info has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled],[data-state=checked]]:hover:bg-muted has-[>[data-slot=field]]:[--focus-outline:transparent] has-[>[data-slot=field]]:has-[:focus-visible]:outline-2 has-[>[data-slot=field]]:has-[:focus-visible]:outline-offset-2 has-[>[data-slot=field]]:has-[:focus-visible]:outline-focus *:data-[slot=field]:p-4",
          "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
          className
        )}
        {...props}
      />
    </LabelContext>
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, id, ...props }: React.ComponentProps<"p">) {
  const store = React.use(FieldContext)
  const descriptionId = id ?? store?.idFor("description")
  useFieldPart("description", descriptionId)

  return (
    <p
      id={descriptionId}
      data-slot="field-description"
      className={cn(
        "text-left text-xs leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-pretty [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-link",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-xs text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  id,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const store = React.use(FieldContext)
  const errorId = id ?? store?.idFor("error")
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>
        )}
      </ul>
    )
  }, [children, errors])

  useFieldPart("error", content ? errorId : undefined)

  if (!content) {
    return null
  }

  return (
    <div
      id={errorId}
      role="alert"
      data-slot="field-error"
      className={cn(
        // The error fades in as the field shakes (transitions.dev 12).
        "animate-in text-xs font-normal text-destructive fade-in-0 animation-duration-(--revert-dur) ease-out motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
  useFieldDescribedBy,
}
