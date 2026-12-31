"use client"

import { BookIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  SidePanel,
  SidePanelContent,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  useSidePanel,
} from "@/components/ui/side-panel"

const shelves = [
  { name: "A1 · Paper", counted: 42 },
  { name: "A2 · Labels", counted: 18 },
  { name: "B1 · Printers", counted: null },
]

export default function SidePanelOverDemo() {
  return (
    <div className="flex w-full overflow-hidden rounded-lg bg-background text-sm ring-1 ring-border">
      {/* The page asks for 900px beside the panel and has less, so it opens over it. */}
      <SidePanelProvider pageMinWidth={900} keyboardShortcut={false}>
        <Count />
        <SidePanel label="How to count">
          <SidePanelHeader>
            <SidePanelTitle>How to count</SidePanelTitle>
          </SidePanelHeader>
          <SidePanelContent>
            <SidePanelSection title="Before you start">
              <p className="leading-5">Close the shelf, so nothing leaves it while you count.</p>
            </SidePanelSection>
            <SidePanelSection title="Opened boxes" foldable>
              <p className="leading-5">Count what’s inside. A box of 50 with 12 left is 12, not 1.</p>
            </SidePanelSection>
            <SidePanelSection title="It doesn’t match" foldable defaultOpen={false}>
              <p className="leading-5">Count once more. Still different? Save it, and say why in the note.</p>
            </SidePanelSection>
          </SidePanelContent>
        </SidePanel>
      </SidePanelProvider>
    </div>
  )
}

function Count() {
  const { setOpen } = useSidePanel()

  return (
    <div className="min-w-0 flex-1">
      <div className="flex h-14 items-center justify-between gap-2 border-b pr-4 pl-5">
        <p className="truncate text-lead font-medium">Stock count</p>
        {/* Anything on the page can open it. The focus comes back here after. */}
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <BookIcon data-icon="inline-start" />
          How to count
        </Button>
      </div>
      <ul className="divide-y px-5 py-2">
        {shelves.map((shelf) => (
          <li key={shelf.name} className="flex justify-between gap-3 py-2.5">
            {shelf.name}
            <span className="text-muted-foreground tabular-nums">{shelf.counted ?? "Not yet"}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
