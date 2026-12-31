import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"

export default function JsonViewerSearchDemo() {
  return (
    <div className="w-full max-w-lg">
      <JsonViewer
        label="Order"
        rootName="order"
        defaultQuery="bangkok"
        data={{
          id: 1042,
          ship: { name: "Maya Chen", address: { city: "Bangkok", zip: "10500" } },
          items: ["Label", "Box"],
        }}
      />
    </div>
  )
}
