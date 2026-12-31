"use client"

import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"

// Stands in for a real upload: reports progress, then finishes.
async function upload(onProgress: (value: number) => void) {
  for (let step = 1; step <= 10; step++) {
    await new Promise((resolve) => setTimeout(resolve, 120))
    onProgress(step * 10)
  }
}

export default function FileDropzoneDemo() {
  return (
    <div className="w-full max-w-md">
      <FileDropzone
        accept=".pdf,image/*"
        maxFiles={3}
        maxSize={10 * 1024 * 1024}
        onUpload={(_, { onProgress }) => upload(onProgress)}
      />
    </div>
  )
}
