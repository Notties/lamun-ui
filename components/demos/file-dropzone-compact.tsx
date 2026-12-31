import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"

export default function FileDropzoneCompactDemo() {
  return (
    <div className="w-full max-w-md">
      <FileDropzone
        label="Add more invoices"
        compactAt={2}
        defaultItems={[
          { id: "a", name: "invoice-1040.pdf", size: 88000, status: "uploaded" },
          { id: "b", name: "invoice-1041.pdf", size: 91000, status: "uploaded" },
          { id: "c", name: "invoice-1042.pdf", size: 86000, status: "uploaded" },
        ]}
      />
    </div>
  )
}
