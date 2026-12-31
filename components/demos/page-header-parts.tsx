import { AddCircleIcon, DownloadMinimalisticIcon } from "@solar-icons/react/linear"

import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"

export default function PageHeaderPartsDemo() {
  return (
    <header className="flex w-full flex-col gap-3 border-b border-border pb-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#page-header">คลังสินค้า</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>พระราม 9</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="flex items-center gap-3 text-title font-heading">
            สาขาพระราม 9 <Badge variant="success">เปิดอยู่</Badge>
          </h3>
          <p className="text-sm text-muted-foreground">สินค้า 1,240 รายการ นับล่าสุดเมื่อวาน</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <DownloadMinimalisticIcon />
            ส่งออก
          </Button>
          <Button>
            <AddCircleIcon />
            รับของเข้า
          </Button>
        </div>
      </div>
    </header>
  )
}
