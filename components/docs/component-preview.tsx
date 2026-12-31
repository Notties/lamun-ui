import { cn } from "cn"

import "@/components/docs/arc-styles"
import { Demo } from "@/components/docs/demo"
import { DemoCode } from "@/components/docs/demo-code"
import { RichText } from "@/components/docs/doc-page"
import { readDemoSource } from "@/lib/docs/source"
import { highlight } from "@/lib/highlight-cache"

async function ComponentPreview({
  name,
  id,
  title,
  description,
  onCard = false,
}: {
  /** File name in components/demos. */
  name: string
  /** The section's id, the same in every language. */
  id: string
  title: string
  description?: string
  /** Preview on a white card instead of the soft gray stage. */
  onCard?: boolean
}) {
  const code = await readDemoSource(name)
  const html = await highlight(code, "tsx")

  return (
    <section
      id={id}
      data-section={title}
      className="flex scroll-mt-16 flex-col gap-3 pb-10"
    >
      <div>
        <h2 className="text-base font-medium text-foreground">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">
            <RichText text={description} />
          </p>
        )}
      </div>
      <div className="rounded-lg ring-1 ring-border">
        {/* Not clipped, and above what follows: Arc's pickers open in place. The
            one in use goes above the next preview too. */}
        <div className={cn(
            "relative z-1 hover:z-2 focus-within:z-3 flex min-h-44 items-center justify-center rounded-t-lg p-6 sm:p-10",
            onCard ? "bg-card" : "bg-muted"
          )}>
          <Demo name={name} />
        </div>
        <div className="overflow-hidden rounded-b-lg">
          <DemoCode code={code} html={html} />
        </div>
      </div>
    </section>
  )
}

export { ComponentPreview }
