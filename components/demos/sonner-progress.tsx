"use client"

import { UploadMinimalisticIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

async function upload() {
  const id = toast.loading("Uploading 0 of 3 photos")
  for (const count of [1, 2, 3]) {
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.loading(`Uploading ${count} of 3 photos`, { id })
  }
  toast.success("3 photos uploaded", { id })
}

export default function SonnerProgressDemo() {
  return (
    <Button variant="outline" onClick={upload}>
      <UploadMinimalisticIcon data-icon="inline-start" />
      Upload photos
    </Button>
  )
}
