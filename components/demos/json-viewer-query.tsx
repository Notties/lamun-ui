"use client"

import * as React from "react"

import { JsonViewer } from "@/components/arc/json-viewer/json-viewer"
import { Button } from "@/components/ui/button"

const data = {
  orders: [
    { id: 1042, city: "Bangkok", status: "paid" },
    { id: 1043, city: "Chiang Mai", status: "due" },
    { id: 1044, city: "Phuket", status: "paid" },
  ],
}

export default function JsonViewerQueryDemo() {
  const [query, setQuery] = React.useState("due")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex gap-2">
        {["paid", "due", "chiang"].map((word) => (
          <Button
            key={word}
            size="sm"
            variant={query === word ? "secondary" : "ghost"}
            onClick={() => setQuery(word)}
          >
            {word}
          </Button>
        ))}
      </div>
      <JsonViewer
        label="Orders"
        rootName="data"
        data={data}
        query={query}
        onQueryChange={setQuery}
        defaultExpandDepth={3}
      />
    </div>
  )
}
