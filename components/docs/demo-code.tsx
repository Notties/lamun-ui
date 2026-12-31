"use client"

import { cn } from "cn"
import { AltArrowRightIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { CopyButton, highlightedCodeClassName } from "@/components/docs/code-block"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

// Toggle bar under each preview, which opens the source.
function DemoCode({ code, html }: { code: string; html?: string }) {
  const t = useTranslations("code")

  return (
    <Collapsible>
      {/* The bar is only 4px taller than its buttons: their outline goes inside. */}
      <div className="flex h-9 items-center justify-between border-t bg-background px-1.5 [--focus-outline-offset:-2px]">
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground [&[data-state=open]>svg]:rotate-90"
          >
            <AltArrowRightIcon
              data-icon="inline-start"
              className="size-3 text-icon transition-transform duration-(--acc-chevron) ease-(--acc-ease) motion-reduce:transition-none"
            />
            {t("show")}
          </Button>
        </CollapsibleTrigger>
        <CopyButton value={code} />
      </div>
      <CollapsibleContent>
        {html ? (
          <div
            className={cn("border-t bg-background", highlightedCodeClassName)}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre
            tabIndex={0}
            className="max-h-[28rem] overflow-auto rounded-b-lg border-t bg-background p-4 font-mono text-[13px] leading-relaxed text-foreground [--focus-outline-offset:-2px]"
          >
            <code>{code}</code>
          </pre>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}

export { DemoCode }
