import { AltArrowLeftIcon } from "@solar-icons/react/linear"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb"

export default function BreadcrumbPhoneDemo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-1 rounded-xl bg-card p-4 ring-1 ring-border">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" className="-ml-1">
              <AltArrowLeftIcon className="size-3!" />
              Products
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <p className="text-lg font-medium">Receipt printer, 80 mm</p>
    </div>
  )
}
