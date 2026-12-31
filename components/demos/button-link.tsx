import { ArrowRightIcon, ArrowRightUpIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"

export default function ButtonLinkDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button asChild>
        <a href="#pricing">
          See pricing
          <ArrowRightIcon data-icon="inline-end" />
        </a>
      </Button>
      <Button variant="outline" asChild>
        <a href="https://example.com" target="_blank" rel="noreferrer">
          Open the site
          <ArrowRightUpIcon data-icon="inline-end" />
        </a>
      </Button>
      <Button variant="link" asChild>
        <a href="#terms">Read the terms</a>
      </Button>
    </div>
  )
}
