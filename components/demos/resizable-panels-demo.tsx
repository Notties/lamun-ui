import {
  ResizablePanel,
  ResizablePanels,
} from "@/components/arc/resizable-panels/resizable-panels"

export default function ResizablePanelsDemo() {
  return (
    <div className="h-64 w-full">
      <ResizablePanels label="Mail">
        <ResizablePanel id="folders" label="Folders" defaultSize={32} minSize={140} collapsible>
          <div className="p-4 text-sm font-medium">Folders</div>
        </ResizablePanel>
        <ResizablePanel id="messages" label="Messages" defaultSize={68}>
          <div className="p-4 text-sm text-muted-foreground">
            Drag the divider, or focus it and use the arrow keys.
          </div>
        </ResizablePanel>
      </ResizablePanels>
    </div>
  )
}
