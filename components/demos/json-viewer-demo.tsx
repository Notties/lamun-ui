import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"

const payload = {
  id: "evt_1042",
  type: "invoice.paid",
  livemode: false,
  data: {
    customer: "Northwind",
    amount: 128400,
    lines: [
      { sku: "PRO-YEAR", quantity: 3 },
      { sku: "SEAT", quantity: 12 },
    ],
  },
}

export default function JsonViewerDemo() {
  return (
    <div className="w-full max-w-lg">
      <JsonViewer data={payload} rootName="event" defaultExpandDepth={2} maxHeight={360} />
    </div>
  )
}
