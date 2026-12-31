"use client"

import { Button } from "@/components/ui/button"
import {
  SidePanel,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelSection,
  SidePanelTitle,
  SidePanelTrigger,
} from "@/components/ui/side-panel"

const slides = ["Where we are", "What customers said", "Next three months"]

export default function SidePanelInsetDemo() {
  return (
    // The gray that both cards lie on.
    <div className="flex h-[360px] w-full overflow-hidden rounded-lg bg-sidebar text-sm ring-1 ring-border">
      <SidePanelProvider
        defaultWidth={256}
        minWidth={232}
        maxWidth={320}
        pageMinWidth={240}
        keyboardShortcut={false}
      >
        {/* A card with 8px around it, as SidebarInset is beside an inset Sidebar. */}
        <div className="m-2 flex min-w-0 flex-1 flex-col rounded-xl bg-card shadow-sm">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 pr-4 pl-5">
            <p className="truncate text-lead font-medium">Quarterly review</p>
            <SidePanelTrigger aria-label="Notes" />
          </div>
          <ol className="flex flex-col gap-2 px-5">
            {slides.map((slide, index) => (
              <li key={slide} className="flex gap-3 rounded-md bg-muted px-3 py-2.5">
                <span className="text-muted-foreground tabular-nums">{index + 1}</span>
                {slide}
              </li>
            ))}
          </ol>
        </div>

        <SidePanel variant="inset" label="Notes">
          <SidePanelHeader>
            <SidePanelTitle>Notes</SidePanelTitle>
          </SidePanelHeader>
          <SidePanelContent>
            <SidePanelSection title="Say first">
              <p className="leading-5">Orders are up, and most of them come from two shops.</p>
            </SidePanelSection>
            <SidePanelSection title="Leave for questions">
              <p className="leading-5">Why returns doubled in May.</p>
            </SidePanelSection>
          </SidePanelContent>
          <SidePanelFooter>
            <Button variant="outline" className="flex-1">
              Add a note
            </Button>
          </SidePanelFooter>
        </SidePanel>
      </SidePanelProvider>
    </div>
  )
}
