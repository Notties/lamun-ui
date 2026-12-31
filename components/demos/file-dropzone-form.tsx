"use client"

import * as React from "react"

import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function FileDropzoneFormDemo() {
  const [files, setFiles] = React.useState<File[]>([])

  return (
    <form
      className="flex w-full max-w-md flex-col gap-4"
      onSubmit={(event) => event.preventDefault()}
    >
      <Textarea
        aria-label="What happened"
        placeholder="What's wrong with it?"
        className="min-h-20"
      />
      <FileDropzone
        label="Add photos of the damage"
        note="Up to 3"
        maxFiles={3}
        accept="image/*"
        onFilesChange={setFiles}
      />
      <Button type="submit" className="self-end">
        {files.length === 0
          ? "Send without photos"
          : `Send with ${files.length} ${files.length === 1 ? "photo" : "photos"}`}
      </Button>
    </form>
  )
}
