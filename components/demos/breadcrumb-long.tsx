import * as React from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

const steps = ["Contracts and agreements 2026", "Equipment rental, Northern region"]

export default function BreadcrumbLongDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {steps.map((step) => (
          <React.Fragment key={step}>
            <BreadcrumbItem>
              <BreadcrumbLink href="#" title={step}>
                <span className="max-w-32 truncate">{step}</span>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </React.Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>Appendix B</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
