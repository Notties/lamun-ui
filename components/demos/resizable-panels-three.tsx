import {
  ResizablePanel,
  ResizablePanels,
} from "@/components/arc/resizable-panels/resizable-panels"

export default function ResizablePanelsThreeDemo() {
  return (
    <div className="h-56 w-full">
      <ResizablePanels label="Editor">
        <ResizablePanel
          id="files"
          label="Files"
          defaultSize={25}
          minSize={90}
          collapsible
        >
          <div className="p-4 text-sm">Files</div>
        </ResizablePanel>
        <ResizablePanel id="code" label="Code" defaultSize={50} minSize={120}>
          <div className="p-4 text-sm">Code</div>
        </ResizablePanel>
        <ResizablePanel id="preview" label="Preview" defaultSize={25} minSize={90}>
          <div className="p-4 text-sm">Preview</div>
        </ResizablePanel>
      </ResizablePanels>
    </div>
  )
}
