import { DangerTriangleIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyErrorDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <DangerTriangleIcon />
        </EmptyMedia>
        <EmptyTitle>Couldn&apos;t load your projects</EmptyTitle>
        <EmptyDescription>The connection dropped. Your work is safe.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button size="sm">Try again</Button>
          <Button size="sm" variant="ghost">
            Get help
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  )
}
