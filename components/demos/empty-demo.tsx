import { GlobalIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <GlobalIcon />
        </EmptyMedia>
        <EmptyTitle>No published sites</EmptyTitle>
        <EmptyDescription>
          Publish a page to the web and it will show up here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Publish a page
        </Button>
      </EmptyContent>
    </Empty>
  )
}
