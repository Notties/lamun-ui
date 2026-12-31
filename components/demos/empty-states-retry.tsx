"use client"

import * as React from "react"
import { DangerCircleIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Spinner } from "@/components/ui/spinner"

export default function EmptyStatesRetryDemo() {
  const [state, setState] = React.useState<"failed" | "loading" | "done">("failed")

  return (
    <div className="w-full max-w-md rounded-lg bg-card ring-1 ring-border">
      {state === "done" ? (
        <ul className="divide-y divide-border px-4 text-sm">
          {["Rama 9", "Ari", "Chiang Mai"].map((name) => (
            <li key={name} className="flex items-center justify-between py-3">
              <span className="font-medium">{name}</span>
              <Badge variant="success">Open</Badge>
            </li>
          ))}
          <li className="py-3">
            <Button size="sm" variant="ghost" onClick={() => setState("failed")}>
              Start over
            </Button>
          </li>
        </ul>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <DangerCircleIcon />
            </EmptyMedia>
            <EmptyTitle>The branches didn&apos;t load</EmptyTitle>
            <EmptyDescription>
              The connection dropped halfway. Nothing was lost.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              size="sm"
              disabled={state === "loading"}
              onClick={() => {
                setState("loading")
                setTimeout(() => setState("done"), 1200)
              }}
            >
              {state === "loading" && <Spinner />}Try again
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
