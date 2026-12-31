import { RichTextEditor } from "@/components/arc/rich-text-editor/rich-text-editor"

export default function RichTextEditorDemo() {
  return (
    <div className="w-full">
      <RichTextEditor
        aria-label="Post body"
        placeholder="Write your update"
        defaultMarkdown={"# Release notes\n\n- Faster search\n- New **sidebar**"}
      />
    </div>
  )
}
