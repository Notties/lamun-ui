import { MenuDotsIcon } from "@solar-icons/react/bold"
import {
  AltArrowDownIcon,
  FileTextIcon,
  LinkIcon,
  LockIcon,
  StarIcon,
} from "@solar-icons/react/linear"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"

export default function BreadcrumbDemo() {
  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-lg bg-card px-2 py-1.5 ring-1 ring-border">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">
              <FileTextIcon />
              Projects
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>New page</BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <Button
              variant="ghost"
              size="xs"
              className="text-muted-foreground hover:text-foreground"
            >
              <LockIcon data-icon="inline-start" />
              Private
              <AltArrowDownIcon data-icon="inline-end" className="size-3" />
            </Button>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-0.5">
        <Button variant="ghost" size="sm">
          Share
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Copy link">
          <LinkIcon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Add to favorites">
          <StarIcon />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="More actions">
          <MenuDotsIcon />
        </Button>
      </div>
    </div>
  )
}
