"use client"

import { Accordion } from "@/components/arc/accordion/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function AccordionRichDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion
        items={[
          {
            title: "What's in the box",
            content: (
              <ul className="list-disc space-y-1 pl-5">
                <li>Label printer</li>
                <li>Two rolls of paper</li>
                <li>USB cable, 1.5 m</li>
              </ul>
            ),
          },
          {
            title: "Warranty",
            content: (
              <div className="flex flex-col items-start gap-3">
                <p>One year, at any branch. Keep the bill.</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success("Warranty started")}
                >
                  Start the warranty
                </Button>
              </div>
            ),
          },
          {
            title: "Stock",
            content: (
              <div className="flex flex-wrap gap-2">
                <Badge variant="success">Rama 9: 12</Badge>
                <Badge variant="warning">Ari: 2</Badge>
                <Badge variant="secondary">Chiang Mai: 0</Badge>
              </div>
            ),
          },
        ]}
      />
    </div>
  )
}
