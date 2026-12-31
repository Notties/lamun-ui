import { ImageCompare } from "@/components/arc/image-compare/image-compare"

export default function ImageCompareVerticalDemo() {
  return (
    <div className="w-full max-w-xs">
      <ImageCompare
        orientation="vertical"
        labels={false}
        label="Draft and final"
        defaultPosition={35}
        aspectRatio="1 / 1"
        before={<div className="size-full bg-tag-gray" />}
        after={<div className="size-full bg-tag-green" />}
      />
    </div>
  )
}
