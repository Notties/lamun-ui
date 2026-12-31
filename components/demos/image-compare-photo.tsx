import { cn } from "cn"

import { ImageCompare } from "@/components/arc/image-compare/image-compare"

function Photo({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="พระอาทิตย์ตกหลังเขา"
      className={cn(
        "relative size-full overflow-hidden bg-linear-to-b from-sky-300 via-orange-200 to-rose-300",
        className
      )}
    >
      <span className="absolute top-1/4 left-1/2 size-16 -translate-x-1/2 rounded-full bg-amber-300" />
      <span className="absolute -bottom-1/2 -left-1/6 h-full w-4/5 rounded-full bg-emerald-600" />
      <span className="absolute -right-1/6 -bottom-3/5 h-full w-4/5 rounded-full bg-emerald-700" />
    </div>
  )
}

export default function ImageComparePhotoDemo() {
  return (
    <div className="w-full max-w-md">
      <ImageCompare
        label="ก่อนและหลังแต่งรูป"
        labels={["ก่อน", "หลัง"]}
        defaultPosition={60}
        before={<Photo className="contrast-75 grayscale" />}
        after={<Photo />}
      />
    </div>
  )
}
