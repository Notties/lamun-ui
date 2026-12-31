import { CodeBlock } from "@/components/docs/code-block"
import { highlight } from "@/lib/highlight-cache"

// A code block highlighted at build time; for server components.
async function HighlightedCodeBlock({
  code,
  lang,
  className,
}: {
  code: string
  lang: string
  className?: string
}) {
  return <CodeBlock code={code} html={await highlight(code, lang)} className={className} />
}

export { HighlightedCodeBlock }
