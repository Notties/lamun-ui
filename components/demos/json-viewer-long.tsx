import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"

const readings = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  celsius: 24 + ((index * 7) % 9) / 2,
}))

export default function JsonViewerLongDemo() {
  return (
    <div className="w-full max-w-lg">
      <JsonViewer
        label="Fridge readings"
        rootName="readings"
        data={readings}
        pageSize={10}
        defaultExpandDepth={1}
        maxHeight={300}
      />
    </div>
  )
}
