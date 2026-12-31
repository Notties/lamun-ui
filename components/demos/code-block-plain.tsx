import { CodeBlock } from "@/components/arc/code-block/code-block"

export default function CodeBlockPlainDemo() {
  return (
    <div className="w-full max-w-lg">
      <CodeBlock code="bun add motion" language="bash" />
    </div>
  )
}
