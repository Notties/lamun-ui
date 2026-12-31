"use client"

import * as React from "react"

import {
  RichTextEditor,
  markdownToHtml,
} from "@/components/arc/rich-text-editor/rich-text-editor"
import SegmentedControl from "@/components/arc/segmented-control/segmented-control"

const start =
  "Closed on **Monday**\n\n- Deliveries wait until Tuesday\n- Online orders stay open"

export default function RichTextEditorOutputDemo() {
  const [value, setValue] = React.useState({
    html: markdownToHtml(start),
    markdown: start,
  })
  const [format, setFormat] = React.useState<"markdown" | "html">("markdown")

  return (
    <div className="flex w-full flex-col gap-3">
      <RichTextEditor
        aria-label="Notice"
        defaultMarkdown={start}
        onChange={({ html, markdown }) => setValue({ html, markdown })}
      />
      <SegmentedControl
        label="Format"
        value={format}
        onValueChange={(next) => setFormat(next as "markdown" | "html")}
        options={[
          { value: "markdown", label: "Markdown" },
          { value: "html", label: "HTML" },
        ]}
      />
      <pre className="max-h-40 overflow-auto rounded-lg bg-muted p-3 text-xs whitespace-pre-wrap">
        {value[format]}
      </pre>
    </div>
  )
}
