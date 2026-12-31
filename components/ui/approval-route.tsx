"use client"

import * as React from "react"
import { cn } from "cn"
import {
  CheckCircleIcon,
  CloseCircleIcon,
  QuestionCircleIcon,
  RoundArrowLeftIcon,
} from "@solar-icons/react/bold"

type ApprovalState = "sent" | "approved" | "current" | "asked" | "returned" | "rejected" | "upcoming"

const stateLabels: Record<ApprovalState, string> = {
  sent: "Sent",
  approved: "Approved",
  current: "Waiting for",
  asked: "Asked a question",
  returned: "Sent back",
  rejected: "Rejected",
  upcoming: "Then",
}

const signs = {
  approved: { icon: CheckCircleIcon, look: "text-success-foreground" },
  asked: { icon: QuestionCircleIcon, look: "text-warning-foreground" },
  returned: { icon: RoundArrowLeftIcon, look: "text-warning-foreground" },
  rejected: { icon: CloseCircleIcon, look: "text-destructive" },
}

const LabelsContext = React.createContext(stateLabels)

/**
 * What came of a step, on the corner of its `Avatar`: approved, sent back,
 * rejected or asked about. The other states have no sign.
 */
function ApprovalSign({ state, className, ...props }: React.ComponentProps<"span"> & { state: ApprovalState }) {
  if (!(state in signs)) return null
  const { icon: Icon, look } = signs[state as keyof typeof signs]
  return (
    <span
      data-slot="approval-sign"
      aria-hidden
      className={cn(
        "absolute -right-1 -bottom-1 z-10 rounded-full bg-background in-data-[slot=card]:bg-card",
        className
      )}
      {...props}
    >
      <Icon
        className={cn(
          "size-3.5 group-data-[size=sm]/avatar:size-3 group-data-[size=xs]/avatar:size-3",
          // In a step it sits beside the faces, not inside one.
          "group-has-data-[size=sm]/faces:size-3 group-has-data-[size=xs]/faces:size-3",
          look
        )}
      />
    </span>
  )
}

/**
 * The way something goes from person to person, as one line of faces: who's
 * done, who has it now and who comes next. It fits a table cell; for names,
 * times and reasons, put the same faces in a Milestone Timeline.
 */
function ApprovalRoute({
  labels,
  className,
  ...props
}: React.ComponentProps<"ol"> & {
  /** The words a screen reader hears for each state. */
  labels?: Partial<Record<ApprovalState, string>>
}) {
  const words = React.useMemo(() => ({ ...stateLabels, ...labels }), [labels])
  return (
    <LabelsContext value={words}>
      <ol data-slot="approval-route" className={cn("inline-flex items-center", className)} {...props} />
    </LabelsContext>
  )
}

function ApprovalStep({
  state,
  name,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "children"> & {
  state: ApprovalState
  /** Who it is, for screen readers and on hover. */
  name: string
  /** Their `Avatar`, or a few of them when any one of them can approve. */
  children: React.ReactNode
}) {
  const label = React.use(LabelsContext)[state]
  const here = state === "current" || state === "asked"

  return (
    <li
      data-slot="approval-step"
      data-state={state}
      aria-current={here ? "step" : undefined}
      title={`${label} ${name}`}
      className={cn(
        // The line that leads here: whole once it has come this far, dashed until then.
        "relative flex items-center not-first:before:mx-1 not-first:before:w-3 not-first:before:border-t-[1.5px] not-first:before:border-foreground/30 data-[state=upcoming]:before:border-dashed data-[state=upcoming]:before:border-foreground/25",
        className
      )}
      {...props}
    >
      <span className="sr-only">
        {label} {name}
      </span>
      <span
        aria-hidden
        className={cn(
          "group/faces relative rounded-full ring-offset-2 ring-offset-background in-data-[slot=card]:ring-offset-card",
          state === "current" && "ring-2 ring-primary",
          state === "asked" && "ring-2 ring-warning-foreground/60"
        )}
      >
        <span
          className={cn(
            "flex -space-x-1.5 *:data-[slot=avatar]:not-only:ring-2 *:data-[slot=avatar]:not-only:ring-background in-data-[slot=card]:*:data-[slot=avatar]:not-only:ring-card",
            state === "upcoming" && "*:data-[slot=avatar]:opacity-45 *:data-[slot=avatar]:grayscale-60"
          )}
        >
          {children}
        </span>
        <ApprovalSign state={state} />
      </span>
    </li>
  )
}

export { ApprovalRoute, ApprovalSign, ApprovalStep, type ApprovalState }
