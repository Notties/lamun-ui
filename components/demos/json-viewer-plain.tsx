import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"

export default function JsonViewerPlainDemo() {
  return (
    <div className="w-full max-w-lg">
      <JsonViewer
        label="Settings"
        rootName="settings"
        searchable={false}
        copyable={false}
        showPath={false}
        defaultExpandDepth={3}
        data={{ language: "th", beta: true, limits: { seats: 12, storage: null } }}
      />
    </div>
  )
}
