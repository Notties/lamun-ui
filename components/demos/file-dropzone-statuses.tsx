import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"

export default function FileDropzoneStatusesDemo() {
  return (
    <div className="w-full max-w-md">
      <FileDropzone
        label="Add documents"
        note="PDF or image, up to 10 MB"
        defaultItems={[
          { id: "a", name: "contract.pdf", size: 482000, status: "uploaded" },
          {
            id: "b",
            name: "site-photo.jpg",
            size: 3200000,
            status: "uploading",
            progress: 60,
          },
          {
            id: "c",
            name: "plan.pdf",
            size: 910000,
            status: "failed",
            error: "Upload failed",
            retryable: true,
          },
        ]}
      />
    </div>
  )
}
