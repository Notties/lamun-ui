"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, CopyIcon } from "@solar-icons/react/linear"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const swapIcon =
  "flex transition-[opacity,filter,scale] duration-(--icon-swap-dur) ease-(--icon-swap-ease) motion-reduce:transition-none"
const swapIconHidden = "opacity-0 blur-(--icon-swap-blur) scale-(--icon-swap-start-scale)"

function CopyButton({
  value,
  label,
  className,
  icons,
}: {
  /** The text, or a function that reads it when the reader copies. */
  value: string | (() => string)
  /** What it copies, where "Copy" alone doesn't say. */
  label?: string
  className?: string
  /** Icons in place of Solar's, such as the guide's sprite. */
  icons?: { copy: React.ReactNode; copied: React.ReactNode }
}) {
  const t = useTranslations("code")
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(typeof value === "function" ? value() : value)
      setCopied(true)
      toast.success(t("copied"))
      setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error(t("failed"))
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label ?? t("copy")}
      className={cn("text-icon hover:text-foreground", className)}
      onClick={copy}
    >
      {/* transitions.dev's icon swap (09): both icons share the slot and
          cross-fade, the leaving one blurring and shrinking. */}
      <span className="grid *:col-start-1 *:row-start-1">
        <span data-icon-swap="copy" className={cn(swapIcon, copied && swapIconHidden)}>
          {icons?.copy ?? <CopyIcon />}
        </span>
        <span data-icon-swap="copied" className={cn(swapIcon, !copied && swapIconHidden)}>
          {icons?.copied ?? <CheckIcon />}
        </span>
      </span>
    </Button>
  )
}

/** Classes for Shiki's highlighted <pre> (lib/highlight.ts) in a code frame. */
const highlightedCodeClassName =
  "[&_pre]:max-h-[28rem] [&_pre]:overflow-auto [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:pr-12 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_pre]:[--focus-outline-offset:-2px]"

// `html` is Shiki's markup, built at build time from code in this repo; code
// built in the browser (the Theme page's snippets) comes without it.
function CodeBlock({
  code,
  html,
  className,
}: {
  code: string
  html?: string
  className?: string
}) {
  return (
    <div className={cn("relative rounded-lg bg-muted", className)}>
      {html ? (
        <div className={highlightedCodeClassName} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre
          tabIndex={0}
          className="max-h-[28rem] overflow-auto rounded-lg p-4 pr-12 font-mono text-[13px] leading-relaxed text-foreground [--focus-outline-offset:-2px]"
        >
          <code>{code}</code>
        </pre>
      )}
      <CopyButton value={code} className="absolute top-2 right-2" />
    </div>
  )
}

export { CodeBlock, CopyButton, highlightedCodeClassName }
