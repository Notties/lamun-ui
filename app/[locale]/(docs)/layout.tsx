import { Suspense } from "react"

import { AsideFrame, DocsAside } from "@/components/docs/docs-aside"
import { DocsHeader } from "@/components/docs/docs-header"
import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { DocsSidebarProvider } from "@/components/docs/docs-sidebar-provider"
import { SidebarScript } from "@/components/docs/sidebar-script"
import { SidebarInset } from "@/components/ui/sidebar"
import packageJson from "@/package.json"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SidebarScript />
      <DocsSidebarProvider>
        <DocsSidebar version={packageJson.version} />
        <SidebarInset data-docs-page>
          <DocsHeader />
          {/* WideContent measures itself against this container, which
              changes as the sidebar and the panel open and close. */}
          <div className="@container flex-1">
            {/* The panel lists this content's sections (data-section). On a
                phone nothing in it widens the page, e.g. a chart that draws
                wide before it measures its box. */}
            <div
              data-docs-content
              className="mx-auto w-full max-w-3xl px-6 pb-16 max-md:overflow-x-clip md:px-10"
            >
              {children}
            </div>
          </div>
        </SidebarInset>
        <Suspense fallback={<AsideFrame />}>
          <DocsAside />
        </Suspense>
      </DocsSidebarProvider>
    </>
  )
}
