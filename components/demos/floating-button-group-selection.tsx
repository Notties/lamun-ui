"use client"

import * as React from "react"
import { CloseIcon, PrinterIcon } from "@solar-icons/react/linear"

import { FloatingButtonGroup } from "@/components/arc/floating-button-group/floating-button-group"
import { Checkbox } from "@/components/ui/checkbox"

const orders = ["Order 1042", "Order 1041", "Order 1040", "Order 1039"]

export default function FloatingButtonGroupSelectionDemo() {
  const [picked, setPicked] = React.useState(["Order 1041", "Order 1040"])

  return (
    <div className="relative w-full max-w-sm rounded-lg bg-card pb-14 ring-1 ring-border">
      {orders.map((order) => (
        <label
          key={order}
          className="flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm"
        >
          <Checkbox
            checked={picked.includes(order)}
            onCheckedChange={(checked) =>
              setPicked(
                checked ? [...picked, order] : picked.filter((name) => name !== order)
              )
            }
          />
          {order}
        </label>
      ))}
      {picked.length > 0 && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center">
          <FloatingButtonGroup
            label="Picked orders"
            variant="floating"
            size="sm"
            items={[
              { id: "print", label: `Print ${picked.length}`, icon: <PrinterIcon /> },
              { type: "separator" },
              {
                id: "clear",
                label: "Clear",
                icon: <CloseIcon />,
                iconOnly: true,
                onSelect: () => setPicked([]),
              },
            ]}
          />
        </div>
      )}
    </div>
  )
}
