"use client"

import * as React from "react"

import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"
import { toast } from "@/components/ui/toast"

export default function JsonViewerPickDemo() {
  const [picked, setPicked] = React.useState("Pick a line")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <JsonViewer
        label="Payment"
        rootName="payment"
        searchable={false}
        defaultExpandDepth={2}
        data={{
          id: "pay_88",
          amount: 128400,
          currency: "THB",
          paid: true,
          card: { brand: "visa", last4: "4242" },
        }}
        onSelect={({ path, value, type }) =>
          setPicked(
            `${path}, ${type}${typeof value === "object" ? "" : `: ${String(value)}`}`
          )
        }
        onCopy={({ kind }) =>
          toast.success(kind === "path" ? "Path copied" : "Value copied")
        }
      />
      <p className="text-sm text-muted-foreground" role="status">
        {picked}
      </p>
    </div>
  )
}
