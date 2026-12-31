import { RichTextEditor } from "@/components/arc/rich-text-editor/rich-text-editor"

export default function RichTextEditorEmptyDemo() {
  return (
    <div className="w-full">
      <RichTextEditor
        aria-label="New note"
        placeholder="Start with a title"
        blockHint="Type / to add a list or a quote"
      />
    </div>
  )
}
