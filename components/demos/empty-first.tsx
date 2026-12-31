import { AddIcon, BoxIcon, ImportIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyFirstDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BoxIcon />
        </EmptyMedia>
        <EmptyTitle>Add your first product</EmptyTitle>
        <EmptyDescription>
          Products you add can be sold at the counter right away.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-2">
          <Button size="sm">
            <AddIcon data-icon="inline-start" />
            Add a product
          </Button>
          <Button size="sm" variant="outline">
            <ImportIcon data-icon="inline-start" />
            Import a file
          </Button>
        </div>
        <a href="#guide" className="text-xs text-link hover:underline">
          How the file should look
        </a>
      </EmptyContent>
    </Empty>
  )
}
