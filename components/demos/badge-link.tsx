import { ArrowRightIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"

export default function BadgeLinkDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="blue" asChild>
        <a href="#version">Version 2.4</a>
      </Badge>
      <Badge variant="outline" asChild>
        <a href="#changes">
          What&apos;s new
          <ArrowRightIcon data-icon="inline-end" />
        </a>
      </Badge>
    </div>
  )
}
