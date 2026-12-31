import { FileDropzone } from "@/components/arc/file-dropzone/file-dropzone"

const picture = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${color}"/><circle cx="28" cy="13" r="5" fill="white"/><path d="M0 34l13-14 10 10 6-5 11 11v4H0z" fill="white" fill-opacity=".7"/></svg>`)}`

export default function FileDropzonePicturesDemo() {
  return (
    <div className="w-full max-w-md">
      <FileDropzone
        label="Add photos of the shop"
        dropLabel="Let go to add them"
        accept="image/*"
        note="JPG or PNG, up to 5"
        defaultItems={[
          {
            id: "front",
            name: "Shop front.jpg",
            size: 1840000,
            status: "uploaded",
            preview: picture("#7FA8D9"),
          },
          {
            id: "counter",
            name: "Counter.jpg",
            size: 1210000,
            status: "uploaded",
            preview: picture("#D9A97F"),
          },
        ]}
      />
    </div>
  )
}
