import { RichTextEditor } from "@/components/arc/rich-text-editor/rich-text-editor"

export default function RichTextEditorReadingDemo() {
  return (
    <div className="w-full">
      <RichTextEditor
        aria-label="Published note"
        readOnly
        defaultMarkdown={
          "## สรุปประชุม\n\nเปิดตัววันศุกร์นี้ **10:00 น.**\n\n- ทีมออกแบบส่งภาพวันพุธ\n- ทีมขายแจ้งลูกค้าวันพฤหัส"
        }
      />
    </div>
  )
}
