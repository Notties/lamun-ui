"use client"

import * as React from "react"
import { PlayIcon } from "@solar-icons/react/linear"

import { InlineCode } from "@/components/docs/doc-page"
import { Button } from "@/components/ui/button"
import type { MotionToken } from "@/lib/docs/motion"

const smoothOut = "cubic-bezier(0.22, 1, 0.36, 1)"

/**
 * A row per duration or easing token, each with a dot on a track. Play sends
 * every dot across its track at once: durations on the smooth ease-out,
 * easings over one second, so the differences show side by side.
 */
function MotionPreview({
  compare,
  tokens,
  play: playLabel,
}: {
  compare: "durations" | "easings"
  tokens: MotionToken[]
  /** The button's label. */
  play: string
}) {
  const dots = React.useRef<(HTMLSpanElement | null)[]>([])

  function play() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    tokens.forEach((token, index) => {
      dots.current[index]?.animate(
        [{ left: "0%" }, { left: "calc(100% - 0.75rem)" }],
        {
          duration: reduce ? 0 : compare === "durations" ? parseFloat(token.value) : 1000,
          easing: compare === "easings" ? token.value : smoothOut,
          fill: "both",
        }
      )
    })
  }

  return (
    <div className="flex flex-col">
      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={play}>
          <PlayIcon data-icon="inline-start" />
          {playLabel}
        </Button>
      </div>
      {tokens.map((token, index) => (
        <div
          key={token.name}
          className="grid items-center gap-x-6 gap-y-2 border-b py-3 last:border-0 sm:grid-cols-[15rem_1fr]"
        >
          <div className="text-xs leading-relaxed">
            <p className="font-mono text-sm text-foreground">{token.name}</p>
            <p className="text-muted-foreground">
              {token.value}
              {token.utility && (
                <>
                  {" · "}
                  <InlineCode>{token.utility}</InlineCode>
                </>
              )}
            </p>
            <p className="text-muted-foreground">{token.usage}</p>
          </div>
          <div aria-hidden="true" className="relative h-3 overflow-hidden rounded-full bg-secondary">
            <span
              ref={(dot) => {
                dots.current[index] = dot
              }}
              className="absolute top-0 left-0 size-3 rounded-full bg-primary"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export { MotionPreview }
