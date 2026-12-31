import { CodeBlock } from "@/components/arc/code-block/code-block"

const snippet = `export function greet(name: string) {
  return \`Hello, \${name}\`
}

greet("Arc")`

export default function CodeBlockDemo() {
  return (
    <div className="w-full max-w-lg">
      <CodeBlock code={snippet} filename="greet.ts" language="ts" />
    </div>
  )
}
