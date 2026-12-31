"use client"

import * as React from "react"

import { CodeBlock } from "@/components/arc/code-block/code-block"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const commands: Record<string, string> = {
  bun: "bun add motion",
  npm: "npm install motion",
  pnpm: "pnpm add motion",
  yarn: "yarn add motion",
}

export default function CodeBlockManagersDemo() {
  const [tool, setTool] = React.useState("bun")

  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-3">
      <SegmentedControl
        label="Package manager"
        value={tool}
        onValueChange={setTool}
        options={Object.keys(commands).map((value) => ({ value, label: value }))}
      />
      <div className="w-full">
        <CodeBlock code={commands[tool]} language="bash" />
      </div>
    </div>
  )
}
