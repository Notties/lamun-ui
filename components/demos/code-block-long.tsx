import { CodeBlock } from "@/components/arc/code-block/code-block"

const code = Array.from(
  { length: 16 },
  (_, index) => `export const step${index + 1} = ${(index + 1) * 4}`
).join("\n")

export default function CodeBlockLongDemo() {
  return (
    <div className="w-full max-w-lg">
      <CodeBlock code={code} filename="steps.ts" language="ts" maxLines={6} />
    </div>
  )
}
