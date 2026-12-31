import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"

export default function FileDropzoneSingleDemo() {
  return (
    <div className="w-full max-w-md">
      <FileDropzone
        multiple={false}
        maxFiles={1}
        accept="image/*"
        listPlacement="inside"
        label="Add a cover"
        description="Drop an image here or choose one"
      />
    </div>
  )
}
