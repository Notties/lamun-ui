import { MagnifierIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptySearchDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <MagnifierIcon />
        </EmptyMedia>
        <EmptyTitle>No results for “invoise”</EmptyTitle>
        <EmptyDescription>Check the spelling or try fewer words.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="ghost" size="sm">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  )
}
